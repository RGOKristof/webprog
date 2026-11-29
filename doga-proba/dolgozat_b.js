// 1.
function jegyar(kor) {
  if (typeof kor != "number" || kor < 0 || kor > 120) throw new Error("Érvénytelen életkor")
  if (kor <= 5) {
    return 0
  } else if (kor <= 17) {
    return 800
  } else if (kor <= 17) {
    return 800
  } else if (kor <= 64) {
    return 1500
  } else if (kor <= 120) {
    return 700
  }
}

for (const kor of [12,70,-3]) {
  try {
    jegyar(kor)
  } catch (e) {
    console.log(`Hiba: ${e}`)
  }
}

const kedvezmegyesE = jegyar(70) < 1500 ? "Kedvezményes" : "Teljes árú"

console.log(`A 70 eveseknek a jegye ${kedvezmegyesE}`)

//2.
let megfeleloek = []
for (let i = 1; i <= 60; i++) {
  if (i > 45) break
  if (i % 6 === 0) continue
  if (i % 4 === 0) megfeleloek.push(i)
}
console.log(`Szamok amik oszthatok 4-el de 6-al nem 45-ig: ${megfeleloek.join(", ")}`)

let duplazo = 1
let szamlalo = 0
while (duplazo < 1000) {
  duplazo *= 2
  szamlalo++
}
console.log(`Ennyiszer kellet megszorozni az egy-et kettovel hogy meghaladjuk vagy elerjuk az 1000-et: ${szamlalo} vegso ertek: ${duplazo}`)

//3.
const pontok = [7, 3, 9, 7, 5, 10, 3, 8, 7, 5];

let sum = 0
pontok.forEach(szam => {
  sum+=szam
});
console.log(`A szamok atlaga: ${(sum / pontok.length).toFixed(2)}`)

const hatnalNagyobb = [...pontok.filter((sz) => sz > 6)]
console.log(`Hatnal nagyobbak: ${hatnalNagyobb}`)

//3/3 !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

const egyediCsokkeno = [...new Set(pontok)].sort((a,b) => b - a)
console.log(`Csokkenoben egyediek: ${egyediCsokkeno}`)

const eltavolitott = [...pontok].splice(2,2)
console.log(eltavolitott)
console.log(pontok)

const szamitas = pontok.every((num) => num > 4) ? "Minden kör erős volt" : "Volt gyenge kör"
console.log(szamitas)

//4
const jatekosok = [
  { nev: "Péter", csapat: "Piros", pontok: [12, 8, 15] },
  { nev: "Réka", csapat: "Kék", pontok: [9, 14, 11] },
  { nev: "Samu", csapat: "Piros", pontok: [7, 10, 6] },
  { nev: "Tünde", csapat: "Kék", pontok: [16, 13, 15] },
  { nev: "Ubul", csapat: "Zöld", pontok: [5, 9, 8] },
  { nev: "Vera", csapat: "Piros", pontok: [11, 12, 14] }
];

for (const {nev , pontok} of jatekosok) {
  let sum = 0
  for (let i = 0; i < pontok.length; i++) {
    sum+=pontok[i]
  }
  console.log(`${nev}: ${sum} pont`)
}

const csapatok = new Map()
for (const {csapat, pontok} of jatekosok) {
  let sum = 0
  for (let i = 0; i < pontok.length; i++) {
    sum+=pontok[i]
  }
  csapatok.set()
}