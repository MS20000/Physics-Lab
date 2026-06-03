// --- QUIZ DATA ---
const questions = [
    { q: "Մարմինը շարժվում է v = 2 + 3t օրենքով: Որքա՞ն է նրա արագացումը:", opt: ["2 մ/վ²", "3 մ/վ²", "5 մ/վ²", "0"], ans: 1, diff: "easy" },
    { q: "Ինչպե՞ս է ուղղված արագացումը հավասարաչափ դանդաղող շարժման դեպքում:", opt: ["Արագության ուղղությամբ", "Արագությանը հակառակ", "Ուղղահայաց արագությանը", "Զրոյական է"], ans: 1, diff: "easy" },
    { q: "Որքա՞ն է հորիզոնական նետված մարմնի արագացումը (առանց դիմադրության):", opt: ["0", "9.8 մ/վ²", "Կախված է զանգվածից", "Փոփոխական է"], ans: 1, diff: "easy" },
    { q: "Ինչպիսի՞ն է հետագծի տեսքը հորիզոնի նկատմամբ անկյան տակ նետված մարմնի համար:", opt: ["Շրջանագիծ", "Ուղիղ գիծ", "Պարաբոլ", "Էլիպս"], ans: 2, diff: "easy" },
    { q: "Ո՞ր կետում է մարմնի արագությունը նվազագույնը պարաբոլիկ հետագծով շարժվելիս:", opt: ["Սկզբնակետում", "Վերջնակետում", "Ամենաբարձր կետում", "Բոլոր կետերում նույնն է"], ans: 2, diff: "easy" },
    { q: "Շրջանագծային հավասարաչափ շարժման ժամանակ ի՞նչն է մնում հաստատուն:", opt: ["Արագության վեկտորը", "Արագության մոդուլը", "Արագացման վեկտորը", "Ոչ մեկը"], ans: 1, diff: "easy" },
    { q: "Ի՞նչ է ցույց տալիս արագության գրաֆիկի տակ ընկած պատկերի մակերեսը:", opt: ["Արագացումը", "Ժամանակը", "Տեղափոխությունը", "Ուժը"], ans: 2, diff: "easy" },
    { q: "Մարմինը նետված է 20 մ/վ արագությամբ հորիզոնի նկատմամբ 30° անկյան տակ: Որքա՞ն է հորիզոնական արագությունը (Vx):", opt: ["10 մ/վ", "17.3 մ/վ", "20 մ/վ", "5 մ/վ"], ans: 1, diff: "medium" },
    { q: "Որքա՞ն է ազատ անկման ժամանակ անցած ճանապարհը 3 վայրկյանում (g=10):", opt: ["30 մ", "45 մ", "90 մ", "15 մ"], ans: 1, diff: "medium" },
    { q: "Որքա՞ն պետք է լինի անկյունը, որպեսզի թռիչքի հեռահարությունը լինի առավելագույնը:", opt: ["30°", "45°", "60°", "90°"], ans: 1, diff: "medium" },
    { q: "Մարմինը սկսում է շարժվել դադարի վիճակից 2 մ/վ² արագացմամբ: Ինչքա՞ն ճանապարհ կանցնի 4-րդ վայրկյանում:", opt: ["16 մ", "8 մ", "7 մ", "9 մ"], ans: 2, diff: "medium" },
    { q: "Ավտոմեքենան անցավ շրջանագծի 1/4 մասը: Որքա՞ն է տեղափոխության և ճանապարհի հարաբերությունը:", opt: ["√2/(π/2)", "1", "π/2", "√2"], ans: 0, diff: "medium" },
    { q: "Վերև նետված մարմինը վերադարձավ 4 վ հետո: Ի՞նչ առավելագույն բարձրության է այն հասել (g=10):", opt: ["20 մ", "40 մ", "80 մ", "10 մ"], ans: 0, diff: "medium" },
    { q: "Երկու մարմին նետված են նույն արագությամբ՝ 30° և 60° անկյունների տակ: Ինչպե՞ս են հարաբերվում հեռահարությունները:", opt: ["L1 > L2", "L1 < L2", "L1 = L2", "L1 = 2L2"], ans: 2, diff: "medium" },
    { q: "Մարմինը նետված է 15 մ բարձրությունից հորիզոնական 10 մ/վ արագությամբ: Որքա՞ն կլինի թռիչքի հեռահարությունը (g=10):", opt: ["17.3 մ", "10 մ", "20 մ", "15 մ"], ans: 0, diff: "hard" },
    { q: "Մարմնի կոորդինատը փոխվում է x = 10 + 5t - t² օրենքով: Ե՞րբ մարմինը կկանգնի:", opt: ["5 վ", "2.5 վ", "10 վ", "երբեք"], ans: 1, diff: "hard" },
    { q: "Որքա՞ն է շրջանագծով շարժվող մարմնի կենտրոնաձիգ արագացումը, եթե շառավիղը կրկնապատկենք, իսկ արագությունը՝ եռապատկենք:", opt: ["Աճում է 4.5 անգամ", "Աճում է 9 անգամ", "Նվազում է 2 անգամ", "Աճում է 1.5 անգամ"], ans: 0, diff: "hard" },
    { q: "Մարմինը նետված է 45° անկյան տակ: Ի՞նչ հարաբերության մեջ են առավելագույն բարձրությունը և հեռահարությունը:", opt: ["H = L", "H = L/2", "H = L/4", "H = 4L"], ans: 2, diff: "hard" },
    { q: "Գնացքը շարժվում է 72 կմ/ժ արագությամբ: Արգելակելիս այն անցնում է 200 մ մինչև կանգնելը: Որքա՞ն է արագացման մոդուլը:", opt: ["1 մ/վ²", "2 մ/վ²", "0.5 մ/վ²", "4 մ/վ²"], ans: 0, diff: "hard" },
    { q: "Մարմինը ազատ անկում է կատարում 80 մ բարձրությունից: Որքա՞ն է նրա արագությունը գետնին հարվածելու պահին (g=10):", opt: ["40 մ/վ", "20 մ/վ", "80 մ/վ", "30 մ/վ"], ans: 0, diff: "hard" }
];

