//World is the scenario context.
//It holds the objects required by the current Cucumber scenario:

import {
    World,
    IWorldOptions,
    setWorldConstructor
} from "@cucumber/cucumber";

import type {
    Browser,
    BrowserContext,
    Page
} from "playwright";

import type{
    APIRequestContext,
    APIResponse
} from "@playwright/test"

import type {
    TextBoxPage
} from "../pages/TextBoxPage";

import type {
    TextBoxData
} from "../utils/dataReader";

import type{
    ApiClient
} from "../api/ApiClient";

import type { WebTableRecod } from "../pages/WebTablesPage";

import { WebTablesPage } from "../pages/WebTablesPage";
//we keep scenario-specific objects in CustomWorld
//This will also make the framework better prepared for parallel execution later.
export class CustomWorld extends World {
// The ! after a property tells TypeScript that the property will be assigned before use, even if the 
//constructor does not initialize it. 

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    
    textBoxPage!: TextBoxPage;
    testData!: TextBoxData;
    webTablePage!:WebTablesPage;
    tableRecords: WebTableRecod[] =[];

    // API objects
    apiRequest!:APIRequestContext;
    apiClient!:ApiClient;
    apiResponse!:APIResponse;
    createdObjectId!:string;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(CustomWorld);