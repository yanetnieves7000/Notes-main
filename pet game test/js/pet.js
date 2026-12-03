// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");


// UPDATE THE GAME DISPLAY
function updatePet() {
    
    // Check if the hunger between 0 and 100

    // Check if the happiness between 0 and 100
    
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {

    increaseHunger(10);
    // Increase hunger by 10

    increaseHappiness(5);
    changeface("(ᵔᴥᵔ)");
    // Change the pet's face to:
    // (ᵔᴥᵔ) or any other appropriate emoji face
 fedMessage("Yummy! Thank you for feeding me!");
    // Display a feeding message
updatedisplay();
    // Update the game display
}


// PLAY WITH YOUR PET
function playPet() {

    // Increase hunger by 5

    // Increase happiness by 10

    // Change the pet's face to:
    // (✧ω✧) or any other appropriate emoji face

    // Display a pet message

    // Update the game display

}

// GIVE YOUR PET LOVE
function lovePet() {

    // Increase happiness by 10

    // Change the pet's face to:
    // (♥ω♥) or any other appropriate emoji face

    // Display a pet message

    // Update the game display

}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    // Decreases hunger every second

    // Decrease happiness based on hunger

    // Update the display

}, 1000);

// START THE GAME
updatePet()