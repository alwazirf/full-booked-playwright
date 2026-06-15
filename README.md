# Presentation Playwright Automation Framework

A modern end-to-end automation testing framework built using **Playwright**, **JavaScript**, and the **Page Object Model (POM)** pattern.

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   npm (comes packaged with Node.js)

### ⚙️ Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/alwazirf/full-booked-playwright.git
    cd full-booked-playwright
    ```

2.  **Install Dependencies**
    Install the required packages defined in `package.json`:
    ```bash
    npm install
    ```

3.  **Install Playwright Browsers**
    Download and configure the browser binaries required by Playwright:
    ```bash
    npx playwright install
    ```

---

## 🔧 Environment Configuration

This project uses `dotenv` to manage environment-specific variables.

1.  Create a `.env` file in the root directory:
    ```bash
    touch .env
    ```

2.  Add the required environment variables:
    ```env
    BASE_URL=https://eventhub.rahulshettyacademy.com
    ```

---

## 📁 Repository Structure

The project follows a clean Page Object Model (POM) structure:

```text
presentation-playwright/
├── pages/                  # Page Object classes (UI elements & actions)
│   └── LoginPage.js        # Page actions & selectors for Login Page
├── tests/                  # Test specifications / test cases
│   └── login.spec.js       # Login functional tests
├── .env                    # Environment variables (not tracked in Git)
├── .gitignore              # Files/folders to ignore in Git
├── package.json            # Node.js project manifest & dependencies
├── playwright.config.js    # Playwright configuration settings
└── README.md               # Project documentation
```

---

## 🏃 Run Tests

You can execute the test suite using various Playwright CLI options:

### Run All Tests (Headless Mode)
Runs all tests across configured browsers in the background.
```bash
npx playwright test
```

### Run Tests in Debug Mode
Opens the Playwright Inspector, allowing you to step through the test execution line by line.
```bash
npx playwright test --debug
```

### Run Tests in UI Mode
Launches the interactive Playwright UI mode, which provides a time-travel debugging experience, watch mode, and visual reports.
```bash
npx playwright test --ui
```

### Run a Specific Test File
Runs only the tests contained within a specified file.
```bash
npx playwright test tests/login.spec.js
```

### View Test Report
Playwright automatically generates a local HTML report after a test run finishes. View it by running:
```bash
npx playwright show-report
```

---

## 🛠️ Framework Design Patterns

### 📄 Page Object Model (POM)
Page Objects represent the structure and interactive elements of web pages in separate classes, promoting clean code separation and reusability.

**Example Page Object (`pages/LoginPage.js`):**
```javascript
class LoginPage {
    constructor(page) {
        this.page = page;
    }

    async gotoLoginPage() {
        await this.page.goto(`${process.env.BASE_URL}`);
    }
}

module.exports = { LoginPage };
```

**Example Test Spec (`tests/login.spec.js`):**
```javascript
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("Login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
});
```
