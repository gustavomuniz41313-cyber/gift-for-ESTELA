// Data do aniversário: 15 de Junho de 2026
// Nota: No JavaScript, os meses começam em 0 (Janeiro = 0, Junho = 5)
const birthdayDate = new Date(2026, 5, 15, 0, 0, 0).getTime();

function updateTimer() {
    const now = new Date().getTime();
    const diff = birthdayDate - now;

    // Se a data já passou
    if (diff < 0) {
        document.querySelector('.counter-section').innerHTML = "<h2>🎉 Feliz Aniversário, meu amor! 🎂</h2>";

        // Efeito especial ao zerar: abre o modal do "bolo mágico"
        const cakeModal = document.getElementById('cakeModal');
        if (cakeModal) {
            cakeModal.classList.add('active');

            // Reforça as animações do bolo (se existirem na init do modal)
            const sparkles = document.getElementById('sparkles');
            if (sparkles) {
                sparkles.innerHTML = '';
            }

            // Scroll suave para dar destaque (funciona bem em mobile)
            try {
                cakeModal.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch (e) {}
        }
        return;
    }

    // Cálculos de tempo
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Atualiza os elementos na tela
    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
}

// Atualiza a cada 1 segundo
setInterval(updateTimer, 1000);
updateTimer();

/* Chuva de Corações */
(function createHeartRain() {
    const canvas = document.getElementById('heartRain');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const hearts = [];
    const heartEmojis = ['❤️', '💖', '💕', '💗', '💓', '💝'];

    for (let i = 0; i < 40; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 20 + 12,
            speed: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
            sway: (Math.random() - 0.5) * 1.5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(heart => {
            heart.x += heart.sway;
            heart.y += heart.speed;

            ctx.save();
            ctx.globalAlpha = heart.opacity;
            ctx.font = `${heart.size}px Arial`;
            ctx.fillText(heart.emoji, heart.x, heart.y);
            ctx.restore();

            if (heart.y > canvas.height + 50) {
                heart.y = -50;
                heart.x = Math.random() * canvas.width;
            }
            if (heart.x < -50) heart.x = canvas.width + 50;
            if (heart.x > canvas.width + 50) heart.x = -50;
        });
        requestAnimationFrame(animate);
    }
    animate();
})();

/* ===== ANIMAÇÃO DO BOLO MÁGICO ===== */
(function initCakeMagic() {
    const footerHeart = document.getElementById('footer-heart');
    const cakeModal = document.getElementById('cakeModal');
    const closeCakeModal = document.getElementById('closeCakeModal');
    const sparklesContainer = document.getElementById('sparkles');
    const loveLetter = document.getElementById('love-letter');
    const letterCloseBtn = document.getElementById('letter-close-btn');
    const cakeWrapper = cakeModal.querySelector('.cake-wrapper');
    const cakeMessage = cakeModal.querySelector('.cake-message');
    let letterTimeout;
    let cakeHideTimeout;

    if (!footerHeart || !cakeModal) return;

    // Abre o modal e inicia a animação
    footerHeart.addEventListener('click', () => {
        cakeModal.classList.add('active');
        resetCakeAnimation();
        createSparkles();
        
        // Esconde a carta no início
        if (loveLetter) {
            loveLetter.classList.remove('visible');
        }

        // Remove fade-out do bolo caso tenha sido aplicado antes
        if (cakeWrapper) {
            cakeWrapper.classList.remove('fade-out');
            cakeWrapper.style.display = ''; // reseta display: none
        }
        if (cakeMessage) cakeMessage.classList.remove('fade-out');
        
    // Faz o bolo sumir após 7 segundos (tempo de ver a animação completa)
        clearTimeout(cakeHideTimeout);
        cakeHideTimeout = setTimeout(() => {
            if (cakeWrapper) {
                cakeWrapper.classList.add('fade-out');
                // Remove completamente do layout após a transição
                setTimeout(() => {
                    if (cakeWrapper.classList.contains('fade-out')) {
                        cakeWrapper.style.display = 'none';
                    }
                }, 850);
            }
            if (cakeMessage) cakeMessage.classList.add('fade-out');
        }, 7000);

        // Mostra a carta após o bolo sumir (8s)
        clearTimeout(letterTimeout);
        letterTimeout = setTimeout(() => {
            if (loveLetter) loveLetter.classList.add('visible');
        }, 8000);
    });

    // Fecha o modal
    closeCakeModal.addEventListener('click', () => {
        cakeModal.classList.remove('active');
        clearTimeout(letterTimeout);
        clearTimeout(cakeHideTimeout);
        if (loveLetter) loveLetter.classList.remove('visible');
    });

    // Fecha ao clicar fora
    cakeModal.addEventListener('click', (e) => {
        if (e.target === cakeModal) {
            cakeModal.classList.remove('active');
            clearTimeout(letterTimeout);
            clearTimeout(cakeHideTimeout);
            if (loveLetter) loveLetter.classList.remove('visible');
        }
    });

    // Fecha apenas a carta
    if (letterCloseBtn && loveLetter) {
        letterCloseBtn.addEventListener('click', () => {
            loveLetter.classList.remove('visible');
        });
    }

    // Reseta as animações para tocar novamente
    function resetCakeAnimation() {
        const animatedElements = cakeModal.querySelectorAll(
            '.cake-plate, .cake-layer, .frosting-drip, .frosting-band, ' +
            '.sprinkles span, .candle, .flame, .candle-number, .cake-message, .cake-wrapper::after'
        );
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth; // força reflow
            el.style.animation = '';
        });
    }

    // Cria brilhos mágicos
    function createSparkles() {
        sparklesContainer.innerHTML = '';
        const colors = ['#ff1493', '#ffeb3b', '#00e5ff', '#76ff03', '#ff4081', '#ffd600'];

        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.left = (20 + Math.random() * 60) + '%';
                sparkle.style.top = (10 + Math.random() * 70) + '%';
                sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
                sparkle.style.boxShadow = `0 0 10px 2px ${sparkle.style.background}, 0 0 20px 4px var(--roxo-medio)`;
                sparkle.style.animationDelay = (Math.random() * 0.3) + 's';
                sparklesContainer.appendChild(sparkle);

                setTimeout(() => sparkle.remove(), 1200);
            }, i * 80);
        }

        // Anéis mágicos expansivos
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const ring = document.createElement('div');
                ring.className = 'magic-ring';
                ring.style.left = '50%';
                ring.style.top = '40%';
                ring.style.transform = 'translate(-50%, -50%)';
                sparklesContainer.appendChild(ring);
                setTimeout(() => ring.remove(), 1600);
            }, i * 400);
        }
    }
})();

