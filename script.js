/* ===========================
   HAPPY FRIENDSHIP DAY
   THE OG LEGENDAARS
=========================== */

const loader=document.getElementById("loader");
const loadingText=document.getElementById("loadingText");
const progressBar=document.querySelector(".progress-bar");

const pages=document.querySelectorAll(".page");

const startBtn=document.getElementById("startBtn");
const chooseBtn=document.getElementById("chooseBtn");
const galleryBtn=document.getElementById("galleryBtn");
const quizBtn=document.getElementById("quizBtn");
const giftBtn=document.getElementById("giftBtn");
const giftPageBtn=document.getElementById("giftPageBtn");
const restartBtn=document.getElementById("restartBtn");

const friendCards=document.querySelectorAll(".friend-card");

const home=document.getElementById("home");
const memory=document.getElementById("memory");
const friends=document.getElementById("friends");
const friendPage=document.getElementById("friendPage");
const gallery=document.getElementById("gallery");
const quiz=document.getElementById("quiz");
const gift=document.getElementById("gift");
const finalMessage=document.getElementById("finalMessage");

const friendName=document.getElementById("friendName");
const friendRole=document.getElementById("friendRole");
const friendCaption=document.getElementById("friendCaption");
const friendLetter=document.getElementById("friendLetter");

const bgMusic=document.getElementById("bgMusic");
const musicToggle=document.getElementById("musicToggle");
const shareBtn=document.getElementById("shareBtn");

const galleryImage=document.getElementById("galleryImage");
const prevImg=document.getElementById("prevImg");
const nextImg=document.getElementById("nextImg");
const closeLightbox=document.getElementById("closeLightbox");

/* ===========================
   SHOW PAGE
=========================== */

function showPage(page){

pages.forEach(p=>p.classList.add("hidden"));

page.classList.remove("hidden");

window.scrollTo({
top:0,
behavior:"smooth"
});

}

/* ===========================
   LOADING
=========================== */

let progress=0;

const loading=setInterval(()=>{

progress++;

progressBar.style.width=progress+"%";

loadingText.innerText=progress+"%";

if(progress>=100){

clearInterval(loading);

setTimeout(()=>{

loader.style.display="none";

showPage(home);

},600);

}

},35);

/* ===========================
   START
=========================== */

startBtn.onclick=()=>showPage(memory);

chooseBtn.onclick=()=>showPage(friends);

/* ===========================
   FRIEND DATA
=========================== */

friendCards.forEach(card=>{

card.addEventListener("click",()=>{

const name=card.dataset.name;

const data=friendsData[name];

friendName.innerText="👑 "+data.name;

friendRole.innerText=data.role;

friendCaption.innerText=data.caption;

friendLetter.innerText=data.letter;

showPage(friendPage);

startConfetti();

});

});

/* ===========================
   GALLERY
=========================== */

galleryBtn.onclick=()=>{

showPage(gallery);

};

/* ===========================
   QUIZ
=========================== */

quizBtn.onclick=()=>{

currentQuestion=0;

score=0;

loadQuestion();

showPage(quiz);

};

/* ===========================
   FINAL GIFT
=========================== */

giftBtn.onclick=()=>{

showPage(gift);

};

giftPageBtn.onclick=()=>{

showPage(gift);

};

/* ===========================
   RESTART
=========================== */

restartBtn.onclick=()=>{

location.reload();

};

shareBtn.onclick=()=>{

if(navigator.share){

navigator.share({

title:"💙 ʜᴀᴘᴘʏ ꜰʀɪᴇɴᴅꜱʜɪᴘ ᴅᴀʏ",

text:"💙 ᴄʜᴇᴄᴋ ᴏᴜᴛ ᴏᴜʀ ꜰʀɪᴇɴᴅꜱʜɪᴘ ᴅᴀʏ ᴍᴇᴍᴏʀɪᴇꜱ!",

url:window.location.href

});

}else{

navigator.clipboard.writeText(window.location.href);

alert("🔗 ʟɪɴᴋ ᴄᴏᴘɪᴇᴅ!");

}

};


