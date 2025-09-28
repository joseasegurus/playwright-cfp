import {test, expect} from "@playwright/test"

import { Page } from '@playwright/test';
  
test("registration", async ({ page }) => {

    await page.goto("http://127.0.0.1:5500/register.html")

    const inputSex = "M";
    const inputWorkDays = ["Lunes", "Martes"];

    await page.locator("input#name").fill("Jose");
    await page.locator("input#last-name").fill("Suarez");
    await page.locator("input#age").fill("10");
    await page.locator("id=country").selectOption("Argentina");
    
    /*
    if (inputSex == "M")
        await page.locator("input#sex-m").click();
    else
        await page.locator("input#sex-f").click();
    */
    // otra forma

    await page.locator(`input#sex-${inputSex.toLowerCase()}`).click();

    await page.locator("input#email").fill("abc@abc.com.ar");
    
    for (let workDay of inputWorkDays) {
        
        switch (workDay) {
            
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            
            case "Martes":
                await page.locator("input#tuesday").click();
                break;

            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;

            case "Jueves":
                await page.locator("input#thursday").click();
                break;

            case "Viernes":
                await page.locator("input#friday").click();
                break;
        }
    }

/*
    await page.locator("input#monday").click();
    await page.locator("input#tuesday").click();
  */  
    await page.locator("input#picture").setInputFiles('images/bobesponja.jpg');
    
    // las dos se tienen que cumplir para seguir (no una sola)
    const [summaryPage] = await Promise.all(
        [
            page.waitForEvent("popup"),
            page.locator("button#save-btn").click()
        ]
    )
    
    await summaryPage.waitForLoadState();
    await expect(summaryPage).toHaveTitle("Summary");

    /* otra forma de hacerlo sin await, es primero capturar el titulo y luego
    hacer el expect con el titulo ya capturado sin necesidad de hacer await, sino que es
    sincronico */

    let titulo = await summaryPage.title();
    expect (titulo).toBe("Summary");

    let [currentName, currentSurname, currentAge, currentCountry, 
        currentSex, currentEmail, currentWorkDays] = await Promise.all (
            [
                summaryPage.locator("//strong[contains(.,'Nombre')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'Apellido')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'Edad')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'País')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'Sexo')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'Correo electrónico')]/ancestor::p").textContent(),
                summaryPage.locator("//strong[contains(.,'Días en los que trabaja')]/ancestor::p").textContent()
            ]
        )
/*
    let currentName = await summaryPage.locator("//strong[contains(.,'Nombre')]/ancestor::p").textContent();
    let currentSurname = await summaryPage.locator("//strong[contains(.,'Apellido')]/ancestor::p").textContent();
    let currentAge = await summaryPage.locator("//strong[contains(.,'Edad')]/ancestor::p").textContent();
    let currentCountry = await summaryPage.locator("//strong[contains(.,'País')]/ancestor::p").textContent();
    let currentSex = await summaryPage.locator("//strong[contains(.,'Sexo')]/ancestor::p").textContent();
    let currentEmail = await summaryPage.locator("//strong[contains(.,'Correo electrónico')]/ancestor::p").textContent();
    let currentWorkDays = await summaryPage.locator("//strong[contains(.,'Días en los que trabaja')]/ancestor::p").textContent();
  */  
    // ver que no funciona con toEqual porque el p incluye el titulo Nombre (que si bien esta dentro
    // de un strong) es parte del p
    expect(currentName).toContain("Jose");
    expect(currentSurname).toContain("Suarez");
    expect(currentAge).toContain("10");
    expect(currentCountry).toContain("Argentina");
    expect(currentSex).toContain(inputSex);
    expect(currentEmail).toContain("abc@abc.com.ar");
    
    //no anda porque en la pagina esta separada la coma por un espacio
    //expect(currentWorkDays).toContain(inputWorkDays.toString());
    //entonces lo hacemos asi:
    expect(currentWorkDays).toContain(inputWorkDays.join(", "));

    //    await page.pause();
})

