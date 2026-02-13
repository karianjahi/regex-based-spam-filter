# 🛡️ Regex-Based Spam Filter

![MIT License](https://img.shields.io/badge/License-MIT-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Regex](https://img.shields.io/badge/Regex-Powered-blue)

A lightweight **client-side spam detection tool** built with JavaScript
and regular expressions.\
Designed to detect suspicious patterns such as currency tricks, symbol
abuse, and common spam phrases in text inputs.

------------------------------------------------------------------------

## 🚀 Features

-   🔎 Pattern-based spam detection using **regular expressions**
-   💰 Detects suspicious number + symbol combinations (e.g., `3$`,
    `100 $`, etc.)
-   ⚡ Instant browser-based validation
-   🧩 Clean modular JS logic
-   🎨 Simple HTML/CSS interface
-   📦 No dependencies required

------------------------------------------------------------------------

## 📁 Project Structure

    regex-based-spam-filter/
    │
    ├── index.html     # Main UI
    ├── styles.css     # Styling
    ├── script.js      # Regex logic + validation
    ├── LICENSE        # MIT License
    └── README.md      # Project documentation

------------------------------------------------------------------------

## 🧠 How It Works

The filter uses JavaScript's `RegExp` and `.test()` method:

``` js
const regex = /\d+\s*[$&]/;
regex.test(inputText);
```

### Detects:

-   Numbers followed by `$` or `&`
-   Suspicious formatting patterns
-   Easily extendable with additional regex rules

------------------------------------------------------------------------

## 🛠️ Installation

### Option 1 --- Clone the repository

``` bash
git clone https://github.com/karianjahi/regex-based-spam-filter.git
cd regex-based-spam-filter
```

### Option 2 --- Download ZIP

Click **Code → Download ZIP** on GitHub.

Then simply open:

    index.html

in your browser.

------------------------------------------------------------------------

## 🧪 Example Detection

Input:

    I gave him 3 $ but he misplaced

Result:

    ⚠️ Potential spam detected

------------------------------------------------------------------------

## 📌 Customization

You can extend the regex patterns in `script.js`:

``` js
const patterns = [
  /\d+\s*[$&]/,
  /free money/i,
  /click here/i
];
```

------------------------------------------------------------------------

## 📜 License

This project is licensed under the **MIT License**.

------------------------------------------------------------------------

## 👨‍💻 Author

**Dr. Joseph Njeri**\
🔗 GitHub: https://github.com/karianjahi

------------------------------------------------------------------------

⭐ If you found this useful, consider giving the repository a star!
