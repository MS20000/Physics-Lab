// ... նախորդ կոդի սկիզբը ...

class Projectile {
    constructor(x, y, v, angle, limitT) {
        this.startX = x;
        this.startY = canvas.height - 35 - y;
        this.x = this.startX;
        this.y = this.startY;

        const rad = angle * Math.PI / 180;
        this.vx = Math.cos(rad) * v * 0.2;
        this.vy = -Math.sin(rad) * v * 0.2;

        this.g = 0.15;
        this.limitT = limitT * 60;
        this.age = 0;
        this.active = true;
        this.history = [];
        this.maxH = 0;
        this.peakPoint = { x: x, y: this.startY };

        // Պահում ենք հատակի կարգավիճակը կրակելու պահին
        this.hasGround = document.getElementById('groundCheck').checked;
    }

    update() {
        if (!this.active) return;

        for (let i = 0; i < timeMultiplier; i++) {
            if (!this.active) break;

            this.history.push({ x: this.x, y: this.y });
            if (this.history.length > 1000) this.history.shift();

            this.vy += this.g;
            this.x += this.vx;
            this.y += this.vy;
            this.age++;

            let currentH = (canvas.height - 35) - this.y;
            if (currentH > this.maxH) {
                this.maxH = currentH;
                this.peakPoint = { x: this.x, y: this.y };
            }

            // Հատակի ստուգում
            if (this.hasGround && this.y >= canvas.height - 35) {
                this.y = canvas.height - 35;
                this.active = false;
            }

            // Ժամանակի սպառման ստուգում
            if (this.age >= this.limitT) {
                this.active = false;
            }

            // Եթե շատ ներքև է ընկնում էկրանից (օրինակ 2000px), անջատում ենք ռեսուրս չծախսելու համար
            if (this.y > canvas.height + 2000) {
                this.active = false;
            }
        }
    }

    draw() {
        // Հետագիծը
        ctx.beginPath();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
        ctx.lineWidth = 2;
        this.history.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();

        // Գագաթնակետը
        if (this.hasGround || this.y < canvas.height - 35) {
            ctx.fillStyle = "#fbbf24";
            ctx.beginPath();
            ctx.arc(this.peakPoint.x, this.peakPoint.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        // Մարմինը
        ctx.beginPath();
        ctx.arc(this.x, this.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = this.active ? "#38bdf8" : "#64748b";
        ctx.fill();
    }
}

function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ՀԱՏԱԿԻ ՆԿԱՐՈՒՄԸ (ըստ checkbox-ի)
    if (document.getElementById('groundCheck').checked) {
        ctx.fillStyle = "#334155";
        ctx.fillRect(0, canvas.height - 35, canvas.width, 35);

        // Գետնի գիծ
        ctx.strokeStyle = "#475569";
        ctx.beginPath();
        ctx.moveTo(0, canvas.height - 35);
        ctx.lineTo(canvas.width, canvas.height - 35);
        ctx.stroke();
    }

    projectiles.forEach(p => {
        p.update();
        p.draw();
    });

    // ... մնացած վիճակագրության թարմացումը ...
    requestAnimationFrame(loop);
}
update() {
    if (!this.active) return;

    for (let i = 0; i < timeMultiplier; i++) {
        if (!this.active) break;

        this.history.push({ x: this.x, y: this.y });
        if (this.history.length > 2000) this.history.shift();

        this.vy += this.g; // Գրավիտացիա
        this.x += this.vx;
        this.y += this.vy;
        this.age++;

        // Բախում հատակի հետ
        if (this.hasGround && this.y >= this.groundLevel) {
            this.y = this.groundLevel; // Պահում ենք հատակի վրա

            // Անդրադարձի տրամաբանություն
            if (Math.abs(this.vy) > 0.5) {
                this.vy *= -0.6; // Փոխում ենք ուղղությունը և կորցնում էներգիա (40%)
                this.vx *= 0.8;  // Հորիզոնական շփում գետնի հետ
            } else {
                // Եթե արագությունը շատ փոքր է, դադարեցնում ենք ուղղահայաց շարժումը
                this.vy = 0;
                this.vx *= 0.95; // Գլորվելու շփում

                // Եթե այլևս չի շարժվում, անջատում ենք ակտիվությունը
                if (Math.abs(this.vx) < 0.1) {
                    this.active = false;
                }
            }
        }

        // Մաքսիմալ բարձրության հաշվարկ
        let currentH = this.groundLevel - this.y;
        if (currentH > this.maxH) {
            this.maxH = currentH;
            this.peakPoint = { x: this.x, y: this.y };
        }

        // Ժամանակի սահմանափակում
        if (this.age >= this.limitT) {
            this.active = false;
        }
    }
}