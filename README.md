# Singlish Transliteration Accuracy Testing Automation

This project automates the testing of the Chat Sinhala transliteration function at [PixelsSuite](https://www.pixelssuite.com/chat-translator). It includes 50 negative test cases designed to identify inaccuracies in converting informal Singlish to Sinhala.

## Prerequisites

-   Node.js (v16 or higher)
-   npm

## Installation

1.  Clone the repository or extract the zip file.
2.  Navigate to the project directory:
    ```bash
    cd test_automation
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Install Playwright browsers:
    ```bash
    npx playwright install chromium
    ```

## Running Tests

To run all 50 test cases and see the execution results in the console:

```bash
npx playwright test
```

## Project Structure

-   `tests/transliteration.spec.js`: Main Playwright test script.
-   `test-data/testCases.json`: 50 negative test cases with input and expected output.
-   `Assignment 1 - Test cases.xlsx`: Final report containing test results and rationales.
-   `generate_excel.js`: Utility script to generate the Excel report from results.
-   `run_discovery.js`: Script used to discover actual outputs from the live application.

## Test Results

The results are recorded in `Assignment 1 - Test cases.xlsx` as required by the assignment guidelines. Each test case includes the input type, rationale, and the actual output produced by the application compared against the expected correct Sinhala transliteration.
