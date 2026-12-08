// Story scenes
const scenes = {};

// Scene 1: The Curse of Sylvanreach
scenes.scene1 = new Scene(
    "scene1",
    [
        "Long ago, the Sylvanreach forest was a beautiful place and the heart of the Fae Kingdom, where the magic of the Earth flowed through every living creature, allowing them to thrive and live in harmony.",

        "Travelers crossed its ancient winding paths. Hunters returned with plentiful game. Villagers gathered berries, herbs from the bushes and fruit beneath its towering trees.",

        "For generations, the forest provided life and prosperity to all who lived nearby.",

        "But then something changed. A dark corruption spread across the land.",

        "Trees began to wither. Animals vanished. Strange screams echoed through the woods at night.",

        "The villages that depended on Sylvanreach now face starvation and ruin. Many have attempted to uncover the truth, but none have returned.",

        "From the living heart of the forest, a white soul is released, perhaps by the gods, perhaps by the Earth itself, to protect the magical creatures that inhabit the forest and stop the darkness before it consumes them all.",

        "You are that white soul, and now the fate of Sylvanreach rests in your hands.",

        "Will you help them, or would you rather wander the far corners of the world as a free soul?"
    ],
    "forest.jpg",
    [
        {
            text: "Continue the Adventure",
            nextScene: "scene2"
        },
        {
            text: "Free Your Soul from Its Destiny",
            nextScene: "slothEnding"
        }
    ]
);

// Sloth Ending
scenes.slothEnding = new Scene(
    "slothEnding",
    [
        "You have chosen to abandon your destiny.",

        "You succumb to the sin of sloth—the unwillingness to fulfill your responsibilities.",

        "Because of your sin, your white soul becomes corrupted, and your very existence fades from the Earth."
    ],
    "sloth-ending.jpg",
    []
);

// Scene 2: Choose Your Path
scenes.scene2 = new Scene(
    "scene2",
    [
        "Village Elder: The corruption grows stronger every day, and soon our village will be out of provisions.",

        "If you are truly willing to risk your life, your soul must be bound to a magical creature capable of fighting the darkness.",

        "Choose the color of your gemstone wisely, for it will shape your physical form and determine your magical abilities.",

        "Knight: Master of sword and shield. A brave warrior vowed to protect those who cannot protect themselves.",

        "Rogue: A quick and cunning adventurer who prefers stealth, speed, and clever solutions.",

        "Wizard: A scholar of ancient knowledge and magic who possesses mastery over the four natural elements.",

        "Dark Elf: A powerful creature capable of manipulating dark magic, driven by ambition and the desire to conquer the realm."
    ],
    "gemstones.jpg",
    [
        {
            text: "Grey Gem - Knight",
            characterClass: "Knight",
            nextScene: "scene3"
        },
        {
            text: "Red Gem - Rogue",
            characterClass: "Rogue",
            nextScene: "scene3"
        },
        {
            text: "Blue Gem - Wizard",
            characterClass: "Wizard",
            nextScene: "scene3"
        },
        {
            text: "Dark Elf",
            characterClass: "Dark Elf",
            nextScene: "greedEnding"
        }
    ]
);

// Greed Ending
scenes.greedEnding = new Scene(
    "greedEnding",
    [
        "You have chosen to conquer the realm for yourself.",

        "You succumb to the sin of greed—the excessive desire for power and personal gain.",

        "Because of your sin, your white soul becomes corrupted, and your physical form slowly melts before the village elder's eyes, until your very existence fades from the Earth."
    ],
    "greed-ending.jpg",
    []
);


// Scene 3: Gathering Clues
scenes.scene3 = new Scene(
    "scene3",
    [
        "When entering the village, you overhear villagers talking about the terrifying things happening in the forest.",

        "Villagers say they have seen bones walking through the forest at night.",

        "Dead animals are wandering through the woods, getting closer and closer to the village.",

        "Some villagers claim to have seen a dragon flying through the sky in the dull moonlight.",

        "Others speak of an ancient shrine hidden deep within the forest.",

        "A villager hands you the journal of an adventurer who went missing weeks ago.",

        "You read the journal and discover information about an abandoned watchtower that could hold clues about the curse.",

        "Where will you begin your investigation?"
    ],
    "village.jpg",
    [
        {
            text: "Travel to the Ancient Shrine",
            nextScene: "scene4A"
        },
        {
            text: "Travel to the Abandoned Watchtower",
            nextScene: "scene4B"
        }
    ]
);


