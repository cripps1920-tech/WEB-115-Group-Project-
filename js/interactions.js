console.log("Interactions loaded");
// Next button event
nextButton.addEventListener("click", nextParagraphs);


// Choice buttons events
choicesContainer.addEventListener("click", function(event) {

    if (event.target.tagName !== "BUTTON") {
        return;
    }

    if (gameOver) {
        restartGame();
    } else {
        const choiceIndex = Number(event.target.dataset.choiceIndex);
        handleChoice(choiceIndex);
    }
});


// Password button event
submitPassword.addEventListener("click", validatePassword);


// Save and load buttons
document.getElementById("saveButton").addEventListener("click", saveGame);

document.getElementById("loadButton").addEventListener("click", loadGame);


// Show tooltip when the mouse enters the image
storyImage.addEventListener("mouseover", function() {

    imageTooltip.textContent = "Explore carefully. Every choice matters.";

    imageTooltip.hidden = false;
});


// Hide tooltip when the mouse leaves the image
storyImage.addEventListener("mouseout", function() {

    imageTooltip.hidden = true;
});


// Keyboard navigation
document.addEventListener("keydown", function(event) {

    if (event.target === passwordInput) {
        return;
    }

    if (event.key === "ArrowRight" && !nextButton.hidden) {
        nextParagraphs();
    }
});

// Start the game
loadScene("scene1");

console.log("Starting game");

loadScene("scene1");