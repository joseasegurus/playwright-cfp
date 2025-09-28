import {test, expect} from "@playwright/test"
import transactions from "../data/transactions.json"

test("create all transactions", async ({ page }) => {

  await page.goto("http://127.0.0.1:5500/login.html");

  await page.locator("#username").fill("user");
  await page.locator("#password").fill("pass");
  
  await page.locator("button[type='submit']").click();

  let nroTransaccion = 1;

  for (const transaction of transactions) {

    await page.waitForTimeout(1000);
    await page.locator("//button[contains(text(), 'Añadir transacción')]").click();

    await page.waitForTimeout(1000);

    await page.locator("#date").fill(transaction.date);
    await page.locator("#amount").fill(transaction.amount);
    await page.locator("#description").fill(transaction.description);

    await page.locator("//button[contains(text(), 'Guardar')]").click();
  
    const fechaActual = await page.locator(`//tbody[@id='transactions-list']//tr[${nroTransaccion}]//td[1]`).textContent();
    const montoActual = await page.locator(`//tbody[@id='transactions-list']//tr[${nroTransaccion}]//td[2]`).textContent();
    const descriptionActual = await page.locator(`//tbody[@id='transactions-list']//tr[${nroTransaccion}]//td[3]`).textContent();

    expect(fechaActual).toEqual(transaction.date);
    expect(montoActual).toEqual(transaction.amount);
    expect(descriptionActual).toEqual(transaction.description);

    nroTransaccion += 1;
  }
});