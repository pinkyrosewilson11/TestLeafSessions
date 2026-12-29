// 1. Importing the test function( test function allows to define and execute the 
// playwright tests)from the playwright library 

import{chromium, test} from "@playwright/test" ;

// test function that you are calling the same function imported from@playwright/test  
test("Learn to launch the browser", async()=>{

let browser= await chromium.launch();
let context= await browser.newContext();
let page= await context.newPage();

await page.goto("https://platform.testleaf.com/#/");

//url of the page

const url = page.url();
console.log(url);

await page.waitForLoadState("domcontentloaded");
await page.waitForTimeout(3000);

console.log(await page.title());

})



test.only("launch the browser using the page fixture", async({page})=>{
// playwright provides built-in fixture called page, page represents the browser tab.
// playwright automatically creates browser context and page 
await page.goto("https://www.google.com/");
const url= page.url();
const title= await page.title();

console.log("The title of the page is :", title);

}


)