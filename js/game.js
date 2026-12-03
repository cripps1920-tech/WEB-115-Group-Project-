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
        displayChoices();
    }
}


// Display the available choices
function displayChoices() {

    const scene = scenes[player.currentScene];

    const buttons = [choice1Button, choice2Button, choice3Button];

    // Hide all choice buttons
    for (const button of buttons) {
        button.hidden = true;
    }

    // Remove previously created extra buttons
    const extraButtons = choicesContainer.querySelectorAll(".extra-choice");

    for (const button of extraButtons) {
        button.remove();
    }

    // Show Next if there are more paragraphs
    if (currentParagraphIndex + 3 < scene.paragraphs.length) {
        nextButton.hidden = false;
        return;
    }

    nextButton.hidden = true;
    // Show the restart button when the game ends
    if (gameOver) {

        choice1Button.textContent = "Restart Game";
        choice1Button.hidden = false;

        return;
    }

    // Show password input when required
    if (scene.requiresInput) {
        passwordContainer.hidden = false;
        return;
    }

    // Display the available choices
    for (let i = 0; i < scene.choices.length; i++) {

        let button = buttons[i];

        if (!button) {
            button = document.createElement("button");
            button.className = "extra-choice";
            choicesContainer.appendChild(button);
        }

        button.textContent = scene.choices[i].text;
        button.dataset.choiceIndex = i;
        button.hidden = false;
    }
}

// Load a new scene
function loadScene(sceneId) {

    const scene = scenes[sceneId];

    player.currentScene = sceneId;

    currentParagraphIndex = 0;

    // Check if the game has ended
    gameOver = scene.choices.length === 0;

    // Set health to zero for failure endings
    if (gameOver &&
        !["knightEnding", "rogueEnding", "wizardEnding"].includes(sceneId)) {

        player.health = 0;
    }

    updatePlayerInfo();

    passwordContainer.hidden = true;
    passwordInput.value = "";
    feedbackMessage.textContent = "";

    updateImage(scene.image);
    displayParagraphs();
    displayChoices();
}

updatePlayerInfo();

    currentParagraphIndex = 0;

    const scene = scenes[sceneId];

    passwordContainer.hidden = true;
    passwordInput.value = "";
    feedbackMessage.textContent = "";

    updateImage(scene.image);

    displayParagraphs();

    displayChoices();
}


// Update the player's inventory
function updateInventory() {

    inventoryList.innerHTML = "";

    for (const item of player.inventory) {

        const li = document.createElement("li");

        li.textContent = item.name;

        inventoryList.appendChild(li);
    }
}

// Update the player's information
function updatePlayerInfo() {

    healthDisplay.textContent = player.health;

    characterDisplay.textContent = player.characterClass || "None";

}


// Handle the player's choices
function handleChoice(choiceIndex) {

    const scene = scenes[player.currentScene];
    const choice = scene.choices[choiceIndex];

    if (!choice || gameOver) {
        return;
    }

    // Select character
    if (choice.characterClass) {
    player.characterClass = choice.characterClass;
    document.cookie = "character=" + player.characterClass;
}

    // Collect an item
    if (choice.addItem) {
        if (!player.hasItem(choice.addItem)) {
            player.addItem(items[choice.addItem]);
            updateInventory();
        }
    }

    // Apply damage
    if (choice.damage) {
        player.takeDamage(choice.damage);
    }

    updatePlayerInfo();

    // Perform a special action
    if (choice.action) {
        handleAction(choice.action);
    }

    // Move to the next scene
    else if (choice.nextScene) {
        loadScene(choice.nextScene);
    }
}

// Handle special game actions
function handleAction(action) {

    switch (action) {

        case "decodeWritings":
            decodeWritings();
            break;

        case "checkEvidence":
            checkEvidence();
            break;

        case "validatePassword":
            validatePassword();
            break;

        case "useRelic":
            useRelic();
            break;

        case "finalBattle":
            finalBattle();
            break;
    }
}

// Roll a 20-sided dice
function rollD20() {

    lastDiceRoll = Math.floor(Math.random() * 20) + 1;

    return lastDiceRoll;
}

// Decode the ancient writings
function decodeWritings() {

    const roll = rollD20();

    if (roll > 10) {

        writingsDecoded = true;

        loadScene("decodeSuccess");

    } else {

        writingsDecoded = false;

        loadScene("decodeFailure");
    }

    feedbackMessage.textContent = "You rolled a " + roll + "!";
}


// Check collected evidence
function checkEvidence() {

    if (player.hasItem("Holy Symbol") &&
        player.hasItem("Dragon Notes")) {

        loadScene("scene5");

    } else if (!player.hasItem("Holy Symbol")) {

        loadScene("scene4A");

    } else {

        loadScene("scene4B");
    }
}


// Validate the player's password
function validatePassword() {

    const scene = scenes[player.currentScene];
    const answer = passwordInput.value.trim();

    // Validate the input using RegEx
    if (!/^[a-zA-Z]+$/.test(answer)) {
        feedbackMessage.textContent = "Please enter letters only.";
        return;
    }

    // Check the answer
    if (answer.toLowerCase() === scene.correctAnswer) {

        loadScene("holyRelic");

    } else {

        player.failedAttempts++;

        if (player.failedAttempts >= scene.maxAttempts) {

            loadScene("puzzleFailureEnding");

        } else {

            feedbackMessage.textContent = "Incorrect password. Attempts remaining: " +
                (scene.maxAttempts - player.failedAttempts);

            passwordInput.value = "";
        }
    }
}


// Use the Holy Relic against the dragon
function useRelic() {

    if (player.hasItem("Holy Relic of Dawn")) {

        loadScene("scene9");

    } else {

        loadScene("dragonFailureEnding");
    }
}


// Determine the outcome of the final battle
function finalBattle() {

    const roll = rollD20();

    if (roll > 10) {

        switch (player.characterClass) {

            case "Knight":
                loadScene("knightEnding");
                break;

            case "Rogue":
                loadScene("rogueEnding");
                break;

            case "Wizard":
                loadScene("wizardEnding");
                break;
        }

    } else {

        loadScene("finalBattleFailureEnding");
    }

    feedbackMessage.textContent = "You rolled a " + roll + "!";
}

// Restart the game
function restartGame() {

    player = new Player();

    currentParagraphIndex = 0;
    gameOver = false;
    writingsDecoded = false;
    lastDiceRoll = 0;

    updateInventory();
    updatePlayerInfo();

    loadScene("scene1");
}


// Save the game
function saveGame() {

    const gameState = {
        player: player,
        currentParagraphIndex: currentParagraphIndex,
        writingsDecoded: writingsDecoded,
        lastDiceRoll: lastDiceRoll
    };

    localStorage.setItem("sylvanreachSave", JSON.stringify(gameState));

    feedbackMessage.textContent = "Game saved successfully.";
}

// Load the saved game
function loadGame() {

    try {

        const savedGame = localStorage.getItem("sylvanreachSave");

        if (!savedGame) {
            feedbackMessage.textContent = "No saved game found.";
            return;
        }

        const gameState = JSON.parse(savedGame);

        player = new Player();

        Object.assign(player, gameState.player);

        writingsDecoded = gameState.writingsDecoded;
        lastDiceRoll = gameState.lastDiceRoll;

        loadScene(player.currentScene);

        currentParagraphIndex = gameState.currentParagraphIndex;

        updateInventory();
        updatePlayerInfo();
        displayParagraphs();
        displayChoices();

        feedbackMessage.textContent = "Game loaded successfully.";

    } catch (error) {

        feedbackMessage.textContent = "Error loading the game.";
    }
}