
function fadeInAudio(audioElement, duration = 3000) {
    audioElement.volume = 0;       // volume initial à 0
    audioElement.play();           // démarre la lecture

    const step = 0.05;             // incrément du volume
    const intervalTime = duration * step; // intervalle de mise à jour

    const fadeInterval = setInterval(() => {
        if (audioElement.volume < 1) {
            audioElement.volume = Math.min(audioElement.volume + step, 1);
        } else {
            clearInterval(fadeInterval); // stop quand volume atteint 1
        }
    }, intervalTime);
}


$(document).ready(function () {

    let envelopeOpened = false;
    let fireworksStarted = false;

    $('.valentines').on('click', function () {
        if (!envelopeOpened) {
            $(this).addClass('open').removeClass('closed');
            envelopeOpened = true;

            // Jouer le son de déchirure
        document.getElementById('tear-sound').play();
        }
    });

    
    $('.card').on('click', function (e) {
        e.stopPropagation();

        // Baisser le z-index de l'enveloppe
    $('.container').css('z-index', 0);
    
        $('#happy, #newyear').fadeIn(1500);

        // Jouer la musique
    const music = document.getElementById('music');
    fadeInAudio(music, 3000); // 3 secondes pour atteindre le volume max
    music.volume = 0.5;
    music.loop = true
    music.play();

    // Jouer la musique
    const fireworksAudio = document.getElementById('fireworksAudio');
    fadeInAudio(fireworksAudio, 3000); // 3 secondes pour atteindre le volume max
    fireworksAudio.volume = 1;
    fireworksAudio.play();

        if (!fireworksStarted) {
            $('body').fireworks({
                sound: false,
                opacity: 0.8,
                width: '100%',
                height: '100%'
            });
            fireworksStarted = true;
        }
    });

});

const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

const stars = [];
const numStars = 150; // nombre d'étoiles

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1, // rayon de l'étoile
        alpha: Math.random(),
        delta: Math.random() * 0.02 + 0.005 // vitesse du scintillement
    });
}

function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();
        s.alpha += s.delta;
        if (s.alpha > 1 || s.alpha < 0) s.delta = -s.delta; // inverse le sens du scintillement
    }
    requestAnimationFrame(draw);
}

draw();

// adapter le canvas au redimensionnement
window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
});

