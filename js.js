let cars = [
    { model: "Golf", make: "Volkswagen", year: 1999, color: "black" },
    { model: "Picanto", make: "Kita", year: 2000, color: "red" },
    { model: "Peugeot", make: "208", year: 2021, color: "black" },
    { model: "Fiat", make: "Punto", year: 2000, color: "black" }
];

let foundCars = []; // Массив для хранения найденных машин
let foundCarByYear = false;

for (let i = 0; i < cars.length; i++) {
    let car = cars[i];

    if (car.year >= 2020) {
        foundCarByYear = true;

        if (car.color === "black") {
            foundCars.push(car); // Добавляем подходящую машину в массив
        }
    }
}

// Проверка результатов
if (!foundCarByYear) {
    console.log("Машина нужного года не найдена!");
} else if (foundCars.length === 0) {
    console.log("Машина нужного цвета не найдена!");
} else {
    console.log("Найденные машины:");
    foundCars.forEach(car => {
        console.log(`Машина \n ${JSON.stringify(car, null, 2)}`);
    });
}