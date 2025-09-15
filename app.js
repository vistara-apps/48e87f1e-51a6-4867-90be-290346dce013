// VidoCraft Blitz - Lightning Fast Video Creation
class VidoCraftBlitz {
    constructor() {
        this.videoElement = null;
        this.currentVideo = null;
        this.isPlaying = false;
        this.effects = [];
        this.score = 0;
        this.challenges = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadChallenges();
        this.animateOnScroll();
    }

    setupEventListeners() {
        // Video upload
        const uploadArea = document.getElementById('uploadArea');
        const videoInput = document.getElementById('videoInput');

        uploadArea.addEventListener('click', () => videoInput.click());
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        videoInput.addEventListener('change', this.handleFileSelect.bind(this));

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });

        // Video controls
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
    }

    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.handleVideoFile(files[0]);
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.handleVideoFile(file);
        }
    }

    handleVideoFile(file) {
        if (!file.type.startsWith('video/')) {
            this.showNotification('Please select a valid video file', 'error');
            return;
        }

        const url = URL.createObjectURL(file);
        this.loadVideo(url, file.name);
        this.showEditor();
        this.addScore(10); // Points for uploading
    }

    loadVideo(url, name) {
        if (!this.videoElement) {
            this.videoElement = document.getElementById('videoElement');
        }

        this.videoElement.src = url;
        this.currentVideo = { url, name };
        this.videoElement.addEventListener('loadedmetadata', () => {
            this.updateTimeline();
        });
        this.videoElement.addEventListener('timeupdate', () => {
            this.updateProgress();
        });
    }

    showEditor() {
        document.getElementById('uploadArea').style.display = 'none';
        document.getElementById('editorTools').style.display = 'block';
        this.showNotification('Video loaded! Start editing your masterpiece', 'success');
    }

    updateTimeline() {
        // Timeline visualization would go here
        console.log('Video duration:', this.videoElement.duration);
    }

    updateProgress() {
        const progress = (this.videoElement.currentTime / this.videoElement.duration) * 100;
        document.getElementById('timelineProgress').style.width = progress + '%';
    }

    handleNavigation(e) {
        e.preventDefault();
        const target = e.target.getAttribute('href').substring(1);

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');

        // Smooth scroll to section
        const section = document.getElementById(target);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    handleKeyboard(e) {
        if (!this.videoElement) return;

        switch(e.key) {
            case ' ':
                e.preventDefault();
                this.isPlaying ? this.pauseVideo() : this.playVideo();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.videoElement.currentTime -= 5;
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.videoElement.currentTime += 5;
                break;
        }
    }

    playVideo() {
        if (this.videoElement) {
            this.videoElement.play();
            this.isPlaying = true;
            this.showNotification('Playing video', 'info');
        }
    }

    pauseVideo() {
        if (this.videoElement) {
            this.videoElement.pause();
            this.isPlaying = false;
            this.showNotification('Video paused', 'info');
        }
    }

    trimVideo() {
        if (!this.videoElement) return;

        // Simple trim functionality - in a real app, this would be more complex
        const startTime = prompt('Enter start time (seconds):', '0');
        const endTime = prompt('Enter end time (seconds):', this.videoElement.duration);

        if (startTime !== null && endTime !== null) {
            this.videoElement.currentTime = parseFloat(startTime);
            this.showNotification('Trim applied! (Demo - full implementation would process video)', 'success');
            this.addScore(25);
        }
    }

    applyEffect(effectType) {
        if (!this.videoElement) return;

        this.effects.push(effectType);
        this.showNotification(`${effectType.charAt(0).toUpperCase() + effectType.slice(1)} effect applied!`, 'success');
        this.addScore(15);

        // Apply visual effect (simplified demo)
        switch(effectType) {
            case 'glow':
                this.videoElement.style.filter = 'drop-shadow(0 0 10px #00ffff)';
                break;
            case 'neon':
                this.videoElement.style.filter = 'contrast(1.2) brightness(1.1) hue-rotate(180deg)';
                break;
            case 'slowmo':
                this.videoElement.playbackRate = 0.5;
                break;
            case 'speed':
                this.videoElement.playbackRate = 2.0;
                break;
        }
    }

    addScore(points) {
        this.score += points;
        this.updateScoreDisplay();
        this.checkAchievements();
    }

    updateScoreDisplay() {
        // In a real app, this would update a score display
        console.log('Current score:', this.score);
    }

    checkAchievements() {
        if (this.score >= 50 && !this.achievements?.firstEdit) {
            this.showNotification('🏆 Achievement Unlocked: First Edit!', 'achievement');
            this.achievements = { ...this.achievements, firstEdit: true };
        }
    }

    loadChallenges() {
        this.challenges = [
            {
                id: 1,
                title: 'Speed Edit Challenge',
                description: 'Create a 30-second highlight reel in under 5 minutes',
                points: 500,
                timeLimit: 300, // 5 minutes
                active: true
            },
            {
                id: 2,
                title: 'Effect Master',
                description: 'Use 5 different effects in a single video',
                points: 300,
                requirements: { effects: 5 }
            },
            {
                id: 3,
                title: 'Trending Creator',
                description: 'Create content using this week\'s trending sound',
                points: 750
            }
        ];
    }

    startChallenge(challengeId) {
        const challenge = this.challenges.find(c => c.id === challengeId);
        if (challenge) {
            this.showNotification(`Challenge started: ${challenge.title}`, 'info');
            // In a real app, this would start a timer and track progress
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '80px',
            right: '20px',
            background: type === 'success' ? '#00ff00' : type === 'error' ? '#ff0000' : '#00ffff',
            color: '#000',
            padding: '15px 25px',
            borderRadius: '10px',
            fontWeight: 'bold',
            zIndex: '1001',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
            animation: 'slideIn 0.3s ease-out'
        });

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature-card, .challenge-card, .leaderboard-item').forEach(el => {
            observer.observe(el);
        });
    }
}

// Global functions for HTML onclick handlers
function startCreating() {
    document.getElementById('editor').scrollIntoView({ behavior: 'smooth' });
    window.vidoblast.showNotification('Welcome to the editor! Upload a video to get started.', 'info');
}

function showTutorial() {
    window.vidoblast.showNotification('Tutorial: Drag & drop a video, then use the editing tools to create your masterpiece!', 'info');
}

function playVideo() {
    window.vidoblast.playVideo();
}

function pauseVideo() {
    window.vidoblast.pauseVideo();
}

function trimVideo() {
    window.vidoblast.trimVideo();
}

function addEffect() {
    window.vidoblast.showNotification('Click on any effect button below to apply it!', 'info');
}

function applyEffect(effectType) {
    window.vidoblast.applyEffect(effectType);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    window.vidoblast = new VidoCraftBlitz();
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .notification {
        font-family: 'Rajdhani', sans-serif;
    }
    .drag-over {
        border-color: #ff00ff !important;
        background: rgba(255, 0, 255, 0.05) !important;
    }
`;
document.head.appendChild(style);

