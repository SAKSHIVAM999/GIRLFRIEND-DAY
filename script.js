const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const finalPage = document.getElementById("final");
const typing = document.getElementById("typing");

const message = `💌 Meri Pyari Sakshi ❤️

Happy Girlfriend Day!

Shayad main har baar apni feelings words me express na kar paun...

Lekin itna zarur jaanta hu ki meri life ka sabse beautiful part tum ho.

Tumhari smile meri duniya hai.

Thank you meri life me aane ke liye.

I Love You So Much ❤️

– Sirf Tumhara Shivamm ❤️`;

let i = 0;

function openLetter(){

    const gift = document.querySelector(".gift-box");

    if(gift){
        gift.classList.add("open");
    }

    const bgMusic = document.getElementById("bgMusic");

    bgMusic.play().catch(()=>{});

    setTimeout(()=>{

        welcome.style.display="none";

        letter.style.display="block";

        typing.innerHTML="";

        i=0;

        typeText();

    },1000);

}

function typeText(){

if(i < message.length){

typing.innerHTML += message.charAt(i);

i++;

setTimeout(typeText,40);

}

}

function showFinal(){

letter.style.display="none";

finalPage.style.display="block";

}

function love(){

    const emojis=["🎆","🎇","💖","✨","💞","💕","🌸","❤️"];

    for(let i=0;i<120;i++){

        const fw=document.createElement("div");

        fw.className="firework";

        fw.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        fw.style.left=Math.random()*100+"vw";

        fw.style.top=Math.random()*100+"vh";

        fw.style.fontSize=(20+Math.random()*35)+"px";

        document.body.appendChild(fw);

        setTimeout(()=>{
            fw.remove();
        },1800);

    }

    document.getElementById("lovePopup").style.display="flex";

}
function closePopup(){

    document.getElementById("lovePopup").style.display="none";

}
function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.bottom="-40px";
heart.style.fontSize=(20+Math.random()*25)+"px";
heart.style.animation="fly "+(4+Math.random()*3)+"s linear";

document.body.appendChild(heart);

setTimeout(function(){

heart.remove();

},7000);

}

setInterval(createHeart,300);
function createFlower(){

const flower=document.createElement("div");

flower.className="flower";

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=(6+Math.random()*5)+"s";

flower.style.fontSize=(18+Math.random()*18)+"px";

document.body.appendChild(flower);

setTimeout(()=>{
flower.remove();
},12000);

}

setInterval(createFlower,700);

for(let i=0;i<40;i++){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

s.style.animationDelay=Math.random()*2+"s";
document.body.appendChild(s);

}