/* ===== PLAYER SPOTIFY ===== */
(function initSpotifyPlayer() {
    const audio = document.getElementById('bg-music');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressFill = document.getElementById('progress-fill');
    const progressHandle = document.getElementById('progress-handle');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeBar = document.getElementById('volume-bar');
    const volumeFill = document.getElementById('volume-fill');
    const volumeBtn = document.getElementById('volume-btn');
    const albumOverlay = document.getElementById('album-overlay');
    const playerContainer = document.querySelector('.spotify-player');
    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');

    if (!audio) return;

    let isDraggingProgress = false;
    let isDraggingVolume = false;

    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function updatePlayButton() {
        if (audio.paused) {
            iconPlay.style.display = 'block';
            iconPause.style.display = 'none';
            playerContainer.classList.remove('playing');
            albumOverlay.style.opacity = '0';
        } else {
            iconPlay.style.display = 'none';
            iconPause.style.display = 'block';
            playerContainer.classList.add('playing');
            albumOverlay.style.opacity = '0';
        }
    }

    function togglePlay() {
        if (audio.paused) {
            audio.muted = false;
            const promise = audio.play();
            if (promise && promise.catch) promise.catch(() => {});
        } else {
            audio.pause();
        }
        updatePlayButton();
    }

    playBtn.addEventListener('click', togglePlay);
    albumOverlay.addEventListener('click', togglePlay);

    // Atualiza progresso
    audio.addEventListener('timeupdate', () => {
        if (!isDraggingProgress && audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = percent + '%';
            progressHandle.style.left = percent + '%';
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });

    audio.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audio.duration);
    });

    // Clique na barra de progresso
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        if (audio.duration) {
            audio.currentTime = percent * audio.duration;
        }
    });

    // Drag na barra de progresso (mouse + touch)
    function handleProgressStart(e) {
        isDraggingProgress = true;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        updateProgressFromMouse({ clientX });
    }
    
    function handleProgressMove(e) {
        if (!isDraggingProgress) return;
        e.preventDefault();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        updateProgressFromMouse({ clientX });
    }
    
    function handleProgressEnd() {
        isDraggingProgress = false;
        isDraggingVolume = false;
    }

    progressBar.addEventListener('mousedown', handleProgressStart);
    progressBar.addEventListener('touchstart', handleProgressStart, { passive: false });

    document.addEventListener('mousemove', (e) => {
        if (isDraggingProgress) updateProgressFromMouse(e);
        if (isDraggingVolume) updateVolumeFromMouse(e);
    });
    
    document.addEventListener('touchmove', handleProgressMove, { passive: false });

    document.addEventListener('mouseup', handleProgressEnd);
    document.addEventListener('touchend', handleProgressEnd);

    function updateProgressFromMouse(e) {
        const rect = progressBar.getBoundingClientRect();
        let percent = (e.clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        progressFill.style.width = (percent * 100) + '%';
        progressHandle.style.left = (percent * 100) + '%';
        currentTimeEl.textContent = formatTime(percent * (audio.duration || 0));
        if (audio.duration) {
            audio.currentTime = percent * audio.duration;
        }
    }

    // Volume
    function updateVolumeFromMouse(e) {
        const rect = volumeBar.getBoundingClientRect();
        let percent = (e.clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        volumeFill.style.width = (percent * 100) + '%';
        audio.volume = percent;
        updateVolumeIcon(percent);
    }

    volumeBar.addEventListener('click', (e) => {
        const rect = volumeBar.getBoundingClientRect();
        let percent = (e.clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        volumeFill.style.width = (percent * 100) + '%';
        audio.volume = percent;
        updateVolumeIcon(percent);
    });

    function handleVolumeStart(e) {
        isDraggingVolume = true;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        updateVolumeFromMouse({ clientX });
    }
    
    function handleVolumeMove(e) {
        if (!isDraggingVolume) return;
        e.preventDefault();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        updateVolumeFromMouse({ clientX });
    }

    volumeBar.addEventListener('mousedown', handleVolumeStart);
    volumeBar.addEventListener('touchstart', handleVolumeStart, { passive: false });
    document.addEventListener('touchmove', handleVolumeMove, { passive: false });

    function updateVolumeIcon(vol) {
        if (vol === 0) {
            volumeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
        } else if (vol < 0.5) {
            volumeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>';
        } else {
            volumeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
        }
    }

    // Botões prev/next (efeito visual apenas, sem playlist)
    prevBtn.addEventListener('click', () => {
        if (audio.currentTime > 3) {
            audio.currentTime = 0;
        } else {
            playerContainer.style.animation = 'shake 0.3s ease';
            setTimeout(() => playerContainer.style.animation = '', 300);
        }
    });

    nextBtn.addEventListener('click', () => {
        playerContainer.style.animation = 'shake 0.3s ease';
        setTimeout(() => playerContainer.style.animation = '', 300);
    });

    // Estado inicial
    audio.volume = 0.7;
    updatePlayButton();

    // Quando o áudio terminar
    audio.addEventListener('ended', () => {
        updatePlayButton();
    });

    // Sincroniza eventos de play/pause
    audio.addEventListener('play', updatePlayButton);
    audio.addEventListener('pause', updatePlayButton);
})();

