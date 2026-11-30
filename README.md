# WEB-115-Group-Project-
Interactive browser-based adventure game created for WEB-115 using HTML, CSS, and JavaScript. Features branching story paths, multiple endings, dynamic images, user choices, and collaborative development through GitHub branches.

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
X --> Y2[Rougue Ending]
X --> Y3[Wizard Ending]

   
    
