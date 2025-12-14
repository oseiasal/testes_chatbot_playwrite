// @ts-check
const { test, expect } = require('@playwright/test');

test('nEntrando na Kloe', async ({ page }) => {
  await page.goto('https://kloe-widget.proatecnologia.com.br/test/64f7502b1af50ce0b157d096');
  
  await page.click('#wcName');
  
  // Wait for the iframe to appear and then look for the element inside it
  const iframe = page.frameLocator('iframe'); 
  await expect(iframe.locator('text=Financeiro')).toBeVisible();
});
