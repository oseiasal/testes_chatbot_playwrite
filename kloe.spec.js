// @ts-check
const { test, expect } = require('@playwright/test');

test('Entrando na Kloe', async ({ page }) => {
  await page.goto('https://kloe-widget.proatecnologia.com.br/test/64f7502b1af50ce0b157d096');
  
  await page.click('#wcName');
  
  // Wait for the iframe to appear and then look for the element inside it
  const iframe = page.frameLocator('iframe'); 

  await expect(
    iframe.locator('text=/Financeiro|Atendimento/')
  ).toBeVisible({ timeout: 15000 });
 
  await iframe.locator('text=Financeiro').click();

  // #txtUserMessage is the input field inside the iframe
  const input = iframe.locator('#txtUserMessage');
  await input.fill('Quero emitir uma segunda via de boleto');
  await input.press('Enter');

  // Verify the message was sent (input should be empty)
  await expect(input).toBeEmpty();

  
  // Esses dois últimos são só para travar na hora do desenvolvimento do teste
  await expect(iframe.locator('text=informe seu CNPJ')).toBeVisible();
  await page.waitForTimeout(15000);
});