// Scene 4A: Ancient Shrine
scenes.scene4A = new Scene(
    "scene4A",
    [
        "You arrive at the ancient shrine hidden deep within the forest.",

        "Inside, you discover holy symbols and mysterious ancient writings engraved on the stone walls.",

        "You attempt to decipher the ancient writings to uncover the truth behind the corruption."
    ],
    "ancient-shrine.jpg",
    [
        {
            text: "Roll the D20",
            action: "decodeWritings"
        }
    ]
);



// Successful decoding
scenes.decodeSuccess = new Scene(
    "decodeSuccess",
    [
        "You successfully decipher the ancient writings.",

        "The inscriptions tell the story of a necromancer who loved the dead more than the living.",

        "His ambition was to transform the world into a kingdom of the undead."
    ],
    "ancient-writings.jpg",
    [
        {
            text: "Search the Shrine",
            nextScene: "templeKey"
        }
    ]
);

// Failed decoding
scenes.decodeFailure = new Scene(
    "decodeFailure",
    [
        "You examine the ancient writings carefully.",

        "Unfortunately, you are unable to understand the mysterious symbols.",

        "Perhaps something hidden inside the shrine could help you decipher them."
    ],
    "ancient-writings.jpg",
    [
        {
            text: "Search the Shrine",
            nextScene: "templeKey"
        }
    ]
);


// Finding the Temple Key
scenes.templeKey = new Scene(
    "templeKey",
    [
        "As you continue exploring the shrine, you discover a small stone altar covered in dust.",

        "Hidden beneath the altar, you find an ancient temple key.",

        "The key appears to unlock a door leading deeper into the shrine."
    ],
    "temple-key.jpg",
    [
        {
            text: "Collect the Key and Open the Door",
            addItem: "Temple Key",
            nextScene: "innerChamber"
        }
    ]
);



// Inner Chamber
scenes.innerChamber = new Scene(
    "innerChamber",
    [
        "Using the temple key, you unlock the ancient door and enter a hidden chamber.",

        "Inside, you discover an ancient decoder that reveals the meaning of the mysterious writings.",

        "The writings reveal the ambitions of a necromancer who seeks to transform the world into a kingdom of the undead."
    ],
    "inner-chamber.jpg",
    [
        {
            text: "Collect the Decoder and Continue",
            addItem: "Decoder",
            nextScene: "holySymbol"
        }
    ]
);


// Holy Symbol
scenes.holySymbol = new Scene(
    "holySymbol",
    [
        "Deeper inside the chamber, you discover a sacred symbol resting on an ancient stone pedestal.",

        "The symbol radiates a mysterious light, untouched by the corruption spreading throughout the forest.",

        "You sense that it may prove useful in your journey against the darkness."
    ],
    "holy-symbol.jpg",
    [
        {
            text: "Collect the Holy Symbol",
            addItem: "Holy Symbol",
            nextScene: "scene4B"
        }
    ]
);


// Scene 4B: Abandoned Watchtower
scenes.scene4B = new Scene(
    "scene4B",
    [
        "While searching through the abandoned watchtower, you come across a notebook covered in necromancy symbols.",

        "You pick up the notebook, open it, and begin reading.",

        "The dragon bleeds no blood.",

        "Its eyes glow green with intense red pupils.",

        "It cannot truly die without the holy power."
    ],
    "abandoned-watchtower.jpg",
    [
        {
            text: "Collect the Dragon Notes",
            addItem: "Dragon Notes",
            action: "checkEvidence"
        }
    ]
);