let currentQ = 0;
let correctScore = 0;

function loadQuestion() {
    if (currentQ >= questions.length) {
        showResults();
        return;
    }

    const q = questions[currentQ];
    document.getElementById('qCount').innerText = `${currentQ + 1}/20`;
    document.getElementById('qText').innerText = q.q;
    document.getElementById('qDifficulty').innerText = q.diff === 'easy' ? 'Հեշտ' : (q.diff === 'medium' ? 'Միջին' : 'Բարդ');
    document.getElementById('qDifficulty').className = `difficulty-badge ${q.diff}`;

    const optionsDiv = document.getElementById('qOptions');
    optionsDiv.innerHTML = '';
    q.opt.forEach((text, i) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = text;
        btn.onclick = () => checkAnswer(i, btn);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(idx, btn) {
    const correct = questions[currentQ].ans;
    const buttons = document.querySelectorAll('.opt-btn');
    buttons.forEach(b => b.disabled = true);

    if (idx === correct) {
        btn.classList.add('correct');
        correctScore++;
    } else {
        btn.classList.add('wrong');
        buttons[correct].classList.add('correct');
    }
}

function nextQuestion() {
    currentQ++;
    loadQuestion();
}

function showResults() {
    const percent = (correctScore / questions.length) * 100;
    const grade = (correctScore / 2).toFixed(1); // 10 միավորանոց համակարգ
    let comment = "";

    if (grade >= 9) comment = "Գերազանց արդյունք։ Դուք փայլուն տիրապետում եք Կինեմատիկային։";
    else if (grade >= 7) comment = "Շատ լավ է։ Ունեք ամուր գիտելիքներ, բայց մի քանի բարդ խնդիրներ վերանայման կարիք ունեն։";
    else if (grade >= 5) comment = "Բավարար է։ Հիմնական օրենքները գիտեք, բայց պետք է ավելի շատ պարապել խնդիրների վրա։";
    else comment = "Ցածր արդյունք։ Խորհուրդ է տրվում նորից կարդալ տեսական մասը և փորձել պարզ խնդիրներից։";

    document.getElementById('quiz-content').innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #fbbf24;">Ավարտ</h2>
            <div style="font-size: 40px; margin: 15px 0;">${correctScore}/20</div>
            <div style="font-size: 18px; color: #38bdf8; font-weight: bold;">Գնահատական՝ ${grade}</div>
            <p style="font-size: 14px; margin-top: 15px; line-height: 1.5;">${comment}</p>
            <button class="btn" style="background:#38bdf8; color:#0f172a; margin-top:20px; width:100%" onclick="location.reload()">Փորձել նորից</button>
        </div>
    `;
    // Թաքցնել "Հաջորդ հարցը" կոճակը
    document.querySelector('button[onclick="nextQuestion()"]').style.display = 'none';
}