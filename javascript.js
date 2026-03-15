// Unit display symbols
const symbols = {
    celsius:    "°C",
    fahrenheit: "°F",
    kelvin:     "K"
};

// Conversion formulas shown to the user
const formulas = {
    celsius_fahrenheit: "(°C × 9/5) + 32 = °F",
    celsius_kelvin:     "°C + 273.15 = K",
    fahrenheit_celsius: "(°F − 32) × 5/9 = °C",
    fahrenheit_kelvin:  "(°F − 32) × 5/9 + 273.15 = K",
    kelvin_celsius:     "K − 273.15 = °C",
    kelvin_fahrenheit:  "(K − 273.15) × 9/5 + 32 = °F"
};

// Step 1 — convert input unit → Celsius
function toCelsius(value, unit) {
    if (unit === "fahrenheit") return (value - 32) * 5 / 9;
    if (unit === "kelvin")     return value - 273.15;
    return value; // already Celsius
}

// Step 2 — convert Celsius → target unit
function fromCelsius(celsius, unit) {
    if (unit === "fahrenheit") return (celsius * 9 / 5) + 32;
    if (unit === "kelvin")     return celsius + 273.15;
    return celsius; // already Celsius
}

function convertTemperature() {
    const input    = parseFloat(document.getElementById("temperature").value);
    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit   = document.getElementById("toUnit").value;
    const resultEl = document.getElementById("result");
    const formulaEl = document.getElementById("formula");

    // Validate: must be a number
    if (isNaN(input)) {
        resultEl.className = "error";
        resultEl.innerText = "⚠️ Please enter a valid number.";
        formulaEl.innerText = "";
        return;
    }

    // Validate: below absolute zero is impossible
    const celsius = toCelsius(input, fromUnit);
    if (celsius < -273.15) {
        resultEl.className = "error";
        resultEl.innerText = "⚠️ Temperature below absolute zero (−273.15 °C) is impossible.";
        formulaEl.innerText = "";
        return;
    }

    // Same unit — no conversion needed
    if (fromUnit === toUnit) {
        resultEl.className = "success";
        resultEl.innerText = `${input} ${symbols[fromUnit]}  =  ${input} ${symbols[toUnit]}`;
        formulaEl.innerText = "Same unit — no conversion needed.";
        return;
    }

    const output = fromCelsius(celsius, toUnit);

    resultEl.className = "success";
    resultEl.innerText = `${input} ${symbols[fromUnit]}  =  ${output.toFixed(2)} ${symbols[toUnit]}`;

    // Show the formula used
    const key = `${fromUnit}_${toUnit}`;
    formulaEl.innerText = formulas[key] ? `Formula: ${formulas[key]}` : "";
}

// Swap the From and To dropdowns
function swapUnits() {
    const fromEl  = document.getElementById("fromUnit");
    const toEl    = document.getElementById("toUnit");
    const temp    = fromEl.value;
    fromEl.value  = toEl.value;
    toEl.value    = temp;
}

// Press Enter to convert
document.getElementById("temperature").addEventListener("keydown", function (e) {
    if (e.key === "Enter") convertTemperature();
});
