☕ ChaiWind — Build Your Own TailwindCSS

A from-scratch JavaScript implementation of a utility-first CSS framework, inspired by TailwindCSS. Built to understand how modern CSS frameworks really work under the hood.


What is ChaiWind?
ChaiWind is a learning-focused project that recreates the core mechanics of TailwindCSS from the ground up using vanilla JavaScript. Instead of just using a CSS framework, this project digs into how one is built — from parsing utility class names to generating CSS on the fly.
Think of it as brewing your own chai instead of buying a store-bought teabag. Same idea, but you understand every ingredient.

Features

Custom utility-first CSS class generation inspired by TailwindCSS
Built with pure JavaScript (95%+ of the codebase)
Lightweight, zero external CSS framework dependencies
Clean index.html demo to see the framework in action
Simple project structure — easy to read, extend, and learn from


Project Structure
ChaiWind---Own-TailwindCSS/
├── index.html       # Demo HTML file using ChaiWind classes
├── main.js          # Core framework logic — class parser & CSS generator
├── package.json     # Project metadata
└── .gitignore       # Git ignore rules

Getting Started
Prerequisites
Make sure you have Node.js installed on your machine.
Installation
Clone the repository and install dependencies:
bashgit clone https://github.com/amanone4t-code/ChaiWind---Own-TailwindCSS.git
cd ChaiWind---Own-TailwindCSS
npm install
Running the Project
Open index.html directly in your browser, or use a local development server like Live Server in VS Code for the best experience.

How It Works
ChaiWind works by scanning your HTML for utility class names and dynamically generating the corresponding CSS rules — similar to how TailwindCSS's JIT (Just-in-Time) mode works. The core logic lives in main.js, which:

Scans the DOM for elements and their class names
Parses each class name to identify the utility and its value (e.g., text-red, p-4)
Generates the appropriate CSS and injects it into the page

This makes it a fantastic project for understanding how utility-first frameworks turn class names into styles.

What You'll Learn from This Project
Building a CSS framework from scratch teaches concepts that are hard to pick up just by using TailwindCSS:

How utility class names map to CSS properties
String parsing and pattern matching in JavaScript
Dynamic stylesheet injection via the DOM
The design philosophy behind atomic/utility-first CSS


Supported Utility Classes
ChaiWind uses a chai- prefix for all its utility classes, which keeps them clearly namespaced and avoids conflicts with any other CSS you may have on the page. You apply them directly in your HTML just like TailwindCSS — no configuration files needed.
html<h1 class="chai-bg-blue">Hello, ChaiWind!</h1>

Background Colors
Background color utilities let you set the background-color of any element. The class format is chai-bg-{color}.
ClassCSS Outputchai-bg-redbackground-color: redchai-bg-bluebackground-color: bluechai-bg-greenbackground-color: greenchai-bg-yellowbackground-color: yellowchai-bg-whitebackground-color: whitechai-bg-blackbackground-color: blackchai-bg-graybackground-color: graychai-bg-orangebackground-color: orangechai-bg-purplebackground-color: purplechai-bg-pinkbackground-color: pink

Text Colors
Text color utilities control the color property of an element's text content. The format is chai-text-{color}.
ClassCSS Outputchai-text-redcolor: redchai-text-bluecolor: bluechai-text-greencolor: greenchai-text-whitecolor: whitechai-text-blackcolor: blackchai-text-graycolor: graychai-text-yellowcolor: yellow

Spacing — Padding
Padding utilities add inner spacing to an element. ChaiWind supports both uniform padding and directional padding using the chai-p-{value} pattern.
ClassCSS Outputchai-p-1padding: 4pxchai-p-2padding: 8pxchai-p-4padding: 16pxchai-p-6padding: 24pxchai-p-8padding: 32pxchai-px-4padding-left: 16px; padding-right: 16pxchai-py-4padding-top: 16px; padding-bottom: 16px

Spacing — Margin
Margin utilities add outer spacing around an element, using the chai-m-{value} pattern.
ClassCSS Outputchai-m-1margin: 4pxchai-m-2margin: 8pxchai-m-4margin: 16pxchai-m-6margin: 24pxchai-m-8margin: 32pxchai-mx-4margin-left: 16px; margin-right: 16pxchai-my-4margin-top: 16px; margin-bottom: 16px

Typography — Font Size
Font size utilities follow the chai-text-{size} pattern and map to standard readable scale values.
ClassCSS Outputchai-text-xsfont-size: 12pxchai-text-smfont-size: 14pxchai-text-basefont-size: 16pxchai-text-lgfont-size: 18pxchai-text-xlfont-size: 20pxchai-text-2xlfont-size: 24pxchai-text-3xlfont-size: 30px

Typography — Font Weight
Font weight utilities let you control text boldness using the chai-font-{weight} pattern.
ClassCSS Outputchai-font-thinfont-weight: 100chai-font-normalfont-weight: 400chai-font-mediumfont-weight: 500chai-font-semiboldfont-weight: 600chai-font-boldfont-weight: 700chai-font-extraboldfont-weight: 800

Display & Layout
Layout utilities control how elements are displayed and positioned on the page.
ClassCSS Outputchai-flexdisplay: flexchai-blockdisplay: blockchai-inlinedisplay: inlinechai-hiddendisplay: nonechai-flex-rowflex-direction: rowchai-flex-colflex-direction: columnchai-items-centeralign-items: centerchai-justify-centerjustify-content: centerchai-justify-betweenjustify-content: space-between

Width & Height
Size utilities help you define the dimensions of an element.
ClassCSS Outputchai-w-fullwidth: 100%chai-w-halfwidth: 50%chai-h-fullheight: 100%chai-h-screenheight: 100vhchai-w-screenwidth: 100vw

Border & Rounded Corners
Border utilities let you add outlines and rounded corners to elements.
ClassCSS Outputchai-borderborder: 1px solid blackchai-border-2border: 2px solid blackchai-roundedborder-radius: 4pxchai-rounded-mdborder-radius: 8pxchai-rounded-lgborder-radius: 12pxchai-rounded-fullborder-radius: 9999px

Usage Example
Here is a quick example showing how to combine multiple ChaiWind utilities to build a styled card component:
html<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ChaiWind Demo</title>
</head>
<body class="chai-bg-gray chai-flex chai-items-center chai-justify-center chai-h-screen">

  <div class="chai-bg-white chai-p-8 chai-rounded-lg chai-border">
    <h1 class="chai-text-2xl chai-font-bold chai-text-blue">Welcome to ChaiWind ☕</h1>
    <p class="chai-text-base chai-text-gray chai-my-4">
      A utility-first CSS framework built from scratch in JavaScript.
    </p>
    <button class="chai-bg-blue chai-text-white chai-px-4 chai-py-4 chai-rounded-md">
      Get Started
    </button>
  </div>

  <script src="main.js"></script>
</body>
</html>
