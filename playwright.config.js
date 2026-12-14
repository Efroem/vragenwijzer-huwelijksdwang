// Playwright: e2e-tests en toegankelijkheid (axe-core). Eerst bouwen: npm run build
const fs = require('fs');
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

// Firefox in de projectmap gebruiken als die er staat. Nodig op een computer waar de
// standaardinstallatie niet start (zie docs/testrapport.md). Installeren met:
//   PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install firefox
function lokaleFirefox() {
  const basis = path.join(__dirname, 'node_modules', 'playwright-core', '.local-browsers');
  if (!fs.existsSync(basis)) return {};
  const map = fs.readdirSync(basis).find((naam) => naam.startsWith('firefox-'));
  const exe = map && path.join(basis, map, 'firefox', process.platform === 'win32' ? 'firefox.exe' : 'firefox');
  return exe && fs.existsSync(exe) ? { launchOptions: { executablePath: exe } } : {};
}

module.exports = defineConfig({
  testDir: 'tests/e2e',
  timeout: 60000,
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4173/' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...lokaleFirefox() } },
    { name: 'mobiel', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'node scripts/serve.js',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: true,
    timeout: 30000
  }
});