// Scene 5: Learn About the Necromancer
scenes.scene5 = new Scene(
    "scene5",
    [
        "After examining the evidence from both the ancient shrine and the abandoned watchtower, the clues point to a horrifying truth.",

        "The corruption is being spread by Morvad, a powerful dark elf necromancer.",

        "Morvad has raised a powerful army of the undead, corrupted Sylvanreach, and bound an undead dragon to his will.",

        "To defeat him, ordinary weapons will not be enough.",

        "You must find and recover the ancient relic hidden within Sylvanreach Forest.",

        "What will you do?"
    ],
    "necromancer.jpg",
    [
        {
            text: "Search for the Relic",
            nextScene: "scene6"
        },
        {
            text: "Rush Ahead Unprepared",
            nextScene: "unpreparedEnding"
        }
    ]
);

// Unprepared Ending
scenes.unpreparedEnding = new Scene(
    "unpreparedEnding",
    [
        "Ignoring the warnings, you enter the corrupted forest without the sacred relic.",

        "The undead army surrounds you. Without holy power, your attacks are useless against them.",

        "Sylvanreach falls, and the forest becomes the land of the undead."
    ],
    "unprepared-ending.jpg",
    []
);

// Scene 6: Chamber of Light
scenes.scene6 = new Scene(
    "scene6",
    [
        "Deep beneath the ancient shrine sits a sealed stone door so massive that two dragons could walk through together.",

        "Engraved above the door, you discover a mysterious inscription: Only the opposite of darkness may enter.",

        "You notice that someone has already attempted to break the door down, but without success."
    ],
    "chamber-of-light.jpg",
    [
        {
            text: "Submit Answer",
            action: "validatePassword"
        }
    ]
);

// Password configuration
scenes.scene6.requiresInput = true;
scenes.scene6.correctAnswer = "light";
scenes.scene6.maxAttempts = 3;


// Holy Relic of Dawn
scenes.holyRelic = new Scene(
    "holyRelic",
    [
        "The massive stone door slowly opens.",

        "A brilliant light fills the chamber, revealing the Holy Relic of Dawn resting on a sacred pedestal.",

        "With this relic, you now possess the holy power necessary to defeat the undead dragon."
    ],
    "holy-relic.jpg",
    [
        {
            text: "Collect the Holy Relic",
            addItem: "Holy Relic of Dawn",
            nextScene: "scene7"
        }
    ]
);


// Puzzle Failure Ending
scenes.puzzleFailureEnding = new Scene(
    "puzzleFailureEnding",
    [
        "You have failed to solve the riddle after three attempts.",

        "The sacred door remains sealed, and the Holy Relic of Dawn is beyond your reach.",

        "Without the relic, you cannot stop Morvad. Sylvanreach falls into darkness and becomes the land of the undead."
    ],
    "puzzle-failure.jpg",
    []
);


// Scene 7: Corrupted Forest
scenes.scene7 = new Scene(
    "scene7",
    [
        "Armed with the Holy Relic of Dawn, you decide it is finally time to travel to the darkest region of Sylvanreach.",

        "The forest has become twisted and unnaturally dark.",

        "Dead creatures roam freely, and the air feels unnatural.",

        "At the center of the forest stands a ruined fortress.",

        "You notice two possible ways to enter the fortress: the main entrance and a hidden passage.",

        "Which path will you choose?"
    ],
    "corrupted-forest.jpg",
    [
        {
            text: "Enter Through the Main Entrance",
            nextScene: "mainEntrance"
        },
        {
            text: "Sneak Through the Hidden Passage",
            nextScene: "hiddenPassage"
        }
    ]
);


// Main Entrance
scenes.mainEntrance = new Scene(
    "mainEntrance",
    [
        "You approach the main entrance of the ruined fortress.",

        "A group of undead soldiers emerges from the shadows and attacks you.",

        "After a difficult battle, you manage to defeat the soldiers, but you suffer several injuries.",

        "With your remaining strength, you enter the fortress."
    ],
    "main-entrance.jpg",
    [
        {
            text: "Enter the Fortress",
            damage: 30,
            nextScene: "scene8"
        }
    ]
);

