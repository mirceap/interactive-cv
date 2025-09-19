
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');


// --- CV Data ---
const intro = {
    name: "Pavel Mircea Florin",
    title: "Technical Lead Developer",
    instructions: "Use the arrow keys to move and jump. Enter the pipes to explore my CV."
};

const summary = {
    title: "Key Strengths",
    points: [
        "Methodical, client-focused back-end developer, with 6+ years of experience",
        "that also had some contact with front-end technologies. Having made a career change in the past,",
        "I can say I'm easily adaptable and always ready for a new challenge.",
        "Being culturally aware and open-minded, I'm looking forward to take advantage of the mastered skills",
        "to help your business grow, while also continuing to broaden my horizon."
    ]
};

const contact = {
    title: "Contact",
    details: [
        "pavelmircea92@gmail.com",
        "linkedin.com/in/mfpavel",
        "github.com/mirceap",
        "077 277 75 15",
        "Remote/Switzerland"
    ]
};

const experience = {
    title: "Professional Experience",
    jobs: [
        {
            title: "Technical Lead Developer",
            company: "Wallee Group AG",
            period: "Feb 2023 - Present",
            description: [
                "Leading a team of 4-5 people from different countries.",
                "Helping business expand their customer base to 1000+.",
                "Reached over 1 mil. CHF monthly turning volume."
            ]
        },
        {
            title: "Java Developer",
            company: "Wallee Group AG",
            period: "Jun 2022 - Feb 2023",
            description: [
                "Worked in a team of 4-5 people from different countries.",
                "Expanded the business model as a Payment Facilitator.",
                "Involved in settling, pricing, and payout process."
            ]
        },
        {
            title: "Java Developer",
            company: "Luxoft Professional Romania",
            period: "Sep 2019 - Jun 2022",
            description: [
                "Worked in a Scaled Agile Framework (SAFe) environment.",
                "Developed a financial platform for 50,000+ clients.",
                "Helped with trading, hedging, and funding operations."
            ]
        }
    ]
};

const education = {
    title: "Education",
    degrees: [
        {
            degree: "Economist",
            field: "Cybernetics, Statistics and Economic Informatics",
            institution: "Academy of Economic Studies (B.Sc.)",
            period: "2016 - 2019"
        },
        {
            degree: "Geomatics specialist",
            field: "Faculty of Geography",
            institution: "University of Bucharest (M.Sc.)",
            period: "2014 - 2016"
        },
        {
            degree: "Erasmus exchange program",
            institution: "Jagiellonian University, Krakow, Poland",
            period: "Oct 2015 - Feb 2016"
        }
    ]
};

const hobbies = {
    title: "Spare Time Activities",
    activities: [
        "Passionate about snowboarding, IT security, self-defense and learning in general."
    ]
};


// --- Game Setup ---
canvas.width = 800;
canvas.height = 600;

const gravity = 0.5;
const playerSpeed = 5;
const jumpStrength = 12;

let currentScene = 'main';
let keys = {
    right: false,
    left: false,
    up: false
};

// --- Game Objects ---
const player = {
    x: 100,
    y: 400,
    width: 30,
    height: 50,
    velocityX: 0,
    velocityY: 0,
    color: '#ff0000',
    onGround: false
};

