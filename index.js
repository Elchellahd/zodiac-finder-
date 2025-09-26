// Zodiac data
const zodiacData = [
    {sign:"Aquarius", start:[1,20], end:[2,18], color:"#4BCFFA", desc:"Independent, innovative, and intellectual!", joke:"Beware! You might start talking to your plants today!"},
    {sign:"Pisces", start:[2,19], end:[3,20], color:"#7BDFF2", desc:"Compassionate, artistic, and intuitive!", joke:"You might cry watching a commercial, don't fight it!"},
    {sign:"Aries", start:[3,21], end:[4,19], color:"#FF6B6B", desc:"Energetic, adventurous, and confident!", joke:"You may start a tiny adventure just to annoy someone!"},
    {sign:"Taurus", start:[4,20], end:[5,20], color:"#FFC300", desc:"Reliable, patient, and practical!", joke:"You will probably nap exactly when you shouldn’t."},
    {sign:"Gemini", start:[5,21], end:[6,20], color:"#F39C12", desc:"Adaptable, curious, and witty!", joke:"Prepare to change your mind… several times today."},
    {sign:"Cancer", start:[6,21], end:[7,22], color:"#85C1E9", desc:"Emotional, intuitive, and protective!", joke:"You may hug strangers unexpectedly."},
    {sign:"Leo", start:[7,23], end:[8,22], color:"#F4D03F", desc:"Confident, passionate, and generous!", joke:"Roar loudly at small victories!"},
    {sign:"Virgo", start:[8,23], end:[9,22], color:"#A3E4D7", desc:"Analytical, kind, and hardworking!", joke:"You might correct someone’s grammar today… aggressively."},
    {sign:"Libra", start:[9,23], end:[10,22], color:"#D2B4DE", desc:"Diplomatic, fair, and social!", joke:"Indecision may strike… should you read this joke?"}, 
    {sign:"Scorpio", start:[10,23], end:[11,21], color:"#E74C3C", desc:"Passionate, resourceful, and brave!", joke:"Secretly plotting… maybe even now."},
    {sign:"Sagittarius", start:[11,22], end:[12,21], color:"#FF5733", desc:"Adventurous, optimistic, and funny!", joke:"Pack your bags… for a walk to the fridge!"},
    {sign:"Capricorn", start:[12,22], end:[1,19], color:"#566573", desc:"Disciplined, responsible, and ambitious!", joke:"You might make a to-do list… and check it twice."}
];

// Zodiac finder
function findZodiac() {
    const dateInput = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('result');
    if(!dateInput){ alert("Please enter your birth date!"); return; }

    const birthDate = new Date(dateInput);
    const day = birthDate.getDate();
    const month = birthDate.getMonth()+1;

    const today = new Date();
    const isBirthday = (today.getDate() === day && today.getMonth()+1 === month);

    let signFound = null;
    zodiacData.forEach(z => {
        if((month === z.start[0] && day >= z.start[1]) || (month === z.end[0] && day <= z.end[1]) ||
           (z.start[0] > z.end[0] && (month === z.start[0] && day >= z.start[1] || month === z.end[0] && day <= z.end[1]))) {
            signFound = z;
        }
    });

    if(signFound){
        const luckyNumber = Math.floor(Math.random()*99)+1;
        resultDiv.innerHTML = `
            <div>🌟 ${signFound.sign} 🌟</div>
            <div>${signFound.desc}</div>
            <div>🎲 Lucky Number: ${luckyNumber}</div>
            <div>😂 Funny Tip: ${signFound.joke}</div>
            ${isBirthday ? '<div>🎉 Happy Birthday! 🎂</div>' : ''}
        `;
        resultDiv.style.backgroundColor = signFound.color+"80";
        resultDiv.classList.add("show");
        launchConfetti();
    }
}

// Confetti effect
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiCount = 150;
    const confetti = [];
    for(let i=0;i<confettiCount;i++){
        confetti.push({
            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height-50,
            r:Math.random()*6+4,
            d:Math.random()*confettiCount,
            color:`hsl(${Math.random()*360},100%,50%)`,
            tilt:Math.floor(Math.random()*10)-10
        });
    }

    let angle = 0;
    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        confetti.forEach(c=>{
            ctx.beginPath();
            ctx.lineWidth=c.r/2;
            ctx.strokeStyle=c.color;
            ctx.moveTo(c.x + c.tilt + c.r/4, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r/4);
            ctx.stroke();
        });
        update();
    }
    function update(){
        angle += 0.01;
        confetti.forEach(c=>{
            c.y += (Math.cos(angle+c.d)+1+c.r/2)/2;
            c.x += Math.sin(angle);
            if(c.y>canvas.height){c.y=-10; c.x=Math.random()*canvas.width;}
        });
    }
    let animation = setInterval(draw,20);
    setTimeout(()=>clearInterval(animation),3000); // confetti lasts 3 seconds
}
