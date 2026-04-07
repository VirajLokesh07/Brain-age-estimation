// Brain Animation Enhancement Script
class BrainBackground {
    constructor() {
        this.init();
    }

    init() {
        this.createBrainParticles();
        this.setupVideoFallback();
        this.addNeuralEffects();
    }

    createBrainParticles() {
        const container = document.querySelector('.brain-animation');
        if (!container) return;

        // Create floating brain particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'brain-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(particle);
        }

        // Add floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0% {
                    transform: translateY(0px) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    setupVideoFallback() {
        const video = document.querySelector('.brain-background video');
        const animation = document.querySelector('.brain-animation');
        
        if (video) {
            video.addEventListener('error', () => {
                console.log('Video failed to load, using animated background');
                if (animation) {
                    animation.style.display = 'block';
                }
            });

            video.addEventListener('loadeddata', () => {
                console.log('Video loaded successfully');
                if (animation) {
                    animation.style.display = 'none';
                }
            });

            // Set video to a brain-related URL or use placeholder
            // For now, we'll use the sample video as placeholder
            // In production, you'd use an actual brain scan video
        }
    }

    addNeuralEffects() {
        const container = document.querySelector('.brain-animation');
        if (!container) return;

        // Create neural network lines
        for (let i = 0; i < 5; i++) {
            const line = document.createElement('div');
            line.className = 'neural-line';
            line.style.cssText = `
                position: absolute;
                width: ${Math.random() * 200 + 100}px;
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                transform: rotate(${Math.random() * 360}deg);
                animation: neuralPulse ${Math.random() * 3 + 2}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            container.appendChild(line);
        }

        // Add neural pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes neuralPulse {
                0%, 100% {
                    opacity: 0.1;
                    transform: rotate(${Math.random() * 360}deg) scaleX(0.5);
                }
                50% {
                    opacity: 0.3;
                    transform: rotate(${Math.random() * 360}deg) scaleX(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize brain background when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BrainBackground();
});

// Add brain-related video sources
const brainVideoSources = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    // Add actual brain-related video URLs here:
    // 'https://example.com/brain-scan-video.mp4',
    // 'https://example.com/neural-activity.mp4'
];

// Function to update video source with brain-related content
function updateBrainVideo() {
    const video = document.querySelector('.brain-background video');
    if (video && brainVideoSources.length > 0) {
        // Try to load brain-related videos
        brainVideoSources.forEach((source, index) => {
            const sourceElement = document.createElement('source');
            sourceElement.src = source;
            sourceElement.type = 'video/mp4';
            if (index === 0) {
                // Replace the first source
                const existingSource = video.querySelector('source');
                if (existingSource) {
                    existingSource.replaceWith(sourceElement);
                }
            } else {
                video.appendChild(sourceElement);
            }
        });
        
        video.load(); // Reload video with new sources
    }
}

// Update video after page load
window.addEventListener('load', updateBrainVideo);
