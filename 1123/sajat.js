// ---------- segédek ----------
const isNum = (v) => typeof v === "number" && !Number.isNaN(v);
const isFn = (v) => typeof v === "function";
const join = (arr) => arr.join(", ");
const NOT_FN = "A megadott paraméter nem függvény!";
const NOT_NUM_LIMIT = "A határérték nem szám!";

const checkArray = (v) => {
  if (!Array.isArray(v)) return "A bemenet nem tömb!";
  if (v.length === 0) return "A tömb üres!";
  return null;
};
const checkNumArray = (v) =>
  checkArray(v) ??
  (v.every(isNum) ? null : "A tömb csak számokat tartalmazhat!");
const adults = (people) => people.filter((p) => p.age >= 18);

// ---------- feladatok ----------
function checkResult(actual, expected) {
  return actual === expected
    ? "Sikeres teszt"
    : `Sikertelen teszt – várt: ${expected}, kapott: ${actual}`;
}

function greetUser(name) {
  if (typeof name !== "string" || name.trim() === "") return "Hibás név!";
  return `Szia, ${name.trim()}!`;
}

function sumNumbers(numbers) {
  return (
    checkNumArray(numbers) ??
    `Az összeg: ${numbers.reduce((sum, n) => sum + n, 0)}`
  );
}

function getEvenNumbers(numbers) {
  const error = checkNumArray(numbers);
  if (error) return error;
  const even = numbers.filter((n) => n % 2 === 0);
  return even.length ? `Páros számok: ${join(even)}` : "Nincs páros szám.";
}

function doubleValues(numbers) {
  return (
    checkNumArray(numbers) ??
    `Duplázott értékek: ${join(numbers.map((n) => n * 2))}`
  );
}

function hasNegative(numbers) {
  return (
    checkNumArray(numbers) ??
    (numbers.some((n) => n < 0) ? "Van negatív szám." : "Nincs negatív szám.")
  );
}

function allPassed(scores, limit) {
  const error = checkNumArray(scores);
  if (error) return error;
  if (!isNum(limit)) return NOT_NUM_LIMIT;
  return scores.every((s) => s >= limit)
    ? "Mindenki teljesítette."
    : "Nem mindenki teljesítette.";
}

function findFirstGreater(numbers, limit) {
  const error = checkNumArray(numbers);
  if (error) return error;
  if (!isNum(limit)) return NOT_NUM_LIMIT;
  const found = numbers.find((n) => n > limit);
  return found === undefined
    ? "Nincs a határértéknél nagyobb szám."
    : `Első találat: ${found}`;
}

function findLongestWord(words) {
  const error = checkArray(words);
  if (error) return error;
  if (!words.every((w) => typeof w === "string"))
    return "A tömb csak szövegeket tartalmazhat!";
  const longest = words.reduce((a, w) => (w.length > a.length ? w : a));
  return `A leghosszabb szó: ${longest} (${longest.length} karakter)`;
}

function calculateAverageGrade(grades) {
  const error = checkArray(grades);
  if (error) return error;
  if (!grades.every((g) => Number.isInteger(g) && g >= 1 && g <= 5))
    return "Érvénytelen jegy a tömbben!";
  const avg = grades.reduce((sum, g) => sum + g, 0) / grades.length;
  return `Az átlag: ${avg.toFixed(2)}`;
}

function countAdults(people) {
  return checkArray(people) ?? `Felnőttek száma: ${adults(people).length}`;
}

function getAdultNames(people) {
  const error = checkArray(people);
  if (error) return error;
  const names = adults(people)
    .map((p) => p.name)
    .sort((a, b) => a.localeCompare(b, "hu"));
  return names.length
    ? `Felnőttek: ${join(names)}`
    : "Nincs felnőtt a listában.";
}

function sortProductsByPrice(products, direction) {
  const error = checkArray(products);
  if (error) return error;
  if (direction !== "asc" && direction !== "desc")
    return "Érvénytelen rendezési irány!";
  const sign = direction === "asc" ? 1 : -1;
  const sorted = [...products].sort((a, b) => sign * (a.price - b.price));
  return `Rendezett termékek: ${join(
    sorted.map((p) => `${p.name} (${p.price} Ft)`)
  )}`;
}

function getTotalPrice(cart) {
  return (
    checkArray(cart) ??
    `Végösszeg: ${cart.reduce((sum, i) => sum + i.price * i.quantity, 0)} Ft`
  );
}

function groupByCategory(products) {
  const error = checkArray(products);
  if (error) return error;
  const groups = new Map();
  products.forEach(({ name, category }) =>
    groups.set(category, [...(groups.get(category) ?? []), name])
  );
  return [...groups]
    .map(([category, names]) => `${category}: ${join(names)}`)
    .join(" | ");
}

function applyOperation(a, b, operation) {
  if (!isNum(a) || !isNum(b)) return "Mindkét értéknek számnak kell lennie!";
  if (!isFn(operation)) return NOT_FN;
  return `Az eredmény: ${operation(a, b)}`;
}

function transformAll(items, transformer) {
  const error = checkArray(items);
  if (error) return error;
  if (!isFn(transformer)) return NOT_FN;
  // (item) => ...: így a transformer nem kapja meg az index/tömb paramétereket
  return `Átalakított elemek: ${join(items.map((item) => transformer(item)))}`;
}

function filterBy(items, condition) {
  const error = checkArray(items);
  if (error) return error;
  if (!isFn(condition)) return NOT_FN;
  const found = items.filter((item) => condition(item));
  return found.length ? `Találatok: ${join(found)}` : "Nincs találat.";
}

