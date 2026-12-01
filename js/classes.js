// Player class
class Player {
    constructor() {
        this.characterClass = null;
        this.health = 100;
        this.inventory = [];
        this.currentScene = "scene1";
        this.failedAttempts = 0;
    }

    // Add an item to the player's inventory
    addItem(item) {
        this.inventory.push(item);
    }

    // Check if the player has a specific item
    hasItem(itemName) {
        return this.inventory.some(item => item.name === itemName);
    }

    // Reduce the player's health
    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
    }

    // Check if the player is still alive
    isAlive() {
        return this.health > 0;
    }
}



// Item class
class Item {
    constructor(name, description) {
        this.name = name;
        this.description = description;
    }
}



// Scene class
class Scene {
    constructor(id, paragraphs, image, choices) {
        this.id = id;
        this.paragraphs = paragraphs;
        this.image = image;
        this.choices = choices;
    }
}