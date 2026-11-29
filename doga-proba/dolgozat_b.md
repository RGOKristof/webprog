# JavaScript gyakorlati dolgozat – B változat (45 perc)

## Tudnivalók

Időkeret: 45 perc. Elérhető pontszám: 50 pont.

Név: ______________________   Osztály: ________

- Minden megoldás egyetlen `dolgozat_b.js` fájlba kerüljön, a feladatokat kommenttel válaszd el (pl. `// 1. feladat`).
- Az eredményeket `console.log`-gal írd ki; a program Node.js-ben vagy a böngésző konzoljában is fusson hiba nélkül.
- Használj `let`-et és `const`-ot, `var`-t ne.
- Részpont jár a részben működő, de jó irányba haladó megoldásra is.
- Segédeszköz: az MDN dokumentáció használható; megoldás keresése az interneten és MI-eszköz nem használható.

## Feladatok

### 1. Belépőjegy – elágazások és hibakezelés (8 pont)

1. Írj egy `jegyar(kor)` függvényt, amely `if` / `else if` / `else` szerkezettel visszaadja a belépőjegy árát forintban: 0–5 év → 0, 6–17 év → 800, 18–64 év → 1500, 65–120 év → 700. (3 pont)
2. Ha a paraméter nem szám, vagy 0-nál kisebb, illetve 120-nál nagyobb, a függvény dobjon hibát `throw new Error("Érvénytelen életkor")` utasítással. (2 pont)
3. Hívd meg a függvényt a `12`, `70` és `-3` értékekkel egy `try...catch` blokkban; hiba esetén a hibaüzenetet írd ki. (2 pont)
4. A ternáris operátorral tárold el egy változóban, hogy a 70 éves látogató „Kedvezményes” vagy „Teljes árú” jegyet kap (a határ: 1500 Ft alatti ár a kedvezményes), majd írd ki. (1 pont)

### 2. Ciklusok (7 pont)

1. `for` ciklussal vizsgáld meg az 1 és 60 közötti számokat, és írd ki azokat, amelyek 4-gyel oszthatók. A 6-tal is oszthatókat a `continue` segítségével hagyd ki, a ciklust pedig a `break` segítségével állítsd le, amint a szám meghaladja a 45-öt. (3 pont)
2. Ciklussal számold ki, hányszor kell egymás után megduplázni az 1-et (1, 2, 4, 8, …), hogy az érték elérje vagy meghaladja az 1000-et. Írd ki a duplázások számát és a végső értéket. (4 pont)

### 3. Tömbök (12 pont)

Adott a következő tömb:

```js
const pontok = [7, 3, 9, 7, 5, 10, 3, 8, 7, 5];
```

1. Számold ki és írd ki a pontok átlagát két tizedesjegyre kerekítve. (2 pont)
2. A `filter` metódussal készíts új tömböt a 6-nál nagyobb pontokból. (2 pont)
3. A `map` metódussal készíts új tömböt, amelyben minden elem `"1. kör: 7 pont"` formájú szöveg (a kör sorszáma 1-től indul). (2 pont)
4. Set segítségével állítsd elő az egyedi pontértékeket csökkenő sorrendben, tömbként. (3 pont)
5. A `splice` metódussal távolítsd el a tömb harmadik és negyedik elemét, majd írd ki az eltávolított elemeket és a megmaradt tömböt. A műveletet másolaton végezd, és igazold kiírással, hogy az eredeti `pontok` tömb nem változott. (2 pont)
6. Az `every` metódussal döntsd el, hogy minden pont legalább 5-e, és írd ki: „Minden kör erős volt” vagy „Volt gyenge kör”. (1 pont)

### 4. Objektumok és Map (12 pont)

Adott a következő tömb:

```js
const jatekosok = [
  { nev: "Péter", csapat: "Piros", pontok: [12, 8, 15] },
  { nev: "Réka", csapat: "Kék", pontok: [9, 14, 11] },
  { nev: "Samu", csapat: "Piros", pontok: [7, 10, 6] },
  { nev: "Tünde", csapat: "Kék", pontok: [16, 13, 15] },
  { nev: "Ubul", csapat: "Zöld", pontok: [5, 9, 8] },
  { nev: "Vera", csapat: "Piros", pontok: [11, 12, 14] }
];
```

1. `for...of` ciklussal és destrukturálással (`const { nev, pontok } = ...`) írd ki minden játékos nevét és az összpontszámát, pl. `Péter: 35 pont`. (4 pont)
2. Készíts egy Map-et, amely csapatonként tárolja a csapat játékosainak összpontszámát (kulcs: csapat, érték: összpont), majd járd be és írd ki. (4 pont)
3. Az `Object.keys()` segítségével írd ki a második játékos tulajdonságainak neveit, majd az `Object.values()` segítségével az értékeit. (2 pont)
4. Spread operátorral készíts másolatot az első játékosról, amelyben a `csapat` értéke `"Arany"`, és egy új `bajnok: true` tulajdonság is szerepel. Az eredeti objektum nem változhat. (2 pont)

### 5. Függvények (11 pont)

1. Írj egy `atlag` nevű nyílfüggvényt rest paraméterrel, amely tetszőleges számú szám átlagát adja vissza; ha nem kap egyetlen számot sem, a visszatérési érték legyen 0. Hívd meg `atlag(4, 8, 6)` és `atlag()` formában. (3 pont)
2. Írj egy `brutto(netto, afa)` függvénydeklarációt, amelynek `afa` paramétere alapértelmezésben `27`, és a bruttó árat adja vissza (a nettó ár és az ÁFA összege). Hívd meg `brutto(1000)` és `brutto(1000, 5)` formában. (2 pont)
3. Készíts egy `penztarca` objektumot `egyenleg: 5000` tulajdonsággal, valamint `betesz(osszeg)`, `kivesz(osszeg)` és `kiir()` metódusokkal, amelyek a `this` kulcsszót használják. A `kivesz` ne engedje negatívba az egyenleget: ha nincs elég pénz, írja ki, hogy „Nincs elég fedezet”. Hívd meg: `betesz(2000)`, `kivesz(1500)`, `kivesz(10000)`, végül `kiir()`. (4 pont)
4. Kommentben válaszolj: mi a különbség a hagyományos függvény és a nyílfüggvény között a `this` kezelése szempontjából? (2 pont)
