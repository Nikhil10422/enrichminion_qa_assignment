
# enrichminion_qa_assignment

This repo contains UI & API test cases, bug reports, and automation samples (Playwright).

## Structure
- ui_test_cases.xlsx
- api_test_cases.xlsx
- bug_report.md
- automation/playwright/ (Playwright project)

## How to run Playwright tests
1. cd automation/playwright
2. npm install
3. npx playwright install
4. npx playwright test

Set environment variable BASE_URL if needed:
`BASE_URL=https://enrichminion.vercel.app npx playwright test`

