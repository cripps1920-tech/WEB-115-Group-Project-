# WEB-115-Group-Project-
Interactive browser-based adventure game created for WEB-115 using HTML, CSS, and JavaScript. Features branching story paths, multiple endings, dynamic images, user choices, and collaborative development through GitHub branches.

# Application Overview 
The Curse of Sylvanreach is an interactive fantasy adventure where the player investigates a spreading corruption within the ancient forest of Sylvanreach. Players choose between the classes Knight, Rogue, or Wizard and gather clues from multiple locations to uncover the truth behind a powerful necromancer controlling an undead dragon and army. Player Choices determine how the story unfolds and which ending is achieved. 

# Flow Chart 
flowchart TD
A[Scene 1: Curse of Sylvanreach]
A --> B[Begin Adventure]
A --> C[Leave Village]
C --> Z[Failure Ending]
B --> D[Choose Class]
D --> E[Knight]
D --> F[Rogue]
D --> G[Wizard]
E --> H[Gather Clues]
F --> H
G --> H 
H --> I[Choose Investigation]
I --> J[Ancient Shrine First]
I --> K[Watchtower First]
J --> L[Visit Watchtower]
K --> M[Visit Ancient Shrine]
L --> N[Learn About Necromancer]
M --> N
N --> O[Search for Relic]
O --> P[Rush Ahead]
O --> Q[Search Temple]
P --> Z
Q --> R[Puzzle: Chamber of Light]
R --> S[Obtain Holy Relic]
S --> T[Enter Corrupted Forest]
T --> U[Battle Undead Dragon]
U --> V[Use Holy Relic]
U --> W[Fight without Relic]
W --> Z
V --> X[Final Battle]
X --> Y1[Knight Ending]
X --> Y2[Rogue Ending]
X --> Y3[Wizard Ending]

# Project Checklist 
## Story Development 
- [x] Story Theme Selected
- [x] Main Story line created
- [x] Character classes created
- [x] Multiple endings planed
- [x] Story Flow chart completed

## Repository Setup
- [x] Shared GitHub repository created
- [x] Team members invited
- [ ] GitHub pages configured

## HTML
- [x] Create index.html
- [x] Add title and story paragraphs
- [x] Add image element
- [x] Add story buttons

## CSS 
- [ ] Create Stylesheet
- [ ] Style Buttons
- [ ] Style story container
- [ ] Style Image display

## JavaScript 
- [ ] Scene navigation
- [ ] Class selection system
- [ ] Inventory/Relic tracking
- [ ] Story Branching
- [ ] Ending Logic

## Project Requirements 
- [ ] Event Listeners
- [ ] Functions
- [ ] Conditional logic
- [ ] Loops
- [ ] Dynamic DOM creation
- [ ] Three JavaScript classes
- [ ] JSON save/load system
- [ ] Cookies
- [ ] Error handling
- [ ] Keyboard input
- [ ] Image hover effect
- [ ] Text input puzzle
- [ ] Regex validation

## Testing
- [ ] Test all story paths
- [ ] Test puzzle functionality
- [ ] Test Endings
- [ ] Fix bugs

## Submission
- [ ] Final GitHub Repository link
- [ ] GitHub pages link
- [ ] Final review with group 

## Team Responsibilities 
## Samantha Cripps
- Developed the project story and narrative structure
- Created the flow chart outlining all story paths and player choices
- Created and maintained GitHub Repository
- Coordinated team communication and project discussion
- Organized and participated in team meetings
- Assisted with project planning, testing and documentation


