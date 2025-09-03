function GeneratedRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function ConvertCelsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

module.exports = { GeneratedRandomNumber, ConvertCelsiusToFahrenheit };