// AUTO MUSIC
window.onload = () => {
    const music = document.getElementById("bgMusic");
    if (music) music.volume = 0.6;
};

// LONG WISHES
const wishes = [
"✨ May 2026 fill your life with peace, love, health, and endless success.",
"🌈 A year full of new hopes, brighter days, and beautiful surprises.",
"💫 May every dream you carry slowly turn into reality this year.",
"🌟 Let this year heal your heart and light your future.",
"🎆 You deserve happiness, success, and calm moments in 2026."
];

function newWish() {
    document.getElementById("wishText").innerText =
        wishes[Math.floor(Math.random() * wishes.length)];
}

// DRAGGABLE BOX
let box = document.getElementById("dragBox");
let isDragging = false;

if (box) {
    box.onmousedown = e => {
        isDragging = true;
        let shiftX = e.clientX - box.offsetLeft;
        let shiftY = e.clientY - box.offsetTop;

        document.onmousemove = e => {
            if (!isDragging) return;
            box.style.left = e.clientX - shiftX + "px";
            box.style.top = e.clientY - shiftY + "px";
        };

        document.onmouseup = () => isDragging = false;
    };
}

// FIREWORKS
const canvas = document.getElementById("fireworks");
if (canvas) {
    const ctx = canvas.getContext("2d");
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    let particles = [];

    function boom() {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height / 2;
        for (let i = 0; i < 80; i++) {
            particles.push({
                x, y,
                dx: (Math.random() - 0.5) * 6,
                dy: (Math.random() - 0.5) * 6,
                life: 100,
                color: `hsl(${Math.random() * 360},100%,60%)`
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.dx;
            p.y += p.dy;
            p.life--;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, 3, 3);
            if (p.life <= 0) particles.splice(i, 1);
        });
        requestAnimationFrame(animate);
    }

    setInterval(boom, 800);
    animate();
}
