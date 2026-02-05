/* ========================================
   CONFIGURATION GLOBALE
   ======================================== */

// Messages pour le voyage émotionnel (ÉTAPE 2)
const emotionMessages = [
    "Depuis que tu es là…",
    "Tout semble plus simple.",
    "Les sourires sont plus vrais.",
    "Et le cœur… un peu plus fou.",
    "Chaque jour devient une raison de sourire.",
    "Tu es cette étincelle qui illumine tout."
];

// Messages pour le bouton NON
const noMessages = [
    "Tu es sûre ? 😅",
    "Réfléchis encore…",
    "Mon cœur ne va pas survivre 💔",
    "Allez, fais pas ça… 🥺",
    "Tu veux vraiment briser mon cœur ? 😢",
    "Dernier avertissement ! 💕"
];

// Variables d'état
let currentScreen = 1;
let userName = "";
let noClickCount = 0;

/* ========================================
   INITIALISATION AU CHARGEMENT
   ======================================== */
document.addEventListener('DOMContentLoaded', () => {
    initHearts();
    startScreen1();
    setupEventListeners();
});

/* ========================================
   CRÉATION DES CŒURS EN ARRIÈRE-PLAN
   ======================================== */
function initHearts() {
    const container = document.getElementById('heartsContainer');
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        createHeart(container, i);
    }
}

function createHeart(container, index) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = (index * 0.5) + 's';
    heart.style.fontSize = (15 + Math.random() * 15) + 'px';
    container.appendChild(heart);
}

/* ========================================
   GESTION DES ÉVÉNEMENTS
   ======================================== */
function setupEventListeners() {
    // Bouton écran 1
    document.getElementById('btn1').addEventListener('click', () => {
        goToScreen(2);
        startScreen2();
    });
    
    // Bouton écran 2
    document.getElementById('btn2').addEventListener('click', () => {
        goToScreen(3);
        startScreen3();
    });
    
    // Validation du prénom (écran 3)
    document.getElementById('btnValidate').addEventListener('click', validateName);
    document.getElementById('nameInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') validateName();
    });
    
    // Boutons OUI et NON (écran 4)
    document.getElementById('btnYes').addEventListener('click', handleYes);
    
    const btnNo = document.getElementById('btnNo');
    btnNo.addEventListener('click', handleNoClick);
    btnNo.addEventListener('mouseover', handleNoHover);
    btnNo.addEventListener('mouseenter', handleNoHover);
    
    // Bouton recommencer (écran 5)
    document.getElementById('btnRestart').addEventListener('click', restartExperience);
}

/* ========================================
   NAVIGATION ENTRE LES ÉCRANS
   ======================================== */
function goToScreen(screenNumber) {
    // Masquer tous les écrans
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Afficher l'écran cible
    setTimeout(() => {
        document.getElementById(`screen${screenNumber}`).classList.add('active');
        currentScreen = screenNumber;
    }, 300);
}

/* ========================================
   ÉTAPE 1 : ÉCRAN D'ACCUEIL
   ======================================== */
function startScreen1() {
    const text = "Hey toi…\nJ'ai quelque chose d'important à te montrer.";
    const typewriterElement = document.getElementById('typewriterText');
    const btn = document.getElementById('btn1');
    
    typeWriter(typewriterElement, text, 0, 80, () => {
        // Une fois le texte terminé, afficher le bouton
        typewriterElement.classList.add('finished');
        setTimeout(() => {
            btn.classList.remove('hidden');
        }, 500);
    });
}

/* ========================================
   EFFET MACHINE À ÉCRIRE
   ======================================== */
function typeWriter(element, text, index, speed, callback) {
    if (index < text.length) {
        element.textContent = text.substring(0, index + 1);
        setTimeout(() => {
            typeWriter(element, text, index + 1, speed, callback);
        }, speed);
    } else {
        if (callback) callback();
    }
}

/* ========================================
   ÉTAPE 2 : VOYAGE ÉMOTIONNEL
   ======================================== */
function startScreen2() {
    const emotionText = document.getElementById('emotionText');
    const btn = document.getElementById('btn2');
    let currentMessageIndex = 0;
    
    function showNextMessage() {
        if (currentMessageIndex < emotionMessages.length) {
            // Afficher le message avec animation
            emotionText.textContent = emotionMessages[currentMessageIndex];
            emotionText.style.animation = 'none';
            
            // Forcer le reflow pour relancer l'animation
            setTimeout(() => {
                emotionText.style.animation = 'fadeZoom 1s ease';
            }, 10);
            
            // Changer la couleur du fond progressivement
            changeBgGradient(currentMessageIndex);
            
            currentMessageIndex++;
            
            // Passer au message suivant après 2.5 secondes
            setTimeout(showNextMessage, 2500);
        } else {
            // Tous les messages affichés, montrer le bouton
            setTimeout(() => {
                btn.classList.remove('hidden');
            }, 1000);
        }
    }
    
    showNextMessage();
}

