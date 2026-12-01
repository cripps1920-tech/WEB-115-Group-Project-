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
