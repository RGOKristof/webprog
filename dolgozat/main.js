function isNumber(value) {
    if (typeof value === "number" && !Number.isNaN(value)) return null
    return "Nem szám!"
}   


function getRectangleArea(width, height) {
    if (isNumber(width)) throw new Error("A méreteknek számnak kell lenniük!");
    if (isNumber(height)) throw new Error("A méreteknek számnak kell lenniük!");
    
    if (width <= 0) throw new Error("A méreteknek pozitívnak kell lenniük!");
    if (height <= 0) throw new Error("A méreteknek pozitívnak kell lenniük!");
    
    return width * height
}

function describeRectangle(width, height) {
    try {
        throw new Error(`A téglalap területe: ${getRectangleArea(width,height)}`)
    } catch (e) {
        throw new Error(`Hiba: ${e}`)
    }
}

function parseAge(text) {
    if (typeof text !== "string") throw new Error("Az életkor csak szöveg lehet!")
    const int = Number(text.trim())
    if(!Number.isInteger(int)) throw new Error("Az életkor nem egész szám!")
    if (int > 130) throw new Error("Az életkor nem lehet 130-nál nagyobb!")
    return int
}

function canVote(text) {
    try {
        if (parseAge(text) >= 18) return "Szavazhat."
        return "Még nem szavazhat."
    } catch (e) {
        throw new Error(`Hiba: ${e}`)
    }
}

function getMax(numbers) {
    if (!Array.isArray(numbers)) throw new Error("A bemenet nem tömb!")
    if (numbers.length == 0) throw new Error("A tömb üres!")
    let biggest = 0;
    numbers.forEach(element => {
        if (isNumber(element)) throw new Error("A tömb csak számokat tartalmazhat!")
        biggest = element > biggest ? element : biggest;
    });
    return biggest
}

function maxOrDefault(numbers, defaultValue) {
    try {
        return getMax(numbers)
    } catch (e) {
       return defaultValue 
    }
}
maxOrDefault([4, 1, 7], 0)