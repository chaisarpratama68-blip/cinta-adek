// Membuat hati mengambang
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-float');
        heart.innerHTML = getRandomHeart();
        
        // Posisi acak
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Animasi dengan delay acak
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        
        // Ukuran acak
        heart.style.fontSize = (Math.random() * 10 + 20) + 'px';
        
        heartsContainer.appendChild(heart);
    }
}

// Mendapatkan hati acak dengan berbagai emoji hati
function getRandomHeart() {
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '💞', '💝', '💘'];
    return hearts[Math.floor(Math.random() * hearts.length)];
}

// Efek saat tombol ciuman diklik
document.getElementById('loveButton').addEventListener('click', function() {
    createHeartsEffect('😘', 15);
    showMessage('Ciuman virtual telah dikirim! 💋 muahhh hehehehhee, masss selaluuu sayangg samaa adekkkk');
    animateButton(this);
});

// Efek saat tombol pelukan diklik
document.getElementById('hugButton').addEventListener('click', function() {
    createHeartsEffect('🤗', 10);
    showMessage('Pelukan hangat telah dikirim! 🫂 masss selaluuu adaaa buattt adekkkk');
    animateButton(this);
});

// Efek saat tombol bunga diklik
document.getElementById('flowerButton').addEventListener('click', function() {
    createHeartsEffect('💐', 12);
    showMessage('Bunga indah telah dikirim! 🌸 adekkk kokkkk cantkkk bangettt sihhhh');
    animateButton(this);
});

// Animasi tombol saat diklik
function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// Efek visual saat tombol diklik
function createHeartsEffect(emoji, count) {
    const buttons = document.querySelectorAll('.love-button');
    const rect = buttons[0].getBoundingClientRect();
    
    for (let i = 0; i < count; i++) {
        const element = document.createElement('div');
        element.innerHTML = emoji;
        element.style.position = 'fixed';
        element.style.left = (rect.left + rect.width / 2) + 'px';
        element.style.top = (rect.top + rect.height / 2) + 'px';
        element.style.fontSize = '25px';
        element.style.pointerEvents = 'none';
        element.style.zIndex = '9999';
        
        // Nilai acak untuk animasi
        const explodeX = Math.random() * 200 - 100;
        const explodeY = Math.random() * -150 - 50;
        element.style.setProperty('--explode-x', `${explodeX}px`);
        element.style.setProperty('--explode-y', `${explodeY}px`);
        
        element.style.animation = `heartExplode 1.5s ease-out forwards`;
        
        document.body.appendChild(element);
        
        // Hapus elemen setelah animasi selesai
        setTimeout(() => {
            if (document.body.contains(element)) {
                document.body.removeChild(element);
            }
        }, 1500);
    }
}

// Menampilkan pesan
function showMessage(text) {
    // Buat elemen pesan
    const messageEl = document.createElement('div');
    messageEl.textContent = text;
    messageEl.style.position = 'fixed';
    messageEl.style.top = '50%';
    messageEl.style.left = '50%';
    messageEl.style.transform = 'translate(-50%, -50%)';
    messageEl.style.background = 'rgba(255, 255, 255, 0.95)';
    messageEl.style.padding = '20px 30px';
    messageEl.style.borderRadius = '15px';
    messageEl.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    messageEl.style.zIndex = '10000';
    messageEl.style.fontSize = '1.2rem';
    messageEl.style.color = '#d44d80';
    messageEl.style.border = '3px solid #ffb6c1';
    messageEl.style.textAlign = 'center';
    messageEl.style.fontWeight = 'bold';
    
    document.body.appendChild(messageEl);
    
    // Hapus pesan setelah 2 detik
    setTimeout(() => {
        if (document.body.contains(messageEl)) {
            document.body.removeChild(messageEl);
        }
    }, 2000);
}

// Animasi untuk foto
function setupPhotoAnimation() {
    const photoFrame = document.querySelector('.photo-frame');
    
    photoFrame.addEventListener('mouseenter', function() {
        this.style.animation = 'float 3s ease-in-out infinite, heartbeat 1.5s infinite';
    });
    
    photoFrame.addEventListener('mouseleave', function() {
        this.style.animation = 'float 6s ease-in-out infinite';
    });
}

// Inisialisasi
window.onload = function() {
    createFloatingHearts();
    setupPhotoAnimation();
    
    // Animasi tambahan untuk hewan lucu
    const animals = document.querySelectorAll('.animal');
    animals.forEach((animal, index) => {
        animal.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Animasi untuk memory items
    const memoryItems = document.querySelectorAll('.memory-item');
    memoryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.3}s`;
        item.style.animation = 'slideUp 1s ease forwards';
        item.style.opacity = '0';
    });
};