export const CONFIG = {
    api: {
        baseUrl: 'https://api.restful-api.dev/objects',
        imagesEndpoint: '/api/images',
        uploadEndpoint: '/upload',
        timeout: 10000
    },

    upload: {
        maxFileSize: 5 * 1024 * 1024,
        allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        uploadDirectory: 'uploads/'
    },

    animations: {
        aos: {
            duration: 800,
            easing: 'ease-out-cubic',
            once: false,
            offset: 100,
            delay: 0,
            mirror: true,
            anchorPlacement: 'top-bottom'
        },
        preloader: {
            fadeInDuration: 300,
            fadeOutDuration: 300
        }
    },

    navigation: {
        scrollOffset: 80,
        scrollDuration: 800,
        activeOffset: 150
    },

    ui: {
        navbarScrollThreshold: 100,
        messageDisplayDuration: 3000
    },

    theme: {
        colors: {
            primaryTeal: '#00d4aa',
            primaryCyan: '#00b8d4',
            accentPurple: '#7c4dff',
            accentPink: '#ff4081'
        }
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
