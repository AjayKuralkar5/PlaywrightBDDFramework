import {
readFile
} from "node:fs/promises";

export interface FailureAnalysis {

category: string;

summary: string;

likelyFile: string;

recommendedActions: string[];

confidence: string;
}

export async function analyzeFailure(
filePath: string
): Promise<FailureAnalysis> {

const content =
await readFile(
filePath,
"utf8"
);

const text =
content.toLowerCase();

// Locator problem
if (
text.includes("element not found")
||
text.includes("locator")
) {

return {

category:
"Locator Issue",

summary:
"The automation test could not find the expected UI element.",

likelyFile:
"src/pages/TextBoxPage.ts",

recommendedActions: [

"Check the failed element locator.",

"Inspect the element in the browser.",

"Verify whether the ID, CSS selector, or XPath changed.",

"Run only the failed TextBox scenario again."
],

confidence:
"High"
};
}


// API problem
if (
text.includes("status")
&&
(
text.includes("400")
||
text.includes("404")
||
text.includes("500")
)
) {

return {

category:
"API Failure",

summary:
"The API returned an unexpected HTTP status code.",

likelyFile:
"src/api/ApiClient.ts or API Step Definition",

recommendedActions: [

"Check the API endpoint.",

"Check the request method.",

"Check request headers and request body.",

"Review the API response body."
],

confidence:
"High"
};
}

// Timeout problem
if (
text.includes("timeout")
||
text.includes("timed out")
) {

return {

category:
"Timeout Issue",

summary:
"The automation operation did not complete within the configured timeout.",

likelyFile:
"Page Object, Hooks, or environment.ts",

recommendedActions: [

"Find the exact operation that timed out.",

"Check whether the element or API was available.",

"Check synchronization before increasing timeout.",

"Verify environment performance."
],

confidence:
"Medium"
};
}


// Assertion problem
if (
text.includes("expected")
&&
text.includes("received")
) {

return {

category:
"Assertion Failure",

summary:
"The actual result did not match the expected result.",

likelyFile:
"Step Definition or Page Object assertion",

recommendedActions: [

"Check expected test data.",

"Check the actual application result.",

"Verify assertion logic.",

"Confirm application behavior against the requirement."
],

confidence:
"High"
};
}

return {

category:
"Unknown",

summary:
"The available failure information is not enough to classify the issue.",

likelyFile:
"Unknown",

recommendedActions: [

"Review the complete stack trace.",

"Check the Cucumber HTML report.",

"Check the failure screenshot.",

"Review application or environment logs."
],

confidence:
"Low"
};
}