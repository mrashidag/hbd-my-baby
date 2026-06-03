const text = `
(Baca pelan pelan ya sayang, jangan buru buru, biar semua kata-kata yang aku tulis ini bisa sampai ke hati dengan baik 😁)

Happy Birthday, Sayang ❤️

Hari ini adalah hari spesial, karena hari ini adalah hari lahirnya seseorang yang begitu berarti buat aku.

Aku mau bilang terima kasih. Terima kasih banyak karena sudah hadir di hidupku, terima kasih karena sudah menjadi diri sendiri, dan terima kasih untuk semua cerita, tawa, perhatian, support, serta waktu yang sudah kita lewati bersama sampai hari ini.

Aku tahu mungkin nggak semua hari yang kita lewati berjalan sempurna. Ada hari yang menyenangkan, ada juga hari yang melelahkan. Tapi aku harap di umur yang baru ini, kamu bisa lebih banyak tersenyum, lebih banyak bahagia, dan lebih banyak mendapatkan hal-hal baik yang memang pantas kamu dapatkan.

Harapan aku semoga semua mimpi dan tujuan yang sedang baby perjuangkan satu per satu bisa tercapai. Semoga kesehatan selalu menyertai, semoga langkahmu selalu dipermudah, dan semoga baby dikelilingi oleh orang-orang yang benar-benar sayang dan peduli sama baby sayang.

Aku juga berharap, apa pun yang nanti akan kita hadapi ke depannya, kita masih bisa terus berbagi cerita, saling mendukung, dan menciptakan lebih banyak kenangan indah bersama.

Aku minta maaf kalau selama ini ada kata-kata atau sikapku yang mungkin pernah menyakiti perasaanmu. Aku nggak pernah bermaksud untuk itu, dan aku berjanji akan terus berusaha menjadi pribadi yang terbaik buat kamu.

Sekali lagi, selamat ulang tahun ya, sayang. Jangan lupa untuk selalu bangga sama diri sendiri, karena sejauh ini kamu sudah melakukan banyak hal hebat.

Terima kasih sudah menjadi bagian yang sangat berarti dalam hidupku.

Semoga hari ini dan hari-hari berikutnya dipenuhi kebahagiaan yang nggak ada habisnya. 💖

Your Lovely Man,
MRAG 🤍🖤🩷

(Ditunggu di Bandung ya sayang! biar kita bisa rayain bareng-bareng. 😁😁)
`;

const giftBtn =
document.getElementById("openGiftBtn");

const musicBtn =
document.getElementById("musicBtn");

const music =
document.getElementById("bgMusic");

const surpriseBtn =
document.getElementById("surpriseBtn");

let musicPlaying = false;

giftBtn.addEventListener("click",()=>{

    if (!musicPlaying) {
        music.play();
        musicPlaying = true;
        musicBtn.innerHTML = "⏸️";
    }

    document
    .getElementById("letterSection")
    .scrollIntoView({
        behavior:"smooth"
    });

    typeText();

});

function typeText(){

    const target =
    document.getElementById("typingText");

    if(target.innerHTML !== "")
        return;

    let i=0;

    const interval =
    setInterval(()=>{

        target.innerHTML +=
        text.charAt(i);

        i++;

        if(i>=text.length)
            clearInterval(interval);

    },40);

}

musicBtn.addEventListener("click",()=>{

    if(!musicPlaying){

        music.play();

        musicBtn.innerHTML="⏸️";

        musicPlaying=true;

    }else{

        music.pause();

        musicBtn.innerHTML="🎵";

        musicPlaying=false;
    }

});

surpriseBtn.addEventListener("click",()=>{

    for(let i=0;i<120;i++){

        const heart =
        document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML="💖";

        heart.style.left =
        Math.random()*100+"%";

        heart.style.fontSize =
        (Math.random()*20+15)+"px";

        heart.style.animationDuration =
        (Math.random()*3+2)+"s";

        document
        .getElementById("hearts")
        .appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);
    }

});

const modal = document.getElementById("surpriseModal");
const closeBtn = document.querySelector(".close-modal");

surpriseBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    createConfetti();
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

setInterval(()=>{

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="💕";

    heart.style.left =
    Math.random()*100+"%";

    heart.style.fontSize =
    (Math.random()*15+15)+"px";

    heart.style.animationDuration =
    (Math.random()*5+5)+"s";

    document
    .getElementById("hearts")
    .appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

},500);