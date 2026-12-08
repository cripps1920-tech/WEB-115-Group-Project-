# Team Members and Roles

-**[Samantha Cripps]:** Responsible for the webpage structure, story content layout, buttons, and interactive elements. HTML. 
-**Adriana Carballeda:**Responsible for game logic, scene navigation, branching paths, inventory management, and user interactions. JavaScript
-**[Ayden Marks]:** Responsible for visual design, styling, layout, and the overall appearance of the game.CSS

# WEB-115-Group-Project-
Interactive browser-based adventure game created for WEB-115 using HTML, CSS, and JavaScript. Features branching story paths, multiple endings, dynamic images, user choices, and collaborative development through GitHub branches.

# Application Overview 
The Curse of Sylvanreach is an interactive fantasy adventure where the player investigates a spreading corruption within the ancient forest of Sylvanreach. Players choose between the classes Knight, Rogue, or Wizard and gather clues from multiple locations to uncover the truth behind a powerful necromancer controlling an undead dragon and army. Player Choices determine how the story unfolds and which ending is achieved. 

## How to Play

- Click Next to continue reading the story.
- Select a character and make decisions to progress.
- Collect items and review your inventory.
- Roll the D20 when prompted.
- Solve the password puzzle to obtain the Holy Relic.
- Monitor your character's health.
- Press the right arrow key to advance the story.
- Hover over the image to display a hint.
- Use Save Game and Load Game to manage your progress.
- Click Restart Game to start a new adventure.

# Flow Chart 

<<<<<<< HEAD
=======

>>>>>>> 98dae8309aaa2beb47a9b136655b970383f6ca1f
## Story Flowchart

```mermaid
flowchart TD
    A[Scene 1: The Curse of Sylvanreach] --> B{Accept Destiny?}
    B -->|No| C[Sloth Ending]
    B -->|Yes| D[Choose Character]

    D -->|Knight| E[Gather Clues]
    D -->|Rogue| E
    D -->|Wizard| E
    D -->|Dark Elf| F[Greed Ending]

    E --> G[Ancient Shrine]
    E --> H[Abandoned Watchtower]

    G --> I{Roll D20}
    I -->|11-20| J[Decode Success]
    I -->|1-10| K[Decode Failure]

    J --> L[Collect Temple Key]
    K --> L

    L --> M[Inner Chamber]
    M --> N[Collect Decoder]
    N --> O[Collect Holy Symbol]

    H --> P[Collect Dragon Notes]

    O --> Q{All Evidence Collected?}
    P --> Q

    Q -->|Missing Holy Symbol| G
    Q -->|Missing Dragon Notes| H
    Q -->|Yes| R[Learn About Necromancer]

    R -->|Rush Ahead| S[Unprepared Ending]
    R -->|Search for Relic| T[Chamber of Light]

    T --> U{Password Validation}
    U -->|Invalid Format| T
    U -->|Incorrect| V{Three Failed Attempts?}
    V -->|No| T
    V -->|Yes| W[Puzzle Failure Ending]

    U -->|Correct| X[Collect Holy Relic]
    X --> Y[Corrupted Forest]

    Y --> Z[Main Entrance]
    Y --> AA[Hidden Passage]

    Z --> AB[Lose 30 Health Points]
    AB --> AC[Battle Undead Dragon]
    AA --> AC

    AC -->|Attack Without Relic| AD[Dragon Failure Ending]
    AC -->|Use Holy Relic| AJ{Has Holy Relic?}
    AJ -->|No| AD
    AJ -->|Yes| AE[Final Battle]

    AE --> AF{Roll D20}
    AF -->|1-10| AG[Final Battle Failure Ending]
    AF -->|11-20| AH{Character Class}

    AH -->|Knight| AK[Knight Ending]
    AH -->|Rogue| AL[Rogue Ending]
    AH -->|Wizard| AM[Wizard Ending]

    classDef failure fill:#792e2e,color:#fff,stroke:#a54c4c
    classDef victory fill:#235d40,color:#fff,stroke:#39845A

    class C,F,S,W,AD,AG failure
    class AK,AL,AM victory
```

<<<<<<< HEAD
=======

![Sylvanreach Holy Relic Adventure Flow](Sylvanreach%20Holy%20Relic%20Adventure%20Flow-2026-12-02-204401.png)
>>>>>>> 98dae8309aaa2beb47a9b136655b970383f6ca1f

# Project Checklist 
## Story Development 
- [x] Story Theme Selected
- [x] Main Storyline created
- [x] Character classes created
- [x] Multiple endings planned
- [x] Story Flow chart completed

## Repository Setup
- [x] Shared GitHub repository created
- [x] Team members invited
- [x] GitHub pages configured

## HTML
- [x] Create index.html
- [x] Add title and story paragraphs
- [x] Add image element
- [x] Add story buttons

## CSS 
- [x] Create Stylesheet
- [x] Style Buttons
- [x] Style story container
- [x] Style Image display

## JavaScript 
- [x] Scene navigation
- [x] Class selection system
- [x] Inventory/Relic tracking
- [x] Story Branching
- [x] Ending Logic

## Project Requirements 
- [x] Event Listeners
- [x] Functions
- [x] Conditional logic
- [x] Loops
- [x] Dynamic DOM creation
- [x] Three JavaScript classes
- [x] JSON save/load system
- [x] Cookies
- [x] Error handling
- [x] Keyboard input
- [x] Image hover effect
- [x] Text input puzzle
- [x] Regex validation

## Testing
- [x] Test all story paths
- [x] Test puzzle functionality
- [x] Test Endings
- [x] Fix bugs

## Submission
- [x] Final GitHub Repository link
- [x] GitHub pages link
<<<<<<< HEAD
- [x] Final review with group 
   
    
=======
- [x] Final review with group


## Team Responsibilities 
## Samantha Cripps
- Developed the project story and narrative structure
- Created the flow chart outlining all story paths and player choices
- Created and maintained GitHub Repository
- Coordinated team communication and project discussion
- Organized and participated in team meetings
- Assisted with project planning, testing and documentation
- Created and updated HTML stucture 

## Adriana De La Caridad Carballeda Garcia
- Created JavaScript Structure
- Coordinated team communication and project discussion
- Organized and participated in team meetings
- Assisted with project planning, testing and documentation
- Updated JavaScript, CSS and HTML
## Ayden Loren Marks
- Created CSS structure
>>>>>>> 98dae8309aaa2beb47a9b136655b970383f6ca1f
