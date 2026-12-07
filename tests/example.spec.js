import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator('#name').fill('sudeepthi',{timeout:6000});
  await page.locator('#email').fill('sudeepthi@gmail.com',{timeout:6000});
  await page.getByPlaceholder('Enter Phone').fill('9789592124');
  await page.getByRole('textbox',{name:'Address:'}).fill('18/516');
  await page.getByText('Female').click();
  let days=['Sunday','Monday','Wednesday'];
  for(let day of days)
  {
    await page.getByRole('checkbox',{name:day}).check({timeout: 20000});
  }
  let dropdown= page.locator('#country');
  await dropdown.selectOption({value:'canada'});
  await page.locator('#colors').selectOption({value:'red'});
  await page.locator('#animals').selectOption({value:'deer'});
  await page.locator('#datepicker').fill('01/11/2016');
  await page.locator('#txtDate').click();
  await page.getByLabel('Select month').selectOption('8');
  await page.getByLabel('Select year').selectOption('2025');
  await page.locator('#ui-datepicker-div').getByRole('link', { name: '3', exact: true }).click();
 

  await page.getByPlaceholder('Start Date').fill('2026-12-03');
  await page.getByPlaceholder('End Date').fill('2026-12-05');
  await page.getByText('Submit').first().click();
  await page.locator('.wikipedia-search-input').fill('selenium');
  await page.locator('.wikipedia-search-button').click();
  const result = page.getByText('Selenium in biology');
  await expect(result).toBeVisible();
  const page1 = page; // Parent page
  const [page2] = await Promise.all([
  page.waitForEvent('popup'),
  await result.click(),
]);
  await page1.bringToFront();
  await page.getByText('START').click();

  
  page.once('dialog', async dialog=>{
    await expect(dialog.message()).toBe("I am an alert box!");
    await dialog.accept();
  })
  await page.locator('#alertBtn').click();
 
  page.once('dialog', async dialog=>{
   await expect(dialog.message()).toBe("Press a button!");
    await dialog.dismiss();
})
await page.locator('#confirmBtn').click();

page.once('dialog', async dialog=>{
  await expect(dialog.message()).toBe("Please enter your name:");
  await dialog.accept("sudeepthi");
})
await page.locator('#promptBtn').click();
expect(await page.locator('p',{hastext:'Hello sudeepthi! How are you today?'}).first()).toBeVisible();

const popid=page.locator("#PopUp");
const[childpage]=await Promise.all([
  page.waitForEvent('popup'),
  await popid.click(),
])
await childpage.close();
await page1.bringToFront();

const newtab=page.getByRole('button',{name:'New Tab'})
const [tab]=await Promise.all([page.waitForEvent('popup'), await newtab.click()]);
await tab.close();
await page.bringToFront();

await page.getByRole('button',{name:'Point Me'}).hover();
await page.getByText('Laptops').first().click();
await page.getByText('Copy Text').dblclick();
const source=page.locator("#draggable");
const target=page.locator("#droppable");
await source.dragTo(target);
await page.locator('.ui-slider-handle').first().click();
await page.getByPlaceholder('Select an item').click();
const item = page.getByText("Item 20");
await item.scrollIntoViewIfNeeded();
await item.click();
const LaptopLink=page.getByText('Apple');
//await LaptopLink.click();
const[tab1]=await Promise.all([page.waitForLoadState('networkidle'), LaptopLink.click()]);

await page.goBack();
await expect(page.locator('#singleFileInput')).toBeVisible();
await page.locator('#singleFileInput').setInputFiles('D:/Updated Resume_Sai sudeepthi_2026 (1).docx');
await page.locator('#multipleFilesInput').setInputFiles('D:/Updated Resume_Sai sudeepthi_2026 (1).docx');

const rows= page.locator('[name="BookTable"]');
const count= await rows.count();
for(let i=0;i<count;i++)
{
const row=rows.nth(i);
const book=await row.locator("td").nth(0).textContent();
if(book==="Master In Selenium")
{
  const data = await row.locator("td").allTextContents();
        console.log(data);
        break;
}
}
await page.pause();
})