function repeatAction(times, action) {
  if (!Number.isInteger(times) || times < 1)
    return "Az ismétlések száma pozitív egész szám kell legyen!";
  if (!isFn(action)) return NOT_FN;
  return `Eredmények: ${join(
    Array.from({ length: times }, (_, i) => action(i + 1))
  )}`;
}

function composeFunctions(first, second) {
  if (!isFn(first) || !isFn(second))
    return "Mindkét paraméternek függvénynek kell lennie!";
  return (x) => second(first(x));
}

// ---------- bónusz: saját tesztek (checkResult-tal) ----------
let total = 0;
let fails = 0;
const test = (actual, expected) => {
  total++;
  const result = checkResult(actual, expected);
  if (result !== "Sikeres teszt") {
    fails++;
    console.log(result);
  }
};

const NOT_ARR = "A bemenet nem tömb!";
const EMPTY = "A tömb üres!";
const ONLY_NUM = "A tömb csak számokat tartalmazhat!";

// 1.
test(checkResult(true, true), "Sikeres teszt");
test(checkResult(null, undefined), "Sikertelen teszt – várt: undefined, kapott: null");
// 2.
test(greetUser("  Éva"), "Szia, Éva!");
test(greetUser(null), "Hibás név!");
test(greetUser(""), "Hibás név!");
// 3.
test(sumNumbers([0.5, 0.5]), "Az összeg: 1");
test(sumNumbers([NaN]), ONLY_NUM);
test(sumNumbers({}), NOT_ARR);
// 4.
test(getEvenNumbers([]), EMPTY);
test(getEvenNumbers([7]), "Nincs páros szám.");
test(getEvenNumbers([2]), "Páros számok: 2");
// 5.
test(doubleValues([5]), "Duplázott értékek: 10");
test(doubleValues(null), NOT_ARR);
// 6.
test(hasNegative([-0.1]), "Van negatív szám.");
test(hasNegative(["-1"]), ONLY_NUM);
// 7.
test(allPassed([], 5), EMPTY);
test(allPassed([5], NaN), "A határérték nem szám!");
test(allPassed([49.9], 50), "Nem mindenki teljesítette.");
// 8.
test(findFirstGreater([0, -1], -5), "Első találat: 0");
test(findFirstGreater([1], "1"), "A határérték nem szám!");
test(findFirstGreater([], 1), EMPTY);
// 9.
test(findLongestWord(["aa", "bb"]), "A leghosszabb szó: aa (2 karakter)");
test(findLongestWord([]), EMPTY);
test(findLongestWord(["a", null]), "A tömb csak szövegeket tartalmazhat!");
// 10.
test(calculateAverageGrade([1]), "Az átlag: 1.00");
test(calculateAverageGrade([0, 3]), "Érvénytelen jegy a tömbben!");
test(calculateAverageGrade(["5"]), "Érvénytelen jegy a tömbben!");
test(calculateAverageGrade([]), EMPTY);
// 11.
test(countAdults([]), EMPTY);
test(countAdults([{ name: "X", age: 18 }]), "Felnőttek száma: 1");
// 12.
test(
  getAdultNames([{ name: "Ödön", age: 30 }, { name: "Olga", age: 30 }]),
  "Felnőttek: Olga, Ödön"
);
test(getAdultNames([{ name: "X", age: 3 }]), "Nincs felnőtt a listában.");
test(getAdultNames("x"), NOT_ARR);
// 13.
test(sortProductsByPrice([], "asc"), EMPTY);
test(sortProductsByPrice([{ name: "A", price: 1 }], ""), "Érvénytelen rendezési irány!");
const prods = [{ name: "B", price: 2 }, { name: "A", price: 1 }];
test(sortProductsByPrice(prods, "asc"), "Rendezett termékek: A (1 Ft), B (2 Ft)");
test(prods[0].name, "B"); // az eredeti nem változott
// 14.
test(getTotalPrice([{ name: "X", price: 10, quantity: 0 }]), "Végösszeg: 0 Ft");
test(getTotalPrice([]), EMPTY);
test(getTotalPrice(5), NOT_ARR);
// 15.
test(groupByCategory([{ name: "a", category: "x" }]), "x: a");
test(groupByCategory([]), EMPTY);
test(
  groupByCategory([
    { name: "a", category: "x" },
    { name: "b", category: "y" },
    { name: "c", category: "x" },
  ]),
  "x: a, c | y: b"
);
// 16.
test(applyOperation(NaN, 1, (x, y) => x + y), "Mindkét értéknek számnak kell lennie!");
test(applyOperation(2, 3, (x, y) => x ** y), "Az eredmény: 8");
test(applyOperation(1, 2, null), "A megadott paraméter nem függvény!");
// 17.
test(transformAll([], (x) => x), EMPTY);
test(transformAll(["1", "2", "3"], parseInt), "Átalakított elemek: 1, 2, 3");
test(transformAll("abc", (x) => x), NOT_ARR);
// 18.
test(filterBy([1, 2], "x"), "A megadott paraméter nem függvény!");
test(filterBy([], (x) => x), EMPTY);
test(filterBy([0, 1, 2], (n) => n), "Találatok: 1, 2");
// 19.
test(repeatAction(-1, (n) => n), "Az ismétlések száma pozitív egész szám kell legyen!");
test(repeatAction("3", (n) => n), "Az ismétlések száma pozitív egész szám kell legyen!");
test(repeatAction(1, (n) => n), "Eredmények: 1");
test(repeatAction(0, 5), "Az ismétlések száma pozitív egész szám kell legyen!");
// 20.
test(composeFunctions(null, (x) => x), "Mindkét paraméternek függvénynek kell lennie!");
test(typeof composeFunctions((x) => x, (x) => x), "function");
test(composeFunctions((x) => x + "a", (x) => x + "b")(""), "ab");

console.log(`${total - fails}/${total} teszt sikeres`);