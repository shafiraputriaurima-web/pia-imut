const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const notif = document.getElementById("notif-pesan");
const slideKertas = document.getElementById("slide-kertas");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const myAudio = document.getElementById("valentine-music");
const vinylRecord = document.querySelector(".vinyl");
const btnBack = document.getElementById("btn-back");
const btnReset = document.getElementById("btn-reset");
const finalText = document.getElementById("final-text");

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    btnBack.style.display = "block";
});

yesBtn.addEventListener("click", () => {
    document.getElementById("letter-title").style.display = "none";
    document.getElementById("letter-cat").src = "cat_dance.gif";
    document.getElementById("letter-buttons").style.display = "none";
    finalText.style.display = "block";
    notif.style.display = "block";
});

notif.addEventListener("click", () => {
    letter.style.display = "none";
    notif.style.display = "none";
    slideKertas.style.display = "flex";
    btnReset.style.display = "block"; 
    
    if (myAudio.paused) {
        myAudio.play();
        vinylRecord.classList.add("spinning");
    }
});

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

btnBack.addEventListener("click", () => {
    if (slideKertas.style.display === "flex") {
        slideKertas.style.display = "none";
        letter.style.display = "flex";
        notif.style.display = "block";
        btnReset.style.display = "none";
    } else if (finalText.style.display === "block") {
        finalText.style.display = "none";
        document.getElementById("letter-title").style.display = "block";
        document.getElementById("letter-cat").src = "cat_heart.gif";
        document.getElementById("letter-buttons").style.display = "flex";
        notif.style.display = "none";
    } else {
        letter.style.display = "none";
        envelope.style.display = "block";
        btnBack.style.display = "none";
    }
});

btnReset.addEventListener("click", () => {
    location.reload();
});

document.getElementById("music-control").addEventListener("click", () => {
    if (myAudio.paused) {
        myAudio.play();
        vinylRecord.classList.add("spinning");
    } else {
        myAudio.pause();
        vinylRecord.classList.remove("spinning");
    }
});