/* ===========================
   MUSIC
=========================== */

let musicPlaying=false;

musicToggle.onclick=()=>{

if(musicPlaying){

bgMusic.pause();

musicToggle.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';

musicPlaying=false;

}else{

bgMusic.play();

musicToggle.innerHTML='<i class="fa-solid fa-volume-high"></i>';

musicPlaying=true;

}

};

/* ===========================
   AUTO PLAY
=========================== */

startBtn.onclick=()=>{

showPage(memory);

if(!musicPlaying){

bgMusic.play();

musicPlaying=true;

musicToggle.innerHTML='<i class="fa-solid fa-volume-high"></i>';

}

};

/* ===========================
   MEMORY QUIZ
=========================== */

const quizData=[
{
question:"🏫 ᴏᴜʀ ꜱᴄʜᴏᴏʟ ɴᴀᴍᴇ?",
options:[
"ᴍᴏᴛʜᴇʀ ᴛᴇʀᴇꜱᴀ ᴘᴜʙʟɪᴄ ꜱᴄʜᴏᴏʟ",
"ꜱᴛ. xᴀᴠɪᴇʀ ꜱᴄʜᴏᴏʟ",
"ᴅᴀᴠ ᴘᴜʙʟɪᴄ ꜱᴄʜᴏᴏʟ",
"ᴋᴠꜱ"
],
answer:0
},
{
question:"🎓 ᴏᴜʀ ʙᴀᴛᴄʜ?",
options:[
"2024–2025",
"2025–2026",
"2023–2024",
"2026–2027"
],
answer:1
},
{
question:"👑 ᴏᴜʀ ɢʀᴏᴜᴘ ɴᴀᴍᴇ?",
options:[
"ᴛʜᴇ ʟᴇɢᴇɴᴅꜱ",
"ᴛʜᴇ ᴏɢ ʟᴇɢᴇɴᴅᴀᴀʀꜱ",
"ᴛʜᴇ ᴋɪɴɢꜱ",
"ʙᴇꜱᴛ ꜰʀɪᴇɴᴅꜱ"
],
answer:1
},
{
question:"📸 ᴡʜɪᴄʜ ᴘʜᴏᴛᴏ ɪꜱ ᴜꜱᴇᴅ?",
options:[
"ɢʀᴏᴜᴘ ᴘʜᴏᴛᴏ",
"ꜱᴇʟꜰɪᴇ",
"ᴘᴀꜱꜱᴘᴏʀᴛ ᴘʜᴏᴛᴏ",
"ʀᴀɴᴅᴏᴍ ɪᴍᴀɢᴇ"
],
answer:0
},
{
question:"💙 ᴛʜɪꜱ ᴡᴇʙꜱɪᴛᴇ ɪꜱ ᴍᴀᴅᴇ ꜰᴏʀ?",
options:[
"ᴛᴇᴀᴄʜᴇʀꜱ",
"ᴘᴀʀᴇɴᴛꜱ",
"ꜰʀɪᴇɴᴅꜱ",
"ɢᴜᴇꜱᴛꜱ"
],
answer:2
}
];

let currentQuestion=0;
let score=0;

const quizContainer=document.getElementById("quizContainer");
const quizScore=document.getElementById("quizScore");
const nextQuestion=document.getElementById("nextQuestion");
const prevQuestion=document.getElementById("prevQuestion");

function loadQuestion(){
nextQuestion.onclick=()=>{

if(currentQuestion<quizData.length-1){

currentQuestion++;

loadQuestion();

}

};

prevQuestion.onclick=()=>{

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

};

const q=quizData[currentQuestion];

quizContainer.innerHTML=`
<h3>${q.question}</h3>

${q.options.map((option,index)=>`

<button class="quizOption" onclick="checkAnswer(${index})">

${option}

</button>

`).join("")}

`;

}

