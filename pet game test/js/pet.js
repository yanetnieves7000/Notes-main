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

    increaseHunger(5);
    // Increase hunger by 5

    increaseHappiness(10);
    // Increase happiness by 10
changeface("(✧ω✧)");
    // Change the pet's face to:
    // (✧ω✧) or any other appropriate emoji face

    fedmessage("Thank You for playing with me! I'm having so much fun!");
    // Display a pet message
updatedisplay();
    // Update the game display

}

// GIVE YOUR PET LOVE
function lovePet() {
increasehappiness(10);
    // Increase happiness by 10

    changeface("(♥ω♥)");
    // Change the pet's face to:
    // (♥ω♥) or any other appropriate emoji face

fedmessage("Aww! I love you too!");
    // Display a pet message
updatedisplay();
    // Update the game display

}

// PET NAP TIME
function napPet() {
    increaseHunger(5);
    // Increase hunger by 5
    increaseHappiness(10);
    // Increase happiness by 10
    changeface("(-3-)zzZ");
    // Change the pet's face to:
    // (-3-)zzZ or any other appropriate emoji face
    fedmessage("Zzz... I'm taking a nap...");
    // Display a nap message
    updatedisplay();
    // Update the game display
}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);
document.getElementById("napBtn").addEventListener("click", napPet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {
DecreaseHunger(1);
    // Decreases hunger every second
decreaseHappiness(1);
    // Decrease happiness based on hunger
updatedisplay();
    // Update the display

}, 1000);

// START THE GAME
updatePet()