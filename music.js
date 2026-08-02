/* ===========================
   BACKGROUND MUSIC
=========================== */

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicToggle");

let isPlaying=false;

/* ===========================
   PLAY MUSIC
=========================== */

function playMusic(){

music.play()
.then(()=>{

isPlaying=true;

musicBtn.innerHTML='<i class="fa-solid fa-volume-high"></i>';

})
.catch(()=>{

console.log("Autoplay Blocked");

});

}

/* ===========================
   PAUSE MUSIC
=========================== */

function pauseMusic(){

music.pause();

isPlaying=false;

musicBtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';

}

/* ===========================
   TOGGLE MUSIC
=========================== */

musicBtn.addEventListener("click",()=>{

if(isPlaying){

pauseMusic();

}else{

playMusic();

}

});

/* ===========================
   FIRST CLICK AUTOPLAY
=========================== */

document.addEventListener("click",()=>{

if(!isPlaying){

playMusic();

}

},{once:true});

/* ===========================
   LOOP
=========================== */

music.loop=true;

music.volume=0.5;

/* ===========================
   PAGE VISIBILITY
=========================== */

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

music.pause();

}else if(isPlaying){

music.play();

}

});

/* ===========================
   FADE IN
=========================== */

function fadeIn(){

music.volume=0;

playMusic();

let volume=0;

const interval=setInterval(()=>{

volume+=0.05;

if(volume>=0.5){

volume=0.5;

clearInterval(interval);

}

music.volume=volume;

},200);

}

/* ===========================
   FADE OUT
=========================== */

function fadeOut(){

let volume=music.volume;

const interval=setInterval(()=>{

volume-=0.05;

if(volume<=0){

volume=0;

music.pause();

clearInterval(interval);

}

music.volume=volume;

},200);

}

/* ===========================
   KEYBOARD SHORTCUT
=========================== */

document.addEventListener("keydown",e=>{

if(e.key==="m"||e.key==="M"){

if(isPlaying){

pauseMusic();

}else{

playMusic();

}

}

});

/* ===========================
   END
=========================== */

console.log("🎵 Music System Loaded");
