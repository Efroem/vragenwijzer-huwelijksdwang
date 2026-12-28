// @ts-check
const { test, expect } = require('@playwright/test');
const config = require('../../config/site.config');
const casussen = require('../casussen');
const paginas = require('../../src/paginas');
const { bewaak, axeFouten, vulIn, overloop } = require('./hulp');

const actief = Object.keys(config.talen).filter((t) => config.talen[t].actief);
const volledig = actief.filter((t) => config.talen[t].volledig);
const kern = actief.filter((t) => !config.talen[t].volledig);

for (const taal of actief) {
  test(`Taal ${taal}: lang, dir, vertaallabel en geen fouten op de homepage`, async ({ page, baseURL }) => {
    const w = bewaak(page, String(baseURL));
    await page.goto(`${taal}/index.html`);
    await expect(page.locator('html')).toHaveAttribute('lang', taal);
    await expect(page.locator('html')).toHaveAttribute('dir', config.talen[taal].dir);
    if (config.talen[taal].status === 'automatisch') await expect(page.locator('.vertaallabel')).toBeVisible();
    else await expect(page.locator('.vertaallabel')).toHaveCount(0);
    expect(await overloop(page)).toBeLessThanOrEqual(0);
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
  });
}

test('Taalkeuze: opent dezelfde pagina in de andere taal', async ({ page }) => {
  test.skip(actief.length < 2, 'Er is maar één taal actief');
  await page.goto('nl/hulp-en-contact/index.html');
  for (const taal of actief.filter((t) => t !== 'nl')) {
    await page.goto('nl/hulp-en-contact/index.html');
    await page.locator('.taalkeuze__menu summary').click();
    await page.locator(`.taalkeuze__menu a[hreflang="${taal}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${taal}/hulp-en-contact/index\\.html$`));
    await expect(page.locator('html')).toHaveAttribute('lang', taal);
  }
});

// De andere talen staan ook in de pagina zelf: een tester vond de taalkeuze in de kop niet snel genoeg.
const metRij = ['home', 'zelf', 'zorgen', 'hulp', 'veilig'].map((id) => paginas.find((p) => p.id === id).pad);
for (const taal of actief) {
  test(`Rij met talen in ${taal}: elke andere taal, naar dezelfde pagina`, async ({ page, baseURL }) => {
    test.skip(actief.length < 2, 'Er is maar één taal actief');
    const w = bewaak(page, String(baseURL));
    const anderen = actief.filter((t) => t !== taal);
    for (const pad of metRij) {
      await page.goto(`${taal}/${pad}index.html`);
      const links = page.locator('.taalrij a[hreflang]');
      await expect(links).toHaveCount(anderen.length);
      for (const [i, ander] of anderen.entries()) {
        await expect(links.nth(i)).toBeVisible();
        await expect(links.nth(i)).toHaveText(config.talen[ander].naam);
        await expect(links.nth(i)).toHaveAttribute('lang', ander);
        expect(await links.nth(i).evaluate((a) => /** @type {HTMLAnchorElement} */ (a).pathname)).toMatch(new RegExp(`/${ander}/${pad}index\\.html$`));
      }
    }
    // Op de andere pagina's staat de rij niet
    await page.goto(`${taal}/bronnen/index.html`);
    await expect(page.locator('.taalrij')).toHaveCount(0);
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
  });
}

test('Rij met talen: "Meer talen" opent de taalkeuze in de kop, zonder verzoek naar Google', async ({ page, baseURL }) => {
  test.skip(!config.meerTalen, 'Meer talen staat uit');
  const w = bewaak(page, String(baseURL));
  await page.goto('nl/index.html');
  await expect(page.locator('.taalkeuze__menu')).not.toHaveAttribute('open', '');
  await page.locator('.taalrij [data-taalrij-meer] button').click();
  await expect(page.locator('.taalkeuze__menu')).toHaveAttribute('open', '');
  await expect(page.locator('[data-meertalen] select')).toBeFocused();
  expect(w.extern).toEqual([]);
  expect(await axeFouten(page)).toEqual([]);
});