function checkAnswer(index){

if(index===quizData[currentQuestion].answer){

score++;

}

currentQuestion++;

if(currentQuestion<quizData.length){

loadQuestion();

}else{

quizContainer.innerHTML=`
<h2>🎉 Qᴜɪᴢ ᴄᴏᴍᴘʟᴇᴛᴇ!</h2>
`;

quizScore.innerHTML=`
💙 ʏᴏᴜʀ ꜱᴄᴏʀᴇ : <b>${score} / ${quizData.length}</b>
`;

}

}

/* ===========================
   GIFT BOX
=========================== */

const giftBox=document.getElementById("giftBox");

giftBox.onclick=()=>{

giftBox.innerHTML="💖";

giftBox.style.transform="scale(1.2) rotate(15deg)";

setTimeout(()=>{

showPage(finalMessage);

startFireworks();

startConfetti();

startHearts();

},1200);

};

/* ===========================
   FLOATING HEARTS
=========================== */

function startHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["💙","❤️","💖","💜","💛"][Math.floor(Math.random()*5)];

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*3+4)+"s";

heart.style.fontSize=(Math.random()*20+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

},500);

}

/* ===========================
   TWINKLING STARS
=========================== */

function startStars(){

for(let i=0;i<80;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

star.style.animationDuration=(Math.random()*2+2)+"s";

document.body.appendChild(star);

}

}

startStars();

/* ===========================
   FIREWORKS
=========================== */

function startFireworks(){

for(let i=0;i<35;i++){

const firework=document.createElement("div");

firework.className="firework";

firework.style.left=Math.random()*100+"vw";

firework.style.top=Math.random()*80+"vh";

firework.style.background=`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(firework);

setTimeout(()=>{

firework.remove();

},1200);

}

}

/* ===========================
   CONFETTI
=========================== */

function startConfetti(){

for(let i=0;i<120;i++){

const confetti=document.createElement("div");

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.animationDelay=Math.random()*2+"s";

confetti.style.background=`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},5000);

}

}

/* ===========================
   PAGE TRANSITION
=========================== */

pages.forEach(page=>{

page.style.opacity="0";

page.style.transition=".5s";

});

function showPage(page){

pages.forEach(p=>{

p.classList.add("hidden");

p.style.opacity="0";

});

page.classList.remove("hidden");

setTimeout(()=>{

page.style.opacity="1";

},50);

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/* ===========================
   IMAGE ZOOM
=========================== */

document.querySelectorAll(".gallery-img").forEach(img=>{

img.onclick=()=>{

img.classList.toggle("zoom");

};

});

/* ===========================
   END
=========================== */

console.log("💙 ʜᴀᴘᴘʏ ꜰʀɪᴇɴᴅꜱʜɪᴘ ᴅᴀʏ");
console.log("👑 ᴛʜᴇ ᴏɢ ʟᴇɢᴇɴᴅᴀᴀʀꜱ");
console.log("🚀 ᴡᴇʙꜱɪᴛᴇ ʟᴏᴀᴅᴇᴅ ꜱᴜᴄᴄᴇꜱꜱꜰᴜʟʟʏ");

/* ===== LIGHTBOX ===== */

const lightbox=document.getElementById("lightbox");

const galleryPhotos=[
"images/group.jpg",
"images/group2.jpg",
"images/group3.jpg",
"images/group4.jpg",
"images/group5.jpg"
];

let currentPhoto=0;

const galleryImages=document.querySelectorAll(".gallery-img");

console.log(galleryImages.length);

galleryImages.forEach((img,index)=>{

img.onclick=function(){

currentPhoto=index;

galleryImage.src=galleryPhotos[currentPhoto];

lightbox.style.display="flex";

};

});

nextImg.onclick=()=>{

currentPhoto=(currentPhoto+1)%galleryPhotos.length;

galleryImage.src=galleryPhotos[currentPhoto];

};

prevImg.onclick=()=>{

currentPhoto=(currentPhoto-1+galleryPhotos.length)%galleryPhotos.length;

galleryImage.src=galleryPhotos[currentPhoto];

};

closeLightbox.onclick=()=>{

lightbox.style.display="none";

};

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

};

console.log("Gallery Images:", document.querySelectorAll(".gallery-img").length);
