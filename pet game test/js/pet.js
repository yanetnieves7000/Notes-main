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
    hunger = Math.max(0, Math.min(100, hunger));
    happiness = Math.max(0, Math.min(100, happiness));

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

function increaseHunger(amount) {
    hunger += amount;
}

function decreaseHunger(amount) {
    hunger -= amount;
}

function increaseHappiness(amount) {
    happiness += amount;
}

function decreaseHappiness(amount) {
    happiness -= amount;
}

function changeFace(face) {
    petFace.textContent = face;
}

function setPetMessage(message) {
    petMessage.textContent = message;
}

// FEED YOUR PET
function feedPet() {
    increaseHunger(10);
    increaseHappiness(5);
    changeFace("(=^･ω･^=)っ");
    setPetMessage("Yummy! Thank you for feeding me!");
    updatePet();
}

// PLAY WITH YOUR PET
function playPet() {
    increaseHunger(5);
    increaseHappiness(10);
    changeFace("(=^･ω･^=)");
    setPetMessage("Thank You for playing with me! I'm having so much fun!");
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {
    increaseHappiness(10);
    changeFace("(ฅ^>⩊<^ ฅ)");
    setPetMessage("Aww! I love you too!");
    updatePet();
}

// PET NAP TIME
function napPet() {
    increaseHunger(5);
    increaseHappiness(10);
    changeFace("₍^˵- ⩊ -˵^₎⟆");
    setPetMessage("Zzz... I'm taking a nap...");
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);
document.getElementById("napBtn").addEventListener("click", napPet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {
    decreaseHunger(1);
    if (hunger < 60) {
        decreaseHappiness(4);
        if (happiness < 20) {
            changeFace("(=T_T=)");
            setPetMessage("I'm feeling sad and hungry...");
        }
    }
    updatePet();
}, 1000);

// START THE GAME
updatePet()