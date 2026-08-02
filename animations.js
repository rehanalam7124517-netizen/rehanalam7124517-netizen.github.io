/* ===========================
   PREMIUM ANIMATIONS
=========================== */

const heartsContainer=document.getElementById("hearts");
const starsContainer=document.getElementById("stars");
const fireworksContainer=document.getElementById("fireworks");
const confettiContainer=document.getElementById("confetti");

/* ===========================
   FLOATING HEARTS
=========================== */

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["💙","❤️","💜","💖","💛"][Math.floor(Math.random()*5)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,450);

/* ===========================
   TWINKLING STARS
=========================== */

function createStar(){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

star.style.animationDuration=(2+Math.random()*3)+"s";

starsContainer.appendChild(star);

}

for(let i=0;i<120;i++){

createStar();

}

/* ===========================
   FIREWORKS
=========================== */

function createFirework(x,y){

for(let i=0;i<40;i++){

const fire=document.createElement("div");

fire.className="firework";

fire.style.left=x+"px";

fire.style.top=y+"px";

fire.style.background=`hsl(${Math.random()*360},100%,60%)`;

const angle=Math.random()*360;

const distance=80+Math.random()*120;

fire.animate([

{
transform:"translate(0,0) scale(1)",
opacity:1
},

{
transform:`translate(${Math.cos(angle*Math.PI/180)*distance}px,${Math.sin(angle*Math.PI/180)*distance}px) scale(0)`,
opacity:0

}

],{

duration:1200,

easing:"ease-out"

});

fireworksContainer.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1200);

}

}

/* ===========================
   AUTO FIREWORKS
=========================== */

setInterval(()=>{

createFirework(

Math.random()*window.innerWidth,

Math.random()*window.innerHeight*.7

);

},3500);

/* ===========================
   CONFETTI
=========================== */

function launchConfetti(){

for(let i=0;i<180;i++){

const piece=document.createElement("div");

piece.className="confetti";

piece.style.left=Math.random()*100+"vw";

piece.style.background=`hsl(${Math.random()*360},100%,60%)`;

piece.style.animationDelay=Math.random()*2+"s";

piece.style.transform=`rotate(${Math.random()*360}deg)`;

confettiContainer.appendChild(piece);

setTimeout(()=>{

piece.remove();

},5000);

}

}

/* ===========================
   GIFT EFFECT
=========================== */

function celebration(){

launchConfetti();

createFirework(

window.innerWidth/2,

window.innerHeight/3

);

}

/* ===========================
   GLOW EFFECT
=========================== */

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 35px #4da3ff";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="";

});

});

/* ===========================
   PARALLAX
=========================== */

document.addEventListener("mousemove",e=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

document.body.style.backgroundPosition=`${x*40}px ${y*40}px`;

});

/* ===========================
   END
=========================== */

console.log("✨ Premium Animations Loaded");
