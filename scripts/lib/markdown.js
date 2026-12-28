'use strict';
/*
 * Kleine Markdown-omzetter zonder afhankelijkheden.
 *
 * Ondersteunt: koppen (## Kop {#anker}), alinea's, **vet**, *cursief*, [links](url),
 * opsommingen (ook genest), genummerde lijsten, > citaten, tabellen, --- (lijn),
 * HTML-blokken, en deze eigen uitbreidingen:
 *   ::: klasse            → <div class="klasse"> … </div>   (afsluiten met :::)
 *   +++ Titel             → <details><summary>Titel</summary> … </details>  (afsluiten met +++)
 *   [[naam: a, b]]        → component (zie src/templates/componenten.js)
 *   [link](pagina:id#x)   → interne link naar de pagina met dat id, in dezelfde taal
 *   [AANVULLEN: …] en [CONTROLEREN: …] → zichtbare markering
 */

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Laat inline HTML staan, maar maak losse < en & veilig.
function escapeLoose(s) {
  return s
    .replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;')
    .replace(/<(?![a-zA-Z\/!])/g, '&lt;');
}

function slugify(s) {
  return String(s)
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9؀-ۿ\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Zet inline Markdown om.
 * ctx.link(href) → { href, extern } ; ctx.uiExtern → tekst voor schermlezers bij externe links.
 */
function inline(text, ctx) {
  const store = [];
  const hold = (html) => {
    store.push(html);
    return '\u0000' + (store.length - 1) + '\u0000';
  };

  let s = text;

  // Code
  s = s.replace(/`([^`]+)`/g, (_, c) => hold('<code>' + escapeHtml(c) + '</code>'));

  // Links [tekst](url "titel")
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label, url, title) => {
    const res = ctx && ctx.link ? ctx.link(url) : { href: url, extern: /^https?:/.test(url) };
    const inner = inline(label, ctx);
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
    if (res.extern) {
      const sr = ctx && ctx.uiExtern ? `<span class="sr-only"> ${escapeHtml(ctx.uiExtern)}</span>` : '';
      return hold(`<a class="extern" href="${escapeHtml(res.href)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${inner}${sr}</a>`);
    }
    return hold(`<a href="${escapeHtml(res.href)}"${titleAttr}>${inner}</a>`);
  });

  // Markeringen voor openstaande punten
  s = s.replace(/\[(AANVULLEN|CONTROLEREN)(:[^\]]*)?\]/g, (m) => hold(`<mark class="open-punt">${escapeHtml(m)}</mark>`));

  s = escapeLoose(s);

  // Vet en cursief
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>');

  // Harde regelovergang: twee spaties of \ aan het eind van een regel
  s = s.replace(/( {2,}|\\)\n/g, '<br>\n');

  // Terugzetten
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => store[Number(i)]);
  return s;
}

const BLOCK_HTML = /^<\/?(div|section|p|table|thead|tbody|tr|td|th|details|summary|figure|figcaption|aside|ul|ol|li|svg|nav|header|footer|blockquote|h[1-6]|hr|dl|dt|dd|form|fieldset|legend|noscript|article|button|span|a|strong|mark)[\s>\/]/i;

function isListLine(line) {
  return /^\s*([-*]|\d+[.)])\s+/.test(line);
}

function indentOf(line) {
  const m = line.match(/^(\s*)/);
  return m ? m[1].replace(/\t/g, '    ').length : 0;
}

