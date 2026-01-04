import { Navigation } from './components/navigation.js';
import { Gallery } from './components/gallery.js';
import { ImageUpload } from './components/upload.js';
import { APIService } from './components/api.js';
import { MembershipForm } from './components/membership.js';
import { CONFIG } from './config.js';

class App {
    constructor() {
        this.config = CONFIG;
        this.countersAnimated = false;
        this.init();
    }

    init() {
        this.removePreloader();
        this.initializeComponents();
        this.setupAnimations();
        this.setupCounters();
        this.setupErrorHandlers();
    }

    removePreloader() {
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (preloader) {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.remove();
                }, this.config.animations.preloader.fadeOutDuration);
            }
        }, this.config.animations.preloader.fadeInDuration);
    }

    initializeComponents() {
        // Initialize navigation
        this.navigation = new Navigation();

        // Initialize gallery
        this.gallery = new Gallery(this.config.api);

        // Initialize image upload
        this.upload = new ImageUpload({
            ...this.config.upload,
            uploadEndpoint: this.config.api.uploadEndpoint,
            messageDisplayDuration: this.config.ui.messageDisplayDuration
        });

        // Initialize API service
        this.apiService = new APIService(this.config.api);
        this.apiService.loadAPIData();

        // Initialize membership form
        this.membershipForm = new MembershipForm();
    }

    setupAnimations() {
        try {
            if (typeof AOS !== 'undefined') {
                AOS.init(this.config.animations.aos);
            }
        } catch (error) {
            console.error('AOS initialization failed:', error);
        }
    }

    setupCounters() {
        window.addEventListener('scroll', () => {
            if (!this.countersAnimated) {
                const statsSection = document.querySelector('.hero-stats');
                if (statsSection) {
                    const rect = statsSection.getBoundingClientRect();
                    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

                    if (isVisible) {
                        this.animateCounter('.stat-item:nth-child(1) .stat-number', 15000);
                        this.animateCounter('.stat-item:nth-child(3) .stat-number', 50);
                        this.animateCounter('.stat-item:nth-child(5) .stat-number', 100);
                        this.countersAnimated = true;
                    }
                }
            }
        });
    }

    animateCounter(selector, target) {
        const element = document.querySelector(selector);
        if (!element) return;

        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + '+';
        }, 20);
    }

    setupErrorHandlers() {
        document.querySelectorAll('a[href="#error"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                const alertHtml = `
                    <div class="custom-alert" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                         background: white; backdrop-filter: blur(20px); 
                         border: 2px solid rgba(0, 212, 170, 0.3); border-radius: 20px; padding: 2rem 3rem; 
                         z-index: 10000; text-align: center; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);">
                        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #00d4aa; margin-bottom: 1rem;"></i>
                        <h3 style="margin-bottom: 1rem; color: #1a1a2e;">Page Not Available</h3>
                        <p style="color: #4a5568; margin-bottom: 1.5rem;">This page is not available. Only the main page is functional.</p>
                        <button class="btn btn-primary" onclick="this.closest('.custom-alert-overlay').remove()">
                            Got It
                        </button>
                    </div>
                    <div class="custom-alert-backdrop" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                         background: rgba(0, 0, 0, 0.5); z-index: 9999;" 
                         onclick="this.closest('.custom-alert-overlay').remove()"></div>
                `;

                const overlay = document.createElement('div');
                overlay.className = 'custom-alert-overlay';
                overlay.innerHTML = alertHtml;
                document.body.appendChild(overlay);
            });
        });
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
} else {
    new App();
}
