const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Ֆիզիկական հաստատուններ
const gravity = 0.5; // Արագացում
const friction = 0.8; // Էներգիայի կորուստը հատակին բախվելիս (0-1)

class Ball {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.dy = 0; // Արագություն Y առանցքով
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    update() {
        // Եթե գնդակը դիպչում է հատակին
        if (this.y + this.radius + this.dy > canvas.height) {
            this.dy = -this.dy * friction; // Շրջում ենք արագությունը և կիրառում շփում
        } else {
            this.dy += gravity; // Ավելացնում ենք գրավիտացիան
        }

        this.y += this.dy;
        this.draw();
    }
}

const myBall = new Ball(canvas.width / 2, 100, 30, 'red');

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Մաքրում ենք էկրանը
    myBall.update();
    requestAnimationFrame(animate); // Ստեղծում ենք անվերջ ցիկլ
}

animate();