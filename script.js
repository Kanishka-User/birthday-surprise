const bgMusic=document.getElementById("bgmusic");

const slides=[
{images:["media/pic1.jpg","media/pic2.jpg"],song:"media/song1.mp3",page:"slide1",imgId:"img1",audioId:"audio1"},
{images:["media/pic3.jpg","media/pic4.jpg"],song:"media/song2.mp3",page:"slide2",imgId:"img2",audioId:"audio2"},
{images:["media/pic5.jpg","media/pic6.jpg"],song:"media/song3.mp3",page:"slide3",imgId:"img3",audioId:"audio3"}
];

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function startExperience(){
bgMusic.play();
setTimeout(()=>{
bgMusic.pause();
runSlide(0);
},1500);
}

function runSlide(index){
if(index>=slides.length){
bgMusic.play();
showPage("note1");
typeText("text1","You are my everything 💖 I am truly sorry if I hurt you 🥺💕","btn1");
return;
}

let slide=slides[index];
showPage(slide.page);

let img=document.getElementById(slide.imgId);
let audio=document.getElementById(slide.audioId);

audio.src=slide.song;
audio.play();

img.src=slide.images[0];
setTimeout(()=>{img.src=slide.images[1];},15000);

setTimeout(()=>{
audio.pause();
runSlide(index+1);
},30000);
}

function typeText(id,text,btn){
let i=0;
let el=document.getElementById(id);
el.innerHTML="";
let timer=setInterval(()=>{
el.innerHTML+=text.charAt(i);
i++;
if(i>=text.length){
clearInterval(timer);
if(btn)document.getElementById(btn).classList.remove("hidden");
}
},45);
}

function goToNote2(){
showPage("note2");
typeText("text2","I regret messing up your day 😔 You deserve the best version of me 💞","btn2");
}

function goToFinal(){
showPage("final");
typeText("text3","Can you forgive me? 🥺💗 I promise to listen to every wish of yours and make it magical... including your upcoming 30th, 40th and even 50th birthday ✨💕 💐","loveBtn");
}

function showLoveExplosion(){
showPage("lovePage");

for(let i=0;i<80;i++){
let heart=document.createElement("div");
heart.classList.add("heart");
heart.style.left=Math.random()*100+"%";
heart.style.top=Math.random()*100+"%";
heart.style.animationDuration="3s";
document.querySelector(".heart-container").appendChild(heart);
setTimeout(()=>heart.remove(),3000);
}
}

setInterval(()=>{
let heart=document.createElement("div");
heart.classList.add("heart");
heart.style.left=Math.random()*100+"%";
heart.style.top=Math.random()*100+"%";
document.querySelector(".heart-container").appendChild(heart);
setTimeout(()=>heart.remove(),7000);
},600);