function changeBgGradient(index) {
    const gradients = [
        'linear-gradient(135deg, #ff4d6d 0%, #c9184a 50%, #800f2f 100%)',
        'linear-gradient(135deg, #ff758f 0%, #ff4d6d 50%, #c9184a 100%)',
        'linear-gradient(135deg, #c9184a 0%, #a4133c 50%, #800f2f 100%)',
        'linear-gradient(135deg, #ff4d6d 0%, #ff006e 50%, #c9184a 100%)',
        'linear-gradient(135deg, #ff758f 0%, #ff4d6d 50%, #ff006e 100%)',
        'linear-gradient(135deg, #ffccd5 0%, #ff758f 50%, #ff4d6d 100%)'
    ];
    
    document.body.style.background = gradients[index % gradients.length];
}

/* ========================================
   ÉTAPE 3 : MOMENT INTIME
   ======================================== */
function startScreen3() {
    // Animation d'entrée déjà gérée par CSS
}

function validateName() {
    const input = document.getElementById('nameInput');
    const name = input.value.trim();
    
    if (name.length === 0) {
        // Animation de secousse si le champ est vide
        input.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
        return;
    }
    
    userName = name;
    
    // Afficher le message personnalisé
    const personalizedText = document.getElementById('personalizedText');
    personalizedText.innerHTML = `Alors <strong>${userName}</strong>… j'ai une question pour toi.`;
    personalizedText.classList.remove('hidden');
    
    // Masquer le formulaire et passer à l'écran suivant après un délai
    setTimeout(() => {
        goToScreen(4);
        startScreen4();
    }, 3000);
}

/* ========================================
   ÉTAPE 4 : LA QUESTION FINALE
   ======================================== */
function startScreen4() {
    noClickCount = 0;
    document.getElementById('noMessage').textContent = '';
}

function handleYes() {
    goToScreen(5);
    startScreen5();
}

function handleNoClick(e) {
    e.preventDefault();
    noClickCount++;
    
    // Afficher un message aléatoire
    const message = noMessages[Math.min(noClickCount - 1, noMessages.length - 1)];
    document.getElementById('noMessage').textContent = message;
    
    // Faire vibrer le bouton
    const btnNo = document.getElementById('btnNo');
    btnNo.classList.add('escaping');
    setTimeout(() => {
        btnNo.classList.remove('escaping');
    }, 300);
    
    // Rétrécir progressivement le bouton
    const newSize = Math.max(0.5, 1 - (noClickCount * 0.15));
    btnNo.style.transform = `scale(${newSize})`;
}

function handleNoHover(e) {
    const btnNo = document.getElementById('btnNo');
    
    // Calculer une nouvelle position aléatoire
    const container = btnNo.parentElement;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    // Limites pour que le bouton reste visible
    const maxX = containerRect.width - btnRect.width - 20;
    const maxY = containerRect.height - btnRect.height - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Déplacer le bouton
    btnNo.style.position = 'absolute';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
    
    // Afficher un message
    if (noClickCount < noMessages.length) {
        document.getElementById('noMessage').textContent = noMessages[noClickCount];
        noClickCount++;
    }
}

/* ========================================
   ÉTAPE 5 : CÉLÉBRATION
   ======================================== */
function startScreen5() {
    createConfetti();
    createHeartExplosion();
    
    // Changer le fond pour quelque chose de plus lumineux
    document.body.style.background = 'linear-gradient(135deg, #ffccd5 0%, #ff758f 50%, #ff4d6d 100%)';
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = getRandomColor();
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            container.appendChild(confetti);
            
            // Supprimer après l'animation
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

function createHeartExplosion() {
    const container = document.getElementById('confettiContainer');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-explosion';
            heart.textContent = ['❤️', '💖', '💕', '💗', '💓'][Math.floor(Math.random() * 5)];
            heart.style.left = '50%';
            heart.style.top = '50%';
            
            // Calculer une direction aléatoire
            const angle = (Math.PI * 2 * i) / heartCount;
            const distance = 200 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            
            container.appendChild(heart);
            
            // Supprimer après l'animation
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
}

function getRandomColor() {
    const colors = ['#ff4d6d', '#ff758f', '#ffccd5', '#c9184a', '#ffffff'];
    return colors[Math.floor(Math.random() * colors.length)];
}

/* ========================================
   RECOMMENCER L'EXPÉRIENCE
   ======================================== */
function restartExperience() {
    // Réinitialiser les variables
    currentScreen = 1;
    userName = "";
    noClickCount = 0;
    
    // Réinitialiser le fond
    document.body.style.background = '';
    
    // Réinitialiser le champ de saisie
    document.getElementById('nameInput').value = '';
    document.getElementById('personalizedText').classList.add('hidden');
    document.getElementById('noMessage').textContent = '';
    
    // Réinitialiser le bouton NON
    const btnNo = document.getElementById('btnNo');
    btnNo.style.position = '';
    btnNo.style.left = '';
    btnNo.style.top = '';
    btnNo.style.transform = '';
    
    // Nettoyer les confettis
    document.getElementById('confettiContainer').innerHTML = '';
    
    // Masquer tous les boutons pour les réafficher progressivement
    document.querySelectorAll('.btn').forEach(btn => {
        btn.classList.add('hidden');
    });
    
    // Retourner à l'écran 1
    goToScreen(1);
    
    // Recommencer l'animation
    setTimeout(() => {
        startScreen1();
    }, 500);
}

/* ========================================
   UTILITAIRES
   ======================================== */

// Empêcher le clic droit et le menu contextuel (optionnel, pour l'immersion)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Ajouter une animation au survol des inputs
document.querySelectorAll('input, button').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = 'none';
    });
});
