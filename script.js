const canvas = document.getElementById('voidCanvas');
const ctx = canvas.getContext('2d');

let width, height, lastNow;
let stars = [];
const STAR_COUNT = 400;
const SPEED = 0.05;
let mouseX = 0;
let mouseY = 0;

// Initialize dimensions
function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    mouseX = width / 2;
    mouseY = height / 2;
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * width - width / 2,
            y: Math.random() * height - height / 2,
            z: Math.random() * width,
            o: Math.random() // Opacity
        });
    }
}

// Handle Mouse Move for Parallax
window.addEventListener('mousemove', (e) => {
    // Slighly offset the center based on mouse position
    mouseX = (e.clientX - width / 2) * 0.5;
    mouseY = (e.clientY - height / 2) * 0.5;
});

function update() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < STAR_COUNT; i++) {
        let s = stars[i];

        // Move star closer to the viewer
        s.z -= SPEED * 100; 

        // Reset star if it passes the viewer
        if (s.z <= 0) {
            s.z = width;
            s.x = Math.random() * width - width / 2;
            s.y = Math.random() * height - height / 2;
        }

        // Project 3D coordinates to 2D screen
        // Formula: x' = x / z, y' = y / z
        const px = (s.x - mouseX) * (width / s.z) + width / 2;
        const py = (s.y - mouseY) * (width / s.z) + height / 2;
        const radius = (1 - s.z / width) * 3;

        // Drawing the star
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        // Color shifts slightly based on depth
        ctx.fillStyle = `rgba(0, 210, 255, ${1 - s.z / width})`; 
        ctx.fill();
    }

    requestAnimationFrame(update);
}

window.addEventListener('resize', init);
init();
update();