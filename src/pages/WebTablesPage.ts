// Import Playwright Page and Locator types
import { Page,Locator } from "playwright";
import { BasePage } from "./BasePage";
import { environment } from "../config/environment";

// Define the structure of one table record
export interface WebTableRecod{
    firstName : string;
    lastName : string;
    age:number;
    email:string;
    salary:number;
    department:string;
}

// Create the Web Tables Page Object
export class WebTablesPage extends BasePage{

    // // Store the Playwright page
    // private readonly page:Page;

    // Store the locator for all table rows
    //Playwright locators are designed to work with dynamic page content and support automatic waiting and retry behavior for relevant operations
    private readonly tableRows:Locator;

     // Constructor receives the current browser page
     constructor(page:Page){

       super(page);
       
         // Locate all rows inside the table body
         //this.tableRows=page.locator(".rt-tbody .rt-tr-group")
         // Locate all rows using accessibility role
         this.tableRows = page.getByRole("row");
     }

     // Open the DemoQA Web Tables page
     async openWebTablePage():Promise<void>{
        await this.navigate(`${environment.baseurl}/webtables`);

     }

     // Fetch all populated table records method
     async getAllTableRecords():Promise<WebTableRecod[]>{

        // Print the current page URL
console.log("Current URL:", this.page.url());

// Print the page title
console.log("Page Title:", await this.page.title());

// Count rows matching the table locator
console.log(
    "Rows found:",
    await this.page.locator(".rt-tbody .rt-tr-group").count()
);

// Check rows using accessibility roles

// Wait until Cierra's table row is visible
       await this.tableRows
                .filter({ hasText: "Cierra" })
                .first()
                .waitFor({
        state: "visible",
        timeout: 15000
    });

        // Create an array to store records
        const records:WebTableRecod[]=[];

         // Count all table rows
         //It returns the number of elements matching the row locator.
         const rowCount= await this.tableRows.count();

         // Print total matching rows
        console.log("Total rows found:", rowCount);

         // Loop through each row
         for(let i=1; i<rowCount; i++){

            

             // Select the current row
             const row = this.tableRows.nth(i)

             // Print current row for debugging
            console.log( `Row ${i + 1}:`, await row.innerText()); 

            // Locate cells using accessibility role
             const cell = row.getByRole("cell");

             // Read the first-name cell
             const firstName=(await cell.nth(0).innerText()).trim();

             // Skip empty placeholder rows
            if (firstName === "") {

                continue;
            }

            // Read the remaining cells
            const lastName=(await cell.nth(1).innerText()).trim();

            const ageText=(await cell.nth(2).innerText()).trim();

            const email=(await cell.nth(3).innerText()).trim();

            const salaryText=(await cell.nth(4).innerText()).trim();

            const department=(await cell.nth(5).innerText()).trim();

            // Print raw values for debugging
            //It helps reveal hidden characters or unexpected text
            console.log("Age raw value:", JSON.stringify(ageText));

            console.log("Salary raw value:", JSON.stringify(salaryText));

            // Convert numeric values

            //Web table values are read as text.
            //Number() converts numeric text into a number.
            const age=Number(ageText);

            const salary=Number(salaryText);

            // Store the record in the array
            records.push({
                firstName,
                lastName,
                age,
                email,
                salary,
                department

            });



         }
         // Return all populated records
         return records;

     }

     


}