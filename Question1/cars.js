//Student Number: 221090967

//predefined array - therefore, "makes = [...]" 
const makes = ["VW","BMW","Benz", "Audi","Ford","Toyota"];

//console.log(makes);

let carName = document.getElementById("car-name");
let carType = document.getElementById("car-type");
let carImage = document.getElementById("car-img");

let allMakes = document.getElementById("make-list");
let correctGuesses = document.getElementById("correct");
let totalGuesses = document.getElementById("total");

let guessBtn = document.getElementById("guess-btn");


function populatingMakes() {

    for (let x = 0; x < makes.length; x++) {

        let options = document.createElement("option");
        options.value = makes[x];
        options.textContent = makes[x];
        allMakes.appendChild(options);
    }
}
// console.log(populatingMakes());

const carDetails = [

    {name: "Touareg", type: "SUV", image: "touareg.jpg", make: "VW"},
    {name: "320d", type: "Sedan", image: "320d.jpg", make: "BMW"},
    {name: "GTR", type: "Sportback", image: "gtr.jpg", make: "Benz"},
    {name: "RS3", type: "Sportback", image: "rs3.jpg", make: "Audi"},
    {name: "Focus", type: "Hatchback", image: "fordFocus.jpg", make: "Ford"},
    {name: "GR-Sport", type: "Bakkie", image: "grsport.jpg", make: "Toyota"},
];

let currentSelection;
let correct = 0;
let total = 0;

function randomCar () {
    let currentIndex = Math.floor(Math.random() * carDetails.length);
    currentSelection = carDetails[currentIndex];

    carName.textContent = currentSelection.name;
    carType.textContent = currentSelection.type;
    carImage.src = currentSelection.image;

    carImage.classList.remove("hidden");
    guessBtn.classList.remove("disabled")

}

guessBtn.addEventListener("click", function() {
    guessBtn.classList.add("disabled");

    let choice = allMakes.value;

    if (choice === currentSelection.make) {
        correct++;

        correctGuesses.textContent = correct;
    }
    total++;
    totalGuesses.textContent = total;
    randomCar();
})

window.onload = function () {
    populatingMakes();
    randomCar();
}