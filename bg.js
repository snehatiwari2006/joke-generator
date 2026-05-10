const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

const fontSize = 13;

let drops = [];
let columns = 0;

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);

    drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function getBrightness(x, y) {

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const dx = x - centerX;
    const dy = y - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 80) {
        return 1;
    }

    if (distance < 200) {
        return 0.6;
    }

    if (distance < 350) {
        return 0.3;
    }

    return 0;
}

function draw() {

    ctx.fillStyle = "rgba(2, 13, 26, 0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const number = Math.random() > 0.5 ? "1" : "0";

        const brightness = getBrightness(x, y);

        if (brightness === 1) {
            ctx.fillStyle = "#8cdcff";

        } else if (brightness > 0.5) {
            ctx.fillStyle = "#3ca0dc";

        } else if (brightness > 0) {
            ctx.fillStyle = "#1464a0";

        } else {
            ctx.fillStyle = "#0a3c64";
        }

        ctx.fillText(number, x, y);

        if (y > canvas.height && Math.random() > 0.97) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(draw, 50);