// Hidden Passage
scenes.hiddenPassage = new Scene(
    "hiddenPassage",
    [
        "You discover a hidden passage leading beneath the ruined fortress.",

        "Moving carefully through the dark tunnels, you avoid the undead soldiers guarding the main entrance.",

        "You successfully enter the fortress without suffering any injuries."
    ],
    "hidden-passage.jpg",
    [
        {
            text: "Continue Through the Fortress",
            nextScene: "scene8"
        }
    ]
);


// Scene 8: Battle the Undead Dragon
scenes.scene8 = new Scene(
    "scene8",
    [
        "Inside the fortress, you discover that the only way to reach Morvad is through a door guarded by the undead dragon.",

        "The creature rises from its nest.",

        "Its bones crack as green fire erupts from its mouth.",

        "You remember the information from the Dragon Notes: the creature cannot truly die without holy power.",

        "How will you defeat the dragon?"
    ],
    "undead-dragon.jpg",
    [
        {
            text: "Use the Holy Relic",
            action: "useRelic"
        },
        {
            text: "Attack Without the Relic",
            nextScene: "dragonFailureEnding"
        }
    ]
);


// Dragon Failure Ending
scenes.dragonFailureEnding = new Scene(
    "dragonFailureEnding",
    [
        "You decide to attack the undead dragon without using the Holy Relic of Dawn.",

        "Despite your efforts, the creature regenerates every time you strike.",

        "Without holy power, the dragon cannot be permanently destroyed.",

        "You are defeated, and Sylvanreach falls into darkness."
    ],
    "dragon-failure.jpg",
    []
);


// Scene 9: Final Battle
scenes.scene9 = new Scene(
    "scene9",
    [
        "Using the Holy Relic of Dawn, you destroy the undead dragon once and for all.",

        "Beyond the guarded door, you finally encounter Morvad the Necromancer.",

        "Morvad unleashes his dark magic and attempts to corrupt the sacred relic, turning its power against you.",

        "You must resist his dark magic and defeat him before the corruption consumes Sylvanreach.",

        "The fate of the kingdom now depends on you."
    ],
    "final-battle.jpg",
    [
        {
            text: "Roll the D20",
            action: "finalBattle"
        }
    ]
);

// Knight Ending
scenes.knightEnding = new Scene(
    "knightEnding",
    [
        "You defeat Morvad in combat, bringing an end to his dark reign.",

        "The kingdom honors your bravery and names you Guardian of Sylvanreach.",

        "You are considered the most noble knight in the kingdom, and statues are erected in your honor.",

        "The forest slowly begins to heal, and peace returns to Sylvanreach.",

        "Congratulations! You have saved the kingdom."
    ],
    "knight-ending.jpg",
    []
);


// Rogue Ending
scenes.rogueEnding = new Scene(
    "rogueEnding",
    [
        "Using your cunning and strategic abilities, you manage to defeat Morvad.",

        "With the necromancer defeated, the corruption begins to disappear from Sylvanreach.",

        "The kingdom rewards you with the promised bounty.",

        "Stories of your adventure and triumph spread across the land.",

        "Congratulations! You have saved the kingdom."
    ],
    "rogue-ending.jpg",
    []
);


// Wizard Ending
scenes.wizardEnding = new Scene(
    "wizardEnding",
    [
        "Using your mastery of ancient magic, you defeat Morvad and seal his necromancy forever.",

        "The corruption vanishes, and the magic of the Earth begins to flow through Sylvanreach once again.",

        "Your knowledge and magical abilities earn you the title of the greatest mage in the kingdom.",

        "The creatures of Sylvanreach can finally live in harmony again.",

        "Congratulations! You have saved the kingdom."
    ],
    "wizard-ending.jpg",
    []
);


// Final Battle Failure Ending
scenes.finalBattleFailureEnding = new Scene(
    "finalBattleFailureEnding",
    [
        "You struggle to resist Morvad's dark magic, but his power overwhelms you.",

        "The Holy Relic of Dawn becomes corrupted, and its sacred power turns against you.",

        "Your white soul is consumed by darkness, and Morvad becomes unstoppable.",

        "Sylvanreach falls, and the forest becomes the land of the undead.",

        "Game Over."
    ],
    "final-battle-failure.jpg",
    []
);