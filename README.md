# SauceDemo Playwright Automation

## Project Overview
This project contains automated end-to-end test cases for the SauceDemo e-commerce application using **Playwright with JavaScript** and the **Page Object Model (POM)** design pattern.

The objective is to validate important e-commerce functionalities and ensure application reliability.

## Technologies Used
- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Visual Studio Code

## Test Coverage

The following functionalities have been automated:

- Login functionality (Valid and Invalid Login)
- Product verification
- Product sorting (Name and Price)
- Shopping cart operations (Add and Remove Products)
- Checkout form validations
- Order overview and confirmation
- Order completion verification
- Navigation functionality (Menu, Logout, Reset App State)

## Project Structure

```text
SauceDemo-Playwright-Automation/
│
├── page/
│   ├── SauceCartPage.js
│   ├── SauceCheckout.js
│   ├── SauceLogin.js
│   ├── SauceNavigationPage.js
│   └── SauceProductPage.js
│
├── tests/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/SANGAVI-S/SauceDemo-Playwright-Automation.git
```

Navigate to the project directory:

```bash
cd SauceDemo-Playwright-Automation
```

Install dependencies:

```bash
npm install
```

Install Playwright Chromium browser:

```bash
npx playwright install chromium
```

## Run Tests

Execute all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View HTML test report:

```bash
npx playwright show-report
```

## Test Results

**33 test cases passed successfully.**

## Author

**Sangavi**

GitHub: https://github.com/SANGAVI-S