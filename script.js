function calculateClamp() {
  // Get input values
  const rootFontSize =
    parseFloat(document.getElementById("rootFontSize").value) || 16;
  const minSize = parseFloat(document.getElementById("minSize").value) || 32;
  const maxSize = parseFloat(document.getElementById("maxSize").value) || 72;
  const minScreen =
    parseFloat(document.getElementById("minScreen").value) || 400;
  const maxScreen =
    parseFloat(document.getElementById("maxScreen").value) || 1400;

  // // Validate inputs
  // if (minSize >= maxSize) {
  //     alert('Max size must be greater than min size');
  //     return;
  // }
  //
  // if (minScreen >= maxScreen) {
  //     alert('Max screen size must be greater than min screen size');
  //     return;
  // }

  // Calculate clamp values
  const clampResult = generateFluidClamp(
    rootFontSize,
    minSize,
    maxSize,
    minScreen,
    maxScreen,
  );

  // Display result
  const outputElement = document.getElementById("clampOutput");
  outputElement.textContent = clampResult;

  // Update live preview
  const previewElement = document.getElementById("previewText");
  previewElement.style.fontSize = clampResult;
}

function generateFluidClamp(
  rootFontSize,
  minSize,
  maxSize,
  minScreen,
  maxScreen,
) {
  // Convert pixels to rem
  const minRem = minSize / rootFontSize;
  const maxRem = maxSize / rootFontSize;

  // Calculate the slope and intercept for the linear scaling
  const slope = (maxSize - minSize) / (maxScreen - minScreen);

  // Calculate vw coefficient
  const vwCoefficient = slope * 100;

  // Calculate rem offset
  const remOffset = (minSize - slope * minScreen) / rootFontSize;

  // Format the values for clean output
  const minRemFormatted = formatDecimal(minRem);
  const maxRemFormatted = formatDecimal(maxRem);
  const vwFormatted = formatDecimal(vwCoefficient);
  const offsetFormatted = formatDecimal(Math.abs(remOffset));
  const offsetSign = remOffset >= 0 ? "+" : "-";

  // Build the clamp string
  let preferredValue;
  if (remOffset === 0) {
    preferredValue = `${vwFormatted}vw`;
  } else {
    preferredValue = `${vwFormatted}vw ${offsetSign} ${offsetFormatted}rem`;
  }

  return `clamp(${minRemFormatted}rem, ${preferredValue}, ${maxRemFormatted}rem)`;
}

function formatDecimal(value) {
  // Round to 2 decimal places and remove unnecessary trailing zeros
  const rounded = Math.round(value * 100) / 100;
  return rounded % 1 === 0
    ? rounded.toString()
    : rounded.toFixed(2).replace(/\.?0+$/, "");
}

function copyToClipboard() {
  const clampOutput = document.getElementById("clampOutput").textContent;

  if (navigator.clipboard && window.isSecureContext) {
    // Use the modern Clipboard API
    navigator.clipboard
      .writeText(clampOutput)
      .then(() => {
        showCopyFeedback();
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        fallbackCopyTextToClipboard(clampOutput);
      });
  } else {
    // Fallback for older browsers
    fallbackCopyTextToClipboard(clampOutput);
  }
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand("copy");
    if (successful) {
      showCopyFeedback();
    } else {
      console.error("Fallback: Could not copy text");
    }
  } catch (err) {
    console.error("Fallback: Unable to copy", err);
  }

  document.body.removeChild(textArea);
}

function showCopyFeedback() {
  const copyBtn = document.querySelector(".copy-btn");
  const originalText = copyBtn.textContent;

  copyBtn.textContent = "Copied!";
  copyBtn.style.background = "#28a745";

  setTimeout(() => {
    copyBtn.textContent = originalText;
    copyBtn.style.background = "";
  }, 2000);
}

// Initialize with default calculation
document.addEventListener("DOMContentLoaded", function () {
  calculateClamp();

  // Add input event listeners for real-time updates
  const inputs = document.querySelectorAll('input[type="number"]');
  inputs.forEach((input) => {
    input.addEventListener("input", calculateClamp);
  });
});

