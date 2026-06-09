/* =========================
   PAGE SYSTEM
========================= */

const pages = document.querySelectorAll(".page");

let currentPage = 0;
let typingStarted = false;

function nextPage(){

    pages[currentPage].classList.remove("active");

    currentPage++;

    if(currentPage >= pages.length){
        currentPage = pages.length - 1;
    }

    pages[currentPage].classList.add("active");

    updateProgress();

    // Page Surat
    if(currentPage === 5){
        startTyping();
    }

    // Final Page
    if(currentPage === 7){
        launchConfetti();
    }
}

function correctAnswer(){

    alert("Jawaban benar 💙");

    nextPage();
}

function wrongAnswer(){

    alert("Hehe salah 😝");
}

/* =========================
   PROGRESS BAR
========================= */

function updateProgress(){

    const progress =
    (currentPage / (pages.length - 1)) * 100;

    document
    .getElementById("progressBar")
    .style.width =
    progress + "%";
}

/* =========================
   LOADER
========================= */

window.onload = () => {

    setTimeout(() => {

        document
        .getElementById("loader")
        .style.display = "none";

    },3000);

};

/* =========================
   CURSOR GLOW
========================= */

const glow =
document.querySelector(".cursor-glow");

document.addEventListener(
"mousemove",
(e)=>{

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});

/* =========================
   SURAT KONITA 💙
========================= */

const letterText = `

Selamat ulang tahun ya sayang 💙

Hari ini adalah hari spesial kamu.

Dan jujur saja,
aku cukup lama mikir tentang
apa yang ingin aku berikan untuk kamu.

Aku sadar mungkin aku tidak selalu bisa
memberikan hadiah yang mewah.

Tapi aku tetap ingin memberikan sesuatu
yang dibuat khusus untuk kamu.

Karena kamu memang spesial.

Aku bersyukur pernah mengenal kamu.

Aku bersyukur bisa mendengar cerita-cerita kamu.

Aku bersyukur bisa mengenal versi kamu
yang mungkin tidak semua orang tahu.

Terima kasih ya sayang.

Terima kasih karena sudah hadir.

Terima kasih karena sudah bertahan.

Terima kasih karena sudah menjadi bagian
dari hari-hari aku.

Kalau suatu saat nanti
kamu merasa capek,

merasa sedih,

atau merasa dunia sedang berat,

aku harap kamu ingat satu hal.

Kamu tidak harus selalu kuat sendirian.

Dan akan selalu ada seseorang
yang ingin melihat kamu bahagia.

Aku.

Aku selalu berharap kamu sehat.

Aku selalu berharap kamu tersenyum.

Aku selalu berharap semua hal baik
datang menghampiri kamu.

Karena kamu pantas mendapatkannya.

Di usia yang baru ini,

semoga semua impianmu
perlahan menjadi kenyataan.

Semoga semua harapanmu
menemukan jalannya.

Semoga semua doa-doamu
sampai pada waktu terbaiknya.

Dan semoga senyum kamu
tetap menjadi bagian dari setiap harimu.

Selamat ulang tahun ya sayang 💙

Happy Birthday Konita 💙

`;

function startTyping(){

    if(typingStarted) return;

    typingStarted = true;

    const target =
    document.getElementById("letter");

    let i = 0;

    const typing = setInterval(()=>{

        target.innerHTML +=
        letterText.charAt(i);

        i++;

        if(i >= letterText.length){

            clearInterval(typing);
        }

    },30);
}

/* =========================
   STARS
========================= */

const stars =
document.getElementById("stars");

for(let i=0;i<180;i++){

    const star =
    document.createElement("div");

    star.classList.add("star");

    star.style.left =
    Math.random()*100 + "%";

    star.style.top =
    Math.random()*100 + "%";

    star.style.animationDelay =
    Math.random()*5 + "s";

    stars.appendChild(star);
}

/* =========================
   FLOATING HEARTS
========================= */

setInterval(()=>{

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💙";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (18 + Math.random()*25) + "px";

    document
    .getElementById("hearts")
    .appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

},500);

/* =========================
   CONFETTI
========================= */

function launchConfetti(){

    for(let i=0;i<180;i++){

        const conf =
        document.createElement("div");

        conf.style.position = "fixed";

        conf.style.width = "8px";
        conf.style.height = "8px";

        conf.style.left =
        Math.random()*100 + "vw";

        conf.style.top = "-20px";

        conf.style.zIndex = "999";

        conf.style.borderRadius = "50%";

        conf.style.background =
        `hsl(${200 + Math.random()*40},100%,70%)`;

        document.body.appendChild(conf);

        const duration =
        3000 + Math.random()*3000;

        conf.animate(

            [
                {
                    transform:"translateY(0)"
                },
                {
                    transform:
                    `translateY(${window.innerHeight+150}px) rotate(720deg)`
                }
            ],

            {
                duration:duration
            }

        );

        setTimeout(()=>{

            conf.remove();

        },duration);
    }
}

/* =========================
   FIREWORKS
========================= */

function createFirework(){

    const firework =
    document.createElement("div");

    firework.innerHTML = "✨";

    firework.style.position = "fixed";

    firework.style.left =
    Math.random()*100 + "vw";

    firework.style.top =
    Math.random()*70 + "vh";

    firework.style.fontSize = "32px";

    firework.style.pointerEvents = "none";

    firework.style.zIndex = "998";

    document.body.appendChild(firework);

    firework.animate(

        [
            {
                transform:"scale(0)",
                opacity:1
            },
            {
                transform:"scale(4)",
                opacity:0
            }
        ],

        {
            duration:1200
        }

    );

    setTimeout(()=>{

        firework.remove();

    },1200);
}

setInterval(()=>{

    if(currentPage === 7){

        createFirework();

    }

},500);