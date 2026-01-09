// whatsapp.spec.js
const { test, chromium, expect } = require('@playwright/test');
const path = require('path');

test.describe.serial('WhatsApp Automation', () => {
  let context;
  let page;

  test.beforeAll(async () => {
    const userDataDir = path.join(__dirname, 'playwright', 'whatsapp_data');
    
    // Launch a persistent context. This stores cache, cookies, and IndexedDB in 'userDataDir'
    context = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      args: ['--disable-extensions'], // Optional: cleaner launch
    });

    page = context.pages()[0] || await context.newPage();
  });

  test.afterAll(async () => {
    // Closing the context saves the state
    if (context) await context.close();
  });

  test('enviar mensagem whatsapp (Persistente)', async () => {
    // Configurações
    const CONTACT_NAME = 'TROQUE O NOME DO CONTATO PELO CHATBOT'; 
    const MESSAGE = 'Isso é um teste';

    await page.goto('https://web.whatsapp.com');

    // Check if we need to login
    // We look for the main app element (#pane-side) or the QR code landing
    try {
        console.log('Aguardando carregamento...');
        // Wait up to 60s for the main pane. If it doesn't appear, user might need to scan.
        await page.waitForSelector('#pane-side', { timeout: 60000 });
        console.log('Login confirmado!');
    } catch (e) {
        console.log('Não foi possível detectar o login automaticamente. Por favor, escaneie o QR Code se ele estiver visível.');
        // Give explicit time for QR Scan if the selector timed out
        await page.waitForSelector('#pane-side', { timeout: 60000 });
    }

    // --- Message Sending Logic ---

    // 1. Search for contact
    const searchBox = page.locator('div[contenteditable="true"]').first();
    await searchBox.click();
    await searchBox.fill(CONTACT_NAME);
    await searchBox.press('Enter');

    // 2. Wait for chat to open (check header or input availability)
    // We wait a bit to ensure the click registered
    await page.waitForTimeout(2000);

    // 3. Find message input
    const messageInput = page.locator('div[title="Digite uma mensagem"]');
    const footerInput = page.locator('footer div[contenteditable="true"]');
    
    // Select the visible input
    let targetInput;
    if (await messageInput.isVisible()) {
        targetInput = messageInput;
    } else {
        targetInput = footerInput;
    }

    await targetInput.click();
    await targetInput.fill(MESSAGE);
    await targetInput.press('Enter');

    console.log(`Mensagem enviada para ${CONTACT_NAME}!`);
    
    // Wait to ensure message sends
    await page.waitForTimeout(3000);
  });
});