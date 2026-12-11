import { Given,When,Then } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import { CustomWorld } from "../support/World";
// Import the table record type
import type { WebTableRecod } from "../pages/WebTablesPage";

// Store fetched records for this scenario
// let tableRecords:WebTableRecod[]=[];

//open web table page
Given("User opens DemoQA Web Tables page", async function (this:CustomWorld) {

       await this.webTablePage.openWebTablePage();
});

// Fetch table data
When("User fetches all web table records", async function(this:CustomWorld){

    // Read all populated rows
    this.tableRecords=await this.webTablePage.getAllTableRecords();

    console.log("All Webtable records :",this.tableRecords);

});


//// Validate record count
Then("Web table should contain {int} records", async function(this:CustomWorld,expectedCount:number){
     // Compare actual and expected counts

     expect(this.tableRecords.length).toBe(expectedCount);


});

// Validate employee details
Then("Web table should contain employee {string} {string} in department {string}", async function(this:CustomWorld,firstName:string, lastName:string, department:string){
    // Search for the matching recordE
    const employee=this.tableRecords.find(record=>record.firstName===firstName && 
                                              record.lastName===lastName);

                // Verify employee exists
                expect(employee).toBeDefined();
                
                 // Verify employee department
                 expect(employee?.department).toBe(department);
});

