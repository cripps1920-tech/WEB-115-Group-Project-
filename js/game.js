// HTML element references

const paragraph1 = document.getElementById("paragraph1");
const paragraph2 = document.getElementById("paragraph2");
const paragraph3 = document.getElementById("paragraph3");

const storyImage = document.getElementById("story-image");

const choice1Button = document.getElementById("choice1");
const choice2Button = document.getElementById("choice2");
const choice3Button = document.getElementById("choice3");

const nextButton = document.getElementById("nextButton");

const choicesContainer = document.getElementById("choices-container");

const inventoryList = document.getElementById("inventory-list");

const healthDisplay = document.getElementById("health-display");

const characterDisplay = document.getElementById("character-display");

const passwordInput = document.getElementById("passwordInput");

const passwordContainer = document.getElementById("puzzle-container");

const submitPassword = document.getElementById("submitPassword");

const feedbackMessage = document.getElementById("feedback-message");

const imageTooltip = document.getElementById("image-tooltip");


// Initialize the player

let player = new Player();


// Game state variables

let currentParagraphIndex = 0;
let gameOver = false;
let writingsDecoded = false;
let lastDiceRoll = 0;


// Game inventory items

const items = {
    "Temple Key": new Item(
        "Temple Key",
        "Unlocks the inner chamber of the ancient shrine."
    ),

    "Decoder": new Item(
        "Decoder",
        "Helps decipher the ancient writings."
    ),

    "Holy Symbol": new Item(
        "Holy Symbol",
        "A sacred symbol found inside the ancient shrine."
    ),

    "Dragon Notes": new Item(
        "Dragon Notes",
        "Reveals the weakness of the undead dragon."
    ),

    "Holy Relic of Dawn": new Item(
        "Holy Relic of Dawn",
        "A sacred relic capable of defeating the undead dragon."
    )
};


// Update the story image

function updateImage(filename) {
    storyImage.src = "images/" + filename;
}


// Display the story paragraphs
function displayParagraphs() {

    const scene = scenes[player.currentScene];

    paragraph1.textContent = scene.paragraphs[currentParagraphIndex] || "";

    paragraph2.textContent = scene.paragraphs[currentParagraphIndex + 1] || "";

    paragraph3.textContent = scene.paragraphs[currentParagraphIndex + 2] || "";

}


// Move to the next paragraphs
function nextParagraphs() {

    const scene = scenes[player.currentScene];

    if (currentParagraphIndex + 3 < scene.paragraphs.length) {

        currentParagraphIndex += 3;

        displayParagraphs();
    }
}