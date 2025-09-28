import {test, expect} from "@playwright/test"
import {faker} from '@faker-js/faker'

import logins from "../data/logins.json"

for (let login of logins) {
  
  test (`login results ${login.testName}`, async({page}) => {
  

      await page.goto('http://127.0.0.1:5500/login.html');

      console.log(faker.number.int({min: 100, max: 200}).toString())
      console.log(faker.person.firstName())
      

      await page.locator("input#username").fill(login.username);
      await page.locator("input#password").fill(login.password);

      await page.locator("button[type='submit']").click();

      if (login.result === "Ok") {

        const addTransactionButton = page.locator("//button[contains(text(), 'Añadir transacción')]");
        await expect(addTransactionButton).toBeVisible({ timeout: 1000 }); 
      } else {
        
        const errorMessage = page.locator('div[role="alert"]');
        await expect(errorMessage).toBeVisible({ timeout: 1000 });
      }
  })
};


for (let login of logins) {
  
  test (`login validate ${login.testName}`, async({page}) => {
  

      await page.goto('http://127.0.0.1:5500/login.html');

      await page.locator("input#username").fill(login.username);
      await page.locator("input#password").fill(login.password);

      await page.locator("button[type='submit']").click();

      if (login.validate === "Pass") {

        expect(page.url()).toContain('transactions.html');
      } else {

        expect(page.url()).toContain('login.html');
      }
  })
};