test("registration-Ej1", async ({ page }) => {

    await page.goto("http://127.0.0.1:5500/register.html")

    await page.locator("input#name").fill("Jose");
    await page.locator("input#last-name").fill("Suarez");
    await page.locator("input#age").fill("10");
 
    let summaryPage;
    try {
      [summaryPage] = await Promise.all([
        page.waitForEvent("popup", { timeout: 1000 }),
        page.locator("button#save-btn").click()
      ]);
    } catch (e) {
      summaryPage = undefined;
    }

    await expect (page.locator("div.alert")).toBeVisible({timeout: 1000});
    expect (summaryPage).toBeUndefined();

});

test("registration-Ej2", async ({ page }) => {

    await page.goto("http://127.0.0.1:5500/register.html")

    const inputSex = "M";
    const inputWorkDays = ["Lunes", "Martes"];

    await page.locator("input#name").fill("Jose");
    await page.locator("input#last-name").fill("Suarez");
    await page.locator("input#age").fill("1000");
    await page.locator("id=country").selectOption("Argentina");

    await page.locator(`input#sex-${inputSex.toLowerCase()}`).click();

    await page.locator("input#email").fill("abc@abc.com.ar");
    
    for (let workDay of inputWorkDays) {
        
        switch (workDay) {
            
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            
            case "Martes":
                await page.locator("input#tuesday").click();
                break;

            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;

            case "Jueves":
                await page.locator("input#thursday").click();
                break;

            case "Viernes":
                await page.locator("input#friday").click();
                break;
        }
    }

    await page.locator("input#picture").setInputFiles('images/bobesponja.jpg');
    
    let summaryPage;

    try {
      [summaryPage] = await Promise.all([
        page.waitForEvent("popup", { timeout: 1000 }),
        page.locator("button#save-btn").click()
      ]);
    } catch (e) {
      summaryPage = undefined;
    }

    //valor no resuelto, el locator debe buscarlo en el dom
    // aca sí se usa await
    await expect (page.locator("div.alert")).toBeVisible({timeout: 1000});
    
    //valor ya resuelto, no uso await
    expect (summaryPage).toBeUndefined();

});

test("registration-Ej3", async ({ page }) => {

    await page.goto("http://127.0.0.1:5500/register.html")

    const inputSex = "M";
    const inputWorkDays = ["Lunes", "Martes"];

    await page.locator("input#name").fill("Jose");
    await page.locator("input#last-name").fill("Suarez");
    await page.locator("input#age").fill("1000");
    await page.locator("id=country").selectOption("Argentina");

    await page.locator(`input#sex-${inputSex.toLowerCase()}`).click();

    await page.locator("input#email").fill("abc");
    
    for (let workDay of inputWorkDays) {
        
        switch (workDay) {
            
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            
            case "Martes":
                await page.locator("input#tuesday").click();
                break;

            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;

            case "Jueves":
                await page.locator("input#thursday").click();
                break;

            case "Viernes":
                await page.locator("input#friday").click();
                break;
        }
    }

    await page.locator("input#picture").setInputFiles('images/bobesponja.jpg');
    
    let summaryPage;

    try {
      [summaryPage] = await Promise.all([
        page.waitForEvent("popup", { timeout: 1000 }),
        page.locator("button#save-btn").click()
      ]);
    } catch (e) {
      summaryPage = undefined;
    }

    //valor no resuelto, el locator debe buscarlo en el dom
    // aca sí se usa await
    await expect (page.locator("div.alert")).toBeVisible({timeout: 1000});
    
    //valor ya resuelto, no uso await
    expect (summaryPage).toBeUndefined();

});