test('Rij met talen zonder JavaScript: de links staan er, de knop "Meer talen" niet; niet op papier', async ({ browser, baseURL }) => {
  const c = await browser.newContext({ javaScriptEnabled: false });
  const page = await c.newPage();
  await page.goto(`${baseURL}nl/index.html`);
  await expect(page.locator('.taalrij a')).toHaveCount(actief.length - 1);
  await expect(page.locator('[data-taalrij-meer]')).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.taalrij')).toBeHidden();
  await c.close();
});

for (const taal of volledig.filter((t) => t !== 'nl')) {
  for (const c of casussen.filter((x) => x.test)) {
    test(`Vragenwijzer in ${taal}, testcasus ${c.id}: deel A ${c.verwacht.deelA}, deel B ${c.verwacht.deelB}`, async ({ page, baseURL }) => {
      const w = bewaak(page, String(baseURL));
      await page.goto(`${taal}/professional/vragenwijzer/index.html`);
      // De vragen staan in de taal van de pagina, niet in het Nederlands
      await page.locator('.vw-scherm [data-actie="begin"]').click();
      const eersteVraag = await page.locator('.vw-scherm[data-vw-vraag="P1"] .vw-vraagtitel').innerText();
      expect(eersteVraag).not.toContain('Is er nu acuut gevaar?');
      await page.goto(`${taal}/professional/vragenwijzer/index.html`);
      await vulIn(page, c.antwoorden);
      const res = page.locator('.vw-scherm .vw-resultaat');
      await expect(res.nth(0)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelA}(\\s|$)`));
      await expect(res.nth(1)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelB}(\\s|$)`));
      expect(await axeFouten(page)).toEqual([]);
      expect(await overloop(page)).toBeLessThanOrEqual(0);
      expect(w.extern).toEqual([]);
      expect(w.fouten).toEqual([]);
    });
  }
}

for (const taal of kern) {
  test(`Taal ${taal} (kernpagina's): onderwerp met laag 1 en 2 en een verwijzing naar de volledige uitleg`, async ({ page }) => {
    await page.goto(`${taal}/kennisbank/wanneer-mensenhandel/index.html`);
    await expect(page.locator('.kb-kort')).toBeVisible();
    await expect(page.locator('details.kb-lang')).toHaveCount(0);
    const elders = page.locator('.kb-elders a');
    expect(await elders.count()).toBeGreaterThan(0);
    await elders.first().click();
    await expect(page.locator('details.kb-lang')).toHaveCount(1);
  });

  test(`Taal ${taal} (kernpagina's): een niet-vertaalde pagina toont een melding met links`, async ({ page }) => {
    await page.goto(`${taal}/professional/route-en-vervolgstappen/index.html`);
    const links = page.locator('#inhoud a[hreflang]');
    expect(await links.count()).toBeGreaterThan(0);
    await expect(page.locator('h1')).not.toHaveText('Route en vervolgstappen');
  });
}

test('Zoeken in de kennisbank werkt ook in een andere taal', async ({ page }) => {
  const taal = actief.find((t) => t === 'ar') || actief.find((t) => t !== 'nl');
  test.skip(!taal, 'Er is maar één taal actief');
  await page.goto(`${taal}/kennisbank/index.html`);
  const titel = await page.locator('[data-kb-item] h2').first().innerText();
  const woord = titel.split(/\s+/).sort((a, b) => b.length - a.length)[0].replace(/[؟?,.،]/g, '');
  await page.locator('#kb-zoekveld').fill(woord);
  await expect(page.locator('[data-kb-item]:visible').first()).toBeVisible();
  await expect(page.locator('[data-kb-zoekstatus]')).not.toHaveText('');
});
