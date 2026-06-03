const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const configsContainer = document.getElementById('configsContainer');
const monitor = document.getElementById('monitor');

canvas.width = window.innerWidth - 350;
canvas.height = window.innerHeight;

let objects = [];
let isRunning = false;
let timeScale = 1.0;

// Ստեղծել 5 մարմնի կարգավորումներ
for (let i = 1; i <= 5; i++) {
    configsContainer.innerHTML += `
        <div class="control-group">
            <strong>Մարմին ${i}</strong>
            <select id="shape${i}">
                <option value="circle" ${i <= 2 ? 'selected' : ''}>Շրջան</option>
                <option value="square">Քառակուսի</option>
                <option value="none">Անջատված</option>
            </select>
            <label>Զանգված (կգ)</label>
            <input type="number" id="mass${i}" value="${i * 2}">
            <label>Սկզբնական Vx</label>
            <input type="number" id="vx${i}" value="${i === 1 ? 4 : 0}">
        </div>
    `;
}

class Body {
    constructor(id, x, y, vx, m, shape, color) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.m = m;
        this.shape = shape;
        this.color = color;
        this.radius = Math.sqrt(m) * 10;
    }

    update() {
        if (isRunning) {
            this.x += this.vx * timeScale;
        }

        // Պատերին բախում
        if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
            this.vx *= -1;
            this.x = this.x < this.radius ? this.radius : canvas.width - this.radius;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        if (this.shape === 'circle') {
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        } else {
            ctx.rect(this.x - this.radius, this.y - this.radius, this.radius * 2, this.radius * 2);
        }
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.stroke();

        // ID-ն մարմնի վրա
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.fillText(this.id, this.x, this.y + 5);
    }
}

function setup() {
    objects = [];
    isRunning = false;
    let startX = 100;
    for (let i = 1; i <= 5; i++) {
        let shape = document.getElementById(`shape${i}`).value;
        if (shape === 'none') continue;
        let m = parseFloat(document.getElementById(`mass${i}`).value);
        let vx = parseFloat(document.getElementById(`vx${i}`).value);
        objects.push(new Body(i, startX, canvas.height - 100, vx, m, shape, `hsl(${i * 50}, 70%, 60%)`));
        startX += 150;
    }
}

function resolveCollisions() {
    for (let i = 0; i < objects.length; i++) {
        for (let j = i + 1; j < objects.length; j++) {
            let o1 = objects[i];
            let o2 = objects[j];
            let dist = Math.abs(o1.x - o2.x);

            if (dist < o1.radius + o2.radius) {
                // Իմպուլսի պահպանման բանաձև (Elastic Collision)
                let v1 = (o1.vx * (o1.m - o2.m) + 2 * o2.m * o2.vx) / (o1.m + o2.m);
                let v2 = (o2.vx * (o2.m - o1.m) + 2 * o1.m * o1.vx) / (o1.m + o2.m);
                o1.vx = v1;
                o2.vx = v2;

                // Կանխել մարմինների կպչելը
                let overlap = (o1.radius + o2.radius - dist) + 0.1;
                if (o1.x < o2.x) { o1.x -= overlap / 2; o2.x += overlap / 2; }
                else { o1.x += overlap / 2; o2.x -= overlap / 2; }
            }
        }
    }
}

function updateMonitor() {
    monitor.innerHTML = '';
    objects.forEach(obj => {
        monitor.innerHTML += `
            <div class="speed-row">
                <span>Մարմին ${obj.id}:</span>
                <span class="val">${obj.vx.toFixed(2)} մ/վ</span>
            </div>
        `;
    });
}

document.getElementById('timeScale').onchange = (e) => timeScale = parseFloat(e.target.value);
document.getElementById('startBtn').onclick = () => isRunning = true;
document.getElementById('resetBtn').onclick = setup;

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Հատակ
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 80);
    ctx.lineTo(canvas.width, canvas.height - 80);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.stroke();

    resolveCollisions();
    objects.forEach(obj => {
        obj.update();
        obj.draw();
    });

    updateMonitor();
    requestAnimationFrame(animate);
}

setup();
animate();