test("registration-Ej4", async ({ page }) => {

    await page.goto("http://127.0.0.1:5500/register.html")
    
    let testCase = {
        nombre : "Juan",
        apellido: "Perez",
        edad: "10"
    }
    
    await loadRegister(page, testCase);
    
    let summaryPage;

    [summaryPage] = await Promise.all([
        
        page.waitForEvent("popup"),
        page.locator("button#save-btn").click()
    
    ]);


    const imageSrc = await summaryPage
        .locator("//strong[contains(.,'Foto perfil')]/ancestor::p//img")
        .getAttribute("src");

    expect(imageSrc).toContain("data:image/jpeg");

});

async function loadRegister(page: Page, person) {

    const inputSex = "M";
    const inputWorkDays = ["Lunes", "Martes"];

    await page.locator("input#name").fill("Jose");
    await page.locator("input#last-name").fill("Suarez");
    await page.locator("input#age").fill("10");
    await page.locator("id=country").selectOption("Argentina");

    await page.locator(`input#sex-${inputSex.toLowerCase()}`).click();

    await page.locator("input#email").fill("abc");
    
    for (let workDay of inputWorkDays) {
        
        switch (workDay) {
            
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            
            case "Martes":
                await page.locator("input#tuesday").click();
                break;

            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;

            case "Jueves":
                await page.locator("input#thursday").click();
                break;

            case "Viernes":
                await page.locator("input#friday").click();
                break;
        }
    }

    await page.locator("input#picture").setInputFiles('images/bobesponja.jpg');

}


/*


async function loadRegister(page, person) {
    // Ejemplo de objeto person:
    // {
    //   name: "Jose",
    //   lastName: "Suarez",
    //   age: "10",
    //   country: "Argentina",
    //   sex: "M",
    //   email: "abc@xyz.com",
    //   workDays: ["Lunes", "Martes"],
    //   picture: "images/bobesponja.jpg"
    // }

    await page.locator("input#name").fill(person.name);
    await page.locator("input#last-name").fill(person.lastName);
    await page.locator("input#age").fill(person.age);
    await page.locator("select#country").selectOption(person.country);

    await page.locator(`input#sex-${person.sex.toLowerCase()}`).click();
    await page.locator("input#email").fill(person.email);

    const dayMap = {
        "Lunes": "monday",
        "Martes": "tuesday",
        "Miercoles": "wednesday",
        "Jueves": "thursday",
        "Viernes": "friday"
    };

    for (let day of person.workDays) {
        const selector = dayMap[day];
        if (selector) {
            await page.locator(`input#${selector}`).click();
        }
    }

    if (person.picture) {
        await page.locator("input#picture").setInputFiles(person.picture);
    }
}


await loadRegister(page, {
    name: "Jose",
    lastName: "Suarez",
    age: "10",
    country: "Argentina",
    sex: "M",
    email: "abc@xyz.com",
    workDays: ["Lunes", "Martes"],
    picture: "images/bobesponja.jpg"
});

*/

/*

para evitar el error de tipado en person y page

interface Person {
  name: string;
  lastName: string;
  age: string;
  country: string;
  sex: string;
  email: string;
  workDays: string[];
  picture?: string;
}

async function loadRegister(page: Page, person: Person) {
    // ...
}


En TypeScript, cuando ves algo como:

picture?: string;


significa lo siguiente:

picture es el nombre de la propiedad.

string indica que, si existe, su valor debe ser de tipo cadena de texto.

? (el signo de interrogación) significa que la propiedad es opcional. Es decir, un objeto que tenga este tipo puede o no tener la propiedad picture.

Por ejemplo, si tienes una interfaz:

interface User {
  name: string;
  picture?: string;
}


Entonces estos objetos son válidos:

const user1: User = { name: "Jose" }; // está bien, picture no está definido
const user2: User = { name: "Jose", picture: "foto.jpg" }; // también está bien


⚡ En resumen: ? hace que la propiedad no sea obligatoria.

Si quieres, te puedo explicar también cómo usarla con valores undefined o null y la diferencia con simplemente poner picture: string | undefined.

*/