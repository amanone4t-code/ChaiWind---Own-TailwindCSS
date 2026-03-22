
const styles = {
  ...spacing,
  ...typography,
  ...colors,
  ...layout,
  ...borders,
};

const spacing = {
  // Margin - all sides
  "chai-m-1": "margin: 0.25rem",
  "chai-m-2": "margin: 0.5rem",
  "chai-m-4": "margin: 1rem",
  "chai-m-8": "margin: 2rem",

  // Margin - individual sides
  "chai-mt-1": "margin-top: 0.25rem",
  "chai-mt-2": "margin-top: 0.5rem",
  "chai-mt-4": "margin-top: 1rem",
  "chai-mt-8": "margin-top: 2rem",
  "chai-mb-1": "margin-bottom: 0.25rem",
  "chai-mb-2": "margin-bottom: 0.5rem",
  "chai-mb-4": "margin-bottom: 1rem",
  "chai-mb-8": "margin-bottom: 2rem",
  "chai-ml-4": "margin-left: 1rem",
  "chai-mr-4": "margin-right: 1rem",

  // Padding - all sides
  "chai-p-1": "padding: 0.25rem",
  "chai-p-2": "padding: 0.5rem",
  "chai-p-4": "padding: 1rem",
  "chai-p-8": "padding: 2rem",

  // Padding - individual sides
  "chai-pt-4": "padding-top: 1rem",
  "chai-pb-4": "padding-bottom: 1rem",
  "chai-pl-4": "padding-left: 1rem",
  "chai-pr-4": "padding-right: 1rem",
};

const typography = {
  // Font sizes
  "chai-text-xs":   "font-size: 0.75rem",
  "chai-text-sm":   "font-size: 0.875rem",
  "chai-text-base": "font-size: 1rem",
  "chai-text-lg":   "font-size: 1.125rem",
  "chai-text-xl":   "font-size: 1.25rem",
  "chai-text-2xl":  "font-size: 1.5rem",
  "chai-text-3xl":  "font-size: 1.875rem",

  // Font weight
  "chai-font-thin":     "font-weight: 100",
  "chai-font-normal":   "font-weight: 400",
  "chai-font-medium":   "font-weight: 500",
  "chai-font-semibold": "font-weight: 600",
  "chai-font-bold":     "font-weight: 700",

  // Text alignment
  "chai-text-left":   "text-align: left",
  "chai-text-center": "text-align: center",
  "chai-text-right":  "text-align: right",

  // Text decoration & transform
  "chai-underline":    "text-decoration: underline",
  "chai-line-through": "text-decoration: line-through",
  "chai-uppercase":    "text-transform: uppercase",
  "chai-lowercase":    "text-transform: lowercase",
  "chai-capitalize":   "text-transform: capitalize",
};

const colors = {
  // Background colors
  "chai-bg-white":   "background-color: #ffffff",
  "chai-bg-black":   "background-color: #000000",
  "chai-bg-red":     "background-color: #ef4444",
  "chai-bg-blue":    "background-color: #3b82f6",
  "chai-bg-green":   "background-color: #22c55e",
  "chai-bg-yellow":  "background-color: #eab308",
  "chai-bg-purple":  "background-color: #a855f7",
  "chai-bg-gray":    "background-color: #6b7280",
  "chai-bg-orange":  "background-color: #f97316",

  // Text colors
  "chai-text-white":  "color: #ffffff",
  "chai-text-black":  "color: #000000",
  "chai-text-red":    "color: #ef4444",
  "chai-text-blue":   "color: #3b82f6",
  "chai-text-green":  "color: #22c55e",
  "chai-text-yellow": "color: #eab308",
  "chai-text-purple": "color: #a855f7",
  "chai-text-gray":   "color: #6b7280",
  "chai-text-orange": "color: #f97316",
};

const layout = {
  // Display
  "chai-block":        "display: block",
  "chai-inline":       "display: inline",
  "chai-inline-block": "display: inline-block",
  "chai-hidden":       "display: none",
  "chai-flex":         "display: flex",
  "chai-grid":         "display: grid",

  // Flexbox
  "chai-flex-row":      "flex-direction: row",
  "chai-flex-col":      "flex-direction: column",
  "chai-flex-wrap":     "flex-wrap: wrap",
  "chai-flex-nowrap":   "flex-wrap: nowrap",
  "chai-justify-start":   "justify-content: flex-start",
  "chai-justify-center":  "justify-content: center",
  "chai-justify-end":     "justify-content: flex-end",
  "chai-justify-between": "justify-content: space-between",
  "chai-justify-around":  "justify-content: space-around",
  "chai-items-start":   "align-items: flex-start",
  "chai-items-center":  "align-items: center",
  "chai-items-end":     "align-items: flex-end",

  // Grid
  "chai-grid-cols-2": "grid-template-columns: repeat(2, 1fr)",
  "chai-grid-cols-3": "grid-template-columns: repeat(3, 1fr)",
  "chai-grid-cols-4": "grid-template-columns: repeat(4, 1fr)",
  "chai-gap-2": "gap: 0.5rem",
  "chai-gap-4": "gap: 1rem",
  "chai-gap-8": "gap: 2rem",

  // Width & Height
  "chai-w-full":   "width: 100%",
  "chai-w-half":   "width: 50%",
  "chai-w-screen": "width: 100vw",
  "chai-h-full":   "height: 100%",
  "chai-h-screen": "height: 100vh",

  // Position
  "chai-relative": "position: relative",
  "chai-absolute": "position: absolute",
  "chai-fixed":    "position: fixed",
};

const borders = {
  // Border width
  "chai-border":   "border-width: 1px; border-style: solid",
  "chai-border-2": "border-width: 2px; border-style: solid",
  "chai-border-4": "border-width: 4px; border-style: solid",

  // Border radius
  "chai-rounded-sm": "border-radius: 0.25rem",
  "chai-rounded":    "border-radius: 0.5rem",
  "chai-rounded-lg": "border-radius: 0.75rem",
  "chai-rounded-xl": "border-radius: 1rem",
  "chai-rounded-full": "border-radius: 9999px",

  // Border colors
  "chai-border-red":   "border-color: #ef4444",
  "chai-border-blue":  "border-color: #3b82f6",
  "chai-border-gray":  "border-color: #6b7280",
  "chai-border-black": "border-color: #000000",
};

function applyStyles() {
  let cssText = "";

  document.querySelectorAll("*").forEach(element => {
    element.classList.forEach(className => {

      if (styles[className]) {
        cssText += `.${className} { ${styles[className]}; } `;
      }

    });
  });

  const styleTag = document.createElement("style");
  styleTag.textContent = cssText;
  document.head.appendChild(styleTag);
}

applyStyles();