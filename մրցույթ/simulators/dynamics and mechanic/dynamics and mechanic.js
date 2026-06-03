const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Նախնական կարգավորումներ
let mass = 2;
let forceX = 0;
let airDrag = 0.02;
let currentShape = 'circle';
let timeScale = 1.0;
const g = 0.25; // Գրավիտացիա
let objects = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.onresize = resize;
resize();

class PhysicsObject {
    constructor(x, y, vx, vy, m, shape) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.m = m;
        this.shape = shape;
        this.radius = Math.sqrt(m) * 12;
        this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
    }

    update() {
        // 1. Ուժերի կիրառում հաշվի առնելով TimeScale-ը
        let dragFx = -this.vx * airDrag;
        let dragFy = -this.vy * airDrag;
        let gravityF = this.m * g;

        // F = m * a => a = F / m
        let ax = ((forceX + dragFx) / this.m) * timeScale;
        let ay = ((gravityF + dragFy) / this.m) * timeScale;

        this.vx += ax;
        this.vy += ay;

        this.x += this.vx * timeScale;
        this.y += this.vy * timeScale;

        // 2. Բախում սահմաններին (Պատեր/Հատակ)
        if (this.y + this.radius > canvas.height) {
            this.y = canvas.height - this.radius;
            this.vy *= -0.7; // Էներգիայի կորուստ
        }
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.vx *= -0.8;
            this.x = this.x < this.radius ? this.radius : canvas.width - this.radius;
        }

        // Էներգիայի վահանակի թարմացում
        if (objects[objects.length - 1] === this) this.updateEnergyUI();
    }

    updateEnergyUI() {
        // Ek = 0.5 * m * v^2
        let speedSq = this.vx * this.vx + this.vy * this.vy;
        let height = canvas.height - this.y - this.radius;

        let ek = 0.5 * this.m * speedSq;
        let ep = this.m * g * height;

        document.getElementById('ekVal').innerText = Math.round(ek);
        document.getElementById('epVal').innerText = Math.round(ep);
        document.getElementById('etVal').innerText = Math.round(ek + ep);
    }

    draw() {
        // Վեկտորների վիզուալիզացիա
        this.drawVector(this.vx * 4, this.vy * 4, "#4ade80"); // Արագության վեկտոր
        this.drawVector(0, this.m * 15, "#fbbf24");          // Ծանրության ուժի վեկտոր

        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;

        if (this.shape === 'circle') {
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        } else if (this.shape === 'square') {
            ctx.rect(this.x - this.radius, this.y - this.radius, this.radius * 2, this.radius * 2);
        } else if (this.shape === 'triangle') {
            ctx.moveTo(this.x, this.y - this.radius);
            ctx.lineTo(this.x - this.radius, this.y + this.radius);
            ctx.lineTo(this.x + this.radius, this.y + this.radius);
            ctx.closePath();
        }

        ctx.fill();
        ctx.stroke();
    }

    drawVector(dx, dy, color) {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + dx, this.y + dy);
        ctx.strokeStyle = color;
        ctx.setLineDash([5, 3]);
        ctx.stroke();
        ctx.setLineDash([]); // Վերականգնել ամբողջական գիծը
    }
}

// Իմպուլսի պահպանման օրենքով բախումների հաշվարկ
function resolveCollisions() {
    for (let i = 0; i < objects.length; i++) {
        for (let j = i + 1; j < objects.length; j++) {
            let o1 = objects[i];
            let o2 = objects[j];
            let dx = o2.x - o1.x;
            let dy = o2.y - o1.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < o1.radius + o2.radius) {
                let nx = dx / dist;
                let ny = dy / dist;
                let p = 2 * (o1.vx * nx + o1.vy * ny - o2.vx * nx - o2.vy * ny) / (o1.m + o2.m);

                o1.vx -= p * o2.m * nx;
                o1.vy -= p * o2.m * ny;
                o2.vx += p * o1.m * nx;
                o2.vy += p * o1.m * ny;

                let overlap = o1.radius + o2.radius - dist;
                o1.x -= nx * overlap / 2;
                o1.y -= ny * overlap / 2;
                o2.x += nx * overlap / 2;
                o2.y += ny * overlap / 2;
            }
        }
    }
}

// UI Controls
document.getElementById('massIn').oninput = e => {
    mass = parseFloat(e.target.value);
    document.getElementById('mVal').innerText = mass;
};
document.getElementById('forceXIn').oninput = e => {
    forceX = parseFloat(e.target.value);
    document.getElementById('fxVal').innerText = forceX;
};
document.getElementById('shapeSel').onchange = e => currentShape = e.target.value;

document.getElementById('timeScaleSel').onchange = e => {
    timeScale = parseFloat(e.target.value);
    document.getElementById('tsVal').innerText = timeScale.toFixed(1);
};

document.getElementById('fireBtn').onclick = () => {
    let v = 10 + Math.random() * 10;
    let angle = Math.random() * Math.PI / 4 + Math.PI / 8;
    objects.push(new PhysicsObject(
        60,
        canvas.height - 100,
        Math.cos(angle) * v,
        -Math.sin(angle) * v,
        mass,
        currentShape
    ));
};

document.getElementById('resetBtn').onclick = () => {
    objects = [];
    document.getElementById('ekVal').innerText = "0";
    document.getElementById('epVal').innerText = "0";
    document.getElementById('etVal').innerText = "0";
};

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    resolveCollisions();
    objects.forEach(obj => {
        obj.update();
        obj.draw();
    });
    requestAnimationFrame(animate);
}

animate();


