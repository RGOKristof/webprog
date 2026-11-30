const isValidNumber = (value) =>
  typeof value === "number" && !Number.isNaN(value);
const isFunction = (value) => typeof value === "function";
const validateArray = (value) => {
  if (!Array.isArray(value)) return "A bemenet nem tömb!";
  if (value.length === 0) return "A tömb üres!";
  return null;
};
const validateNumberArray = (value) => {
  const error = validateArray(value);
  if (error) return error;
  if (!value.every(isValidNumber)) return "A tömb csak számokat tartalmazhat!";
  return null;
};

function checkResult(actual, expected) {
  if (actual === expected) return "Sikeres teszt";
  return ` Sikertelen teszt - várt: ${expected}, kapott: ${actual}`;
}
function greetUser(name) {
  if (typeof name !== "string" || name.trim() === "") return " Hibás név!";
  return `Szia, ${name}!`;
}
function sumNumbers(numbers) {
  const error = validateNumberArray(numbers);
  if (error) return error;
  const sum = numbers.reduce((total, n) => total + n, 0);
  return `Az összeg: ${sum}`;
}
function getEvenNumbers(numbers) {
  const error = validateNumberArray(numbers);
  if (error) return error;
  const even = numbers.filter((n) => n % 2 === 0);
  if (even.length === 0) return "Nincs páros szám.";
  return `Páros számok: ${even.join(", ")}`;
}
function doubleValues(numbers) {
  const error = validateNumberArray(numbers);
  if (error) return error;
  return `Duplázott értékek: ${numbers.map((n) => n * 2).join(", ")}`;
}

function hasNegative(numbers) {
  const error = validateNumberArray(numbers);
  if (error) return error;
  return numbers.some((n) => n < 0)
    ? "Van negatív szám."
    : "Nincs negatív szám.";
}
function allPassed(scores, limit) {
  const error = validateNumberArray(scores);
  if (error) return error;
  if (!isValidNumber(limit)) return " A határérték nem szám!";
  return scores.every((score) => score >= limit)
    ? "Mindenki teljesítette."
    : "Nem mindenki teljesítette.";
  //   let db = 0;
  //   for (let index = 0; index < scores.length; index++) {
  //     if (scores[index] >= limit) {
  //       db++;
  //     }
  //   }
  //   return db === scores.length
  //     ? "Mindenki teljesítette."
  //     : "Nem mindenki teljesítette.";
}
