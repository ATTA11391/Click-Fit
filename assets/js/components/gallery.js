export class Gallery {
    constructor(config) {
        this.config = config;
        this.modal = document.getElementById('gallery-modal');
        this.galleryGrid = document.getElementById('gallery-grid');
        this.viewGalleryBtn = document.getElementById('view-gallery-btn');
        this.galleryModalClose = document.querySelector('.gallery-modal-close');
        this.init();
    }

    init() {
        if (!this.modal || !this.viewGalleryBtn) return;

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.viewGalleryBtn.addEventListener('click', () => {
            try {
                this.loadImages();
                this.openModal();
            } catch (error) {
                console.error('Error opening gallery modal:', error);
            }
        });

        this.galleryModalClose.addEventListener('click', () => {
            this.closeModal();
        });

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    async loadImages() {
        try {
            const response = await fetch(this.config.imagesEndpoint);
            const result = await response.json();

            if (result.success && result.images && result.images.length > 0) {
                this.displayImages(result.images);
            } else {
                this.showEmptyGallery();
            }
        } catch (error) {
            console.error('Error loading gallery images:', error);
            this.showEmptyGallery();
        }
    }

    displayImages(images) {
        try {
            if (!images || !Array.isArray(images)) {
                this.showEmptyGallery();
                return;
            }

            this.galleryGrid.innerHTML = '';

            images.forEach((image, index) => {
                try {
                    if (image && image.url) {
                        const galleryItem = document.createElement('div');
                        galleryItem.className = 'gallery-item';
                        galleryItem.setAttribute('data-aos', 'zoom-in');
                        galleryItem.setAttribute('data-aos-delay', index * 50);

                        galleryItem.innerHTML = `
                            <img src="${image.url}" 
                                 alt="${image.filename || 'Gallery image'}" 
                                 onerror="this.parentElement.style.display='none'">
                        `;

                        this.galleryGrid.appendChild(galleryItem);
                    }
                } catch (error) {
                    console.error('Error creating gallery item:', error);
                }
            });

            setTimeout(() => {
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            }, 100);
        } catch (error) {
            console.error('Error displaying gallery images:', error);
            this.showEmptyGallery();
        }
    }

    showEmptyGallery() {
        this.galleryGrid.innerHTML = `
            <div class="gallery-empty">
                <i class="fas fa-images"></i>
                <h3>No Images Yet</h3>
                <p>Upload some images to see them in your gallery!</p>
            </div>
        `;
    }

    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}