const scenes = {
    main: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 150, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'summary' },
            { x: 280, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'experience' },
            { x: 410, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'education' },
            { x: 540, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'hobbies' },
            { x: 670, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'contact' }
        ],
        text: [
            { content: intro.name, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
            { content: intro.title, x: 50, y: 90, font: '20px sans-serif', color: 'white' },
            { content: intro.instructions, x: 50, y: 150, font: '18px sans-serif', color: 'yellow' },
            { content: "Summary", x: 155, y: 440, font: '14px sans-serif', color: 'white' },
            { content: "Experience", x: 285, y: 440, font: '14px sans-serif', color: 'white' },
            { content: "Education", x: 415, y: 440, font: '14px sans-serif', color: 'white' },
            { content: "Hobbies", x: 550, y: 440, font: '14px sans-serif', color: 'white' },
            { content: "Contact", x: 680, y: 440, font: '14px sans-serif', color: 'white' }
        ]
    },
    summary: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 700, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'main' }
        ],
        text: [
            { content: summary.title, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
            ...summary.points.map((line, i) => ({ content: line, x: 50, y: 100 + i * 25, font: '16px sans-serif', color: 'white' })),
            { content: "Back", x: 720, y: 440, font: '16px sans-serif', color: 'white' }
        ]
    },
    contact: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 700, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'main' }
        ],
        text: [
            { content: contact.title, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
            ...contact.details.map((line, i) => ({ content: line, x: 50, y: 100 + i * 35, font: '20px sans-serif', color: 'white' })),
            { content: "Back", x: 720, y: 440, font: '16px sans-serif', color: 'white' }
        ]
    },
    experience: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 700, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'main' }
        ],
        text: [
            { content: experience.title, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
            ...experience.jobs.flatMap((job, i) => [
                { content: `- ${job.title} @ ${job.company} (${job.period})`, x: 50, y: 100 + i * 120, font: '20px sans-serif', color: 'yellow' },
                ...job.description.map((line, j) => ({ content: line, x: 70, y: 130 + i * 120 + j * 25, font: '16px sans-serif', color: 'white' }))
            ]),
             { content: "Back", x: 720, y: 440, font: '16px sans-serif', color: 'white' }
        ]
    },
    education: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 700, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'main' }
        ],
        text: [
            { content: education.title, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
            ...education.degrees.map((degree, i) => ({
                 content: `- ${degree.degree} in ${degree.field}`, x: 50, y: 100 + i * 80, font: '20px sans-serif', color: 'yellow'
            })),
            { content: "Back", x: 720, y: 440, font: '16px sans-serif', color: 'white' }
        ]
    },
    hobbies: {
        platforms: [
            { x: 0, y: 550, width: canvas.width, height: 50, color: '#009e1a' }
        ],
        pipes: [
            { x: 700, y: 450, width: 80, height: 100, color: '#009e1a', leadsTo: 'main' }
        ],
        text: [
            { content: hobbies.title, x: 50, y: 50, font: '30px sans-serif', color: 'white' },
             ...hobbies.activities.map((activity, i) => ({
                 content: activity, x: 50, y: 100 + i * 80, font: '20px sans-serif', color: 'yellow'
            })),
            { content: "Back", x: 720, y: 440, font: '16px sans-serif', color: 'white' }
        ]
    }
};

// --- Input Handling ---
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') keys.right = true;
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowUp') keys.up = true;
    if (e.key === 'ArrowDown') checkPipeEntry();
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight') keys.right = false;
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowUp') keys.up = false;
});

function checkPipeEntry() {
    // Nudge player down 1px to check for overlap, then move back
    player.y += 1;
    const scene = scenes[currentScene];

    for (const pipe of scene.pipes) {
        if (
            player.x < pipe.x + pipe.width &&
            player.x + player.width > pipe.x &&
            player.y < pipe.y + pipe.height &&
            player.y + player.height > pipe.y
        ) {
            // Collision detected, so enter the pipe
            currentScene = pipe.leadsTo;
            player.x = 100;
            player.y = 400;
            player.velocityX = 0;
            player.velocityY = 0;
            return; // Exit function
        }
    }

    // If no pipe was entered, move player back up
    player.y -= 1;
}


// --- Game Loop ---
function update() {
    // Player movement
    if (keys.right) player.velocityX = playerSpeed;
    else if (keys.left) player.velocityX = -playerSpeed;
    else player.velocityX = 0;

    if (keys.up && player.onGround) {
        player.velocityY = -jumpStrength;
        player.onGround = false;
    }

    // Apply physics
    player.x += player.velocityX;
    player.y += player.velocityY;
    player.velocityY += gravity;
    player.onGround = false;

    // Collision detection
    const scene = scenes[currentScene];
    const solidObjects = [...scene.platforms, ...scene.pipes];

    for (const object of solidObjects) {
        if (
            player.x < object.x + object.width &&
            player.x + player.width > object.x &&
            player.y < object.y + object.height &&
            player.y + player.height > object.y
        ) {
            // Check if landing on top
            if (player.velocityY > 0 && (player.y + player.height - player.velocityY) <= object.y) {
                 player.y = object.y - player.height;
                 player.velocityY = 0;
                 player.onGround = true;
            }
        }
    }
    
     // Prevent falling off screen
    if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
        player.velocityY = 0;
        player.onGround = true;
    }
    
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;


}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#5c94fc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);


    const scene = scenes[currentScene];

    // Draw platforms
    for (const platform of scene.platforms) {
        ctx.fillStyle = platform.color;
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    }

    // Draw pipes
    for (const pipe of scene.pipes) {
        ctx.fillStyle = pipe.color;
        ctx.fillRect(pipe.x, pipe.y, pipe.width, pipe.height);
    }

    // Draw text
    for (const text of scene.text) {
        ctx.fillStyle = text.color;
        ctx.font = text.font;
        ctx.fillText(text.content, text.x, text.y);
    }

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();
