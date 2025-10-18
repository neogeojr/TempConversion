const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

function convert() {
  const inputValue = Number(textBox.value);
  let convertedTemp, unit;

  if (toFahrenheit.checked) {
    convertedTemp = inputValue * (9 / 5) + 32;
    unit = "°F";
  } else if (toCelsius.checked) {
    convertedTemp = (inputValue - 32) * (5 / 9);
    unit = "°C";
  } else {
    result.textContent = "Select a Unit";
    return;
  }
  result.textContent = `${convertedTemp.toFixed(1)}${unit}`;
}

// alt + 0176 to get the degree symbol