/** Zet een blok regels om naar HTML. */
function blocks(lines, ctx) {
  const out = [];
  let i = 0;
  let para = [];

  const flushPara = () => {
    if (para.length) {
      out.push('<p>' + inline(para.join('\n'), ctx) + '</p>');
      para = [];
    }
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') {
      flushPara();
      i++;
      continue;
    }

    // Container ::: klasse
    let m = trimmed.match(/^:::\s*([\w\s-]+)$/);
    if (m) {
      flushPara();
      const classes = m[1].trim();
      let depth = 1;
      const inner = [];
      i++;
      while (i < lines.length) {
        const t = lines[i].trim();
        if (/^:::\s*[\w\s-]+$/.test(t)) depth++;
        else if (t === ':::') {
          depth--;
          if (depth === 0) break;
        }
        inner.push(lines[i]);
        i++;
      }
      i++; // sla de afsluitende ::: over
      out.push(`<div class="${escapeHtml(classes)}">\n${blocks(inner, ctx)}\n</div>`);
      continue;
    }

    // Uitklapblok +++ Titel
    m = trimmed.match(/^\+\+\+\s+(.+)$/);
    if (m) {
      flushPara();
      let title = m[1].trim();
      let open = false;
      const cls = [];
      const attr = title.match(/\{([^}]*)\}\s*$/);
      if (attr) {
        title = title.slice(0, attr.index).trim();
        attr[1].split(/\s+/).forEach((a) => {
          if (a === 'open') open = true;
          else if (a.startsWith('.')) cls.push(a.slice(1));
        });
      }
      const inner = [];
      i++;
      let depth = 1;
      while (i < lines.length) {
        const t = lines[i].trim();
        if (/^\+\+\+\s+.+$/.test(t)) depth++;
        else if (t === '+++') {
          depth--;
          if (depth === 0) break;
        }
        inner.push(lines[i]);
        i++;
      }
      i++;
      const clsAttr = cls.length ? ` class="${cls.join(' ')}"` : ' class="uitklap"';
      out.push(`<details${clsAttr}${open ? ' open' : ''}>\n<summary>${inline(title, ctx)}</summary>\n<div class="uitklap__inhoud">\n${blocks(inner, ctx)}\n</div>\n</details>`);
      continue;
    }

    // Component [[naam: argumenten]]
    m = trimmed.match(/^\[\[([\w-]+)(?::\s*(.*))?\]\]$/);
    if (m) {
      flushPara();
      const name = m[1];
      const args = (m[2] || '').split(',').map((a) => a.trim()).filter(Boolean);
      if (!ctx || !ctx.component) throw new Error('Geen componenten beschikbaar voor [[' + name + ']]');
      out.push(ctx.component(name, args));
      i++;
      continue;
    }

    // Kop
    m = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (m) {
      flushPara();
      const level = m[1].length;
      let text = m[2];
      let id = null;
      const idm = text.match(/\{#([\w-]+)\}\s*$/);
      if (idm) {
        id = idm[1];
        text = text.slice(0, idm.index).trim();
      }
      if (!id) id = slugify(text);
      if (ctx && ctx.ids) {
        let base = id;
        let n = 2;
        while (ctx.ids.has(id)) id = base + '-' + n++;
        ctx.ids.add(id);
      }
      out.push(`<h${level} id="${escapeHtml(id)}">${inline(text, ctx)}</h${level}>`);
      if (ctx && ctx.headings) ctx.headings.push({ level, id, text });
      i++;
      continue;
    }

    // Lijn
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      flushPara();
      out.push('<hr>');
      i++;
      continue;
    }

    // Citaat
    if (/^>/.test(trimmed)) {
      flushPara();
      const inner = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        inner.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      out.push('<blockquote>\n' + blocks(inner, ctx) + '\n</blockquote>');
      continue;
    }

    // Tabel
    if (/^\|.*\|$/.test(trimmed) && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      flushPara();
      const rows = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        rows.push(lines[i].trim());
        i++;
      }
      out.push(table(rows, ctx));
      continue;
    }

    // Lijst
    if (isListLine(line) && para.length === 0) {
      const listLines = [];
      while (i < lines.length) {
        const l = lines[i];
        if (l.trim() === '') {
          // lege regel: lijst gaat door als de volgende regel ingesprongen is of een lijstregel
          const next = lines[i + 1];
          if (next !== undefined && (isListLine(next) || indentOf(next) > 0)) {
            listLines.push('');
            i++;
            continue;
          }
          break;
        }
        if (!isListLine(l) && indentOf(l) === 0 && listLines.length && !/^\s/.test(l)) {
          // vervolgregel zonder inspringing hoort bij het vorige punt (lazy continuation)
          listLines.push('  ' + l);
          i++;
          continue;
        }
        listLines.push(l);
        i++;
      }
      out.push(list(listLines, ctx));
      continue;
    }

    // HTML-blok
    if (BLOCK_HTML.test(trimmed)) {
      flushPara();
      const html = [];
      while (i < lines.length && lines[i].trim() !== '') {
        html.push(lines[i]);
        i++;
      }
      out.push(html.join('\n'));
      continue;
    }

    para.push(line.replace(/^\s+/, ''));
    i++;
  }
  flushPara();
  return out.join('\n');
}

function table(rows, ctx) {
  const split = (r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const head = split(rows[0]);
  const aligns = split(rows[1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'end' : null));
  const body = rows.slice(2).map(split);
  const cell = (tag, c, j) => {
    const a = aligns[j] ? ` class="tekst-${aligns[j]}"` : '';
    return `<${tag}${a}>${inline(c, ctx)}</${tag}>`;
  };
  let html = '<div class="tabel-wrapper" tabindex="0"><table>\n<thead><tr>' + head.map((c, j) => cell('th', c, j).replace('<th', '<th scope="col"')).join('') + '</tr></thead>\n<tbody>\n';
  for (const r of body) html += '<tr>' + r.map((c, j) => cell('td', c, j)).join('') + '</tr>\n';
  return html + '</tbody></table></div>';
}

function list(lines, ctx) {
  // Bepaal het inspringniveau van de eerste regel
  const first = lines.find((l) => l.trim() !== '');
  const baseIndent = indentOf(first);
  const ordered = /^\s*\d+[.)]\s+/.test(first);
  const startMatch = first.match(/^\s*(\d+)[.)]/);
  const items = [];
  let cur = null;
  for (const l of lines) {
    const ind = indentOf(l);
    const m = l.match(/^(\s*)([-*]|\d+[.)])\s+(.*)$/);
    if (m && ind <= baseIndent + 1) {
      cur = { text: [m[3]], sub: [] };
      items.push(cur);
    } else if (cur) {
      if (cur.sub.length || isListLine(l)) cur.sub.push(l);
      else if (l.trim() === '') cur.sub.push('');
      else cur.text.push(l.trim());
    }
  }
  const tag = ordered ? 'ol' : 'ul';
  const start = ordered && startMatch && startMatch[1] !== '1' ? ` start="${startMatch[1]}"` : '';
  let html = `<${tag}${start}>\n`;
  for (const it of items) {
    let inner = inline(it.text.join('\n'), ctx);
    const subLines = it.sub.filter((x, idx, arr) => !(x === '' && idx === arr.length - 1));
    if (subLines.some((x) => x.trim() !== '')) {
      // Verwijder de gemeenschappelijke inspringing
      const minInd = Math.min(...subLines.filter((x) => x.trim()).map(indentOf));
      const dedented = subLines.map((x) => x.slice(Math.min(minInd, indentOf(x))));
      inner += '\n' + blocks(dedented, ctx);
    }
    html += `<li>${inner}</li>\n`;
  }
  return html + `</${tag}>`;
}

function render(markdown, ctx) {
  const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
  return blocks(lines, ctx);
}

module.exports = { render, inline, escapeHtml, slugify };
