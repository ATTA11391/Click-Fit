export class ImageUpload {
    constructor(config) {
        this.config = config;
        this.dropZone = document.getElementById('drop-zone');
        this.fileInput = document.getElementById('file-input');
        this.previewContainer = document.getElementById('preview-container');
        this.uploadMessage = document.getElementById('upload-message');
        this.selectedFiles = [];
        this.init();
    }

    init() {
        if (!this.dropZone || !this.fileInput) return;

        this.setupDragAndDrop();
        this.setupFileInput();
        this.setupRemoveButtons();
    }

    setupDragAndDrop() {
        this.dropZone.addEventListener('click', (e) => {
            if (!e.target.closest('#file-input')) {
                this.fileInput.click();
            }
        });

        this.dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropZone.classList.add('drag-over');
        });

        this.dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropZone.classList.remove('drag-over');
        });

        this.dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropZone.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            this.handleFiles(files);
        });
    }

    setupFileInput() {
        this.fileInput.addEventListener('change', (e) => {
            e.stopPropagation();
            this.handleFiles(this.fileInput.files);
        });
    }

    setupRemoveButtons() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.remove-btn')) {
                e.preventDefault();
                e.stopPropagation();
                const index = parseInt(e.target.closest('.remove-btn').dataset.index);
                if (index >= 0 && index < this.selectedFiles.length) {
                    this.selectedFiles.splice(index, 1);
                    this.displayPreviews();
                }
            }
        });
    }

    handleFiles(files) {
        try {
            this.uploadMessage.classList.remove('success', 'error');
            this.uploadMessage.textContent = '';

            if (!files || files.length === 0) {
                this.showMessage('No files selected', 'error');
                return;
            }

            const imageFiles = Array.from(files).filter(file =>
                file.type.startsWith('image/')
            );

            if (imageFiles.length === 0) {
                this.showMessage('Please select valid image files', 'error');
                return;
            }

            this.selectedFiles = [...this.selectedFiles, ...imageFiles];
            this.displayPreviews();
            this.uploadFiles(imageFiles);
        } catch (error) {
            console.error('Error handling files:', error);
            this.showMessage('Error processing files. Please try again.', 'error');
        }
    }

    displayPreviews() {
        try {
            this.previewContainer.innerHTML = '';

            this.selectedFiles.forEach((file, index) => {
                const reader = new FileReader();

                reader.onload = (e) => {
                    try {
                        const previewItem = document.createElement('div');
                        previewItem.className = 'preview-item';
                        previewItem.dataset.index = index;
                        previewItem.setAttribute('data-aos', 'zoom-in');

                        previewItem.innerHTML = `
                            <img src="${e.target.result}" alt="Preview">
                            <button class="remove-btn" data-index="${index}">
                                <i class="fas fa-times"></i>
                            </button>
                        `;

                        this.previewContainer.appendChild(previewItem);
                    } catch (error) {
                        console.error('Error creating preview item:', error);
                    }
                };

                reader.onerror = () => {
                    console.error('Error reading file:', file.name);
                    this.showMessage('Error reading file: ' + file.name, 'error');
                };

                reader.readAsDataURL(file);
            });

            setTimeout(() => {
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            }, 100);
        } catch (error) {
            console.error('Error displaying previews:', error);
            this.showMessage('Error displaying image previews', 'error');
        }
    }

    async uploadFiles(files) {
        const formData = new FormData();

        files.forEach(file => {
            formData.append('images', file);
        });

        try {
            const response = await fetch(this.config.uploadEndpoint, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                this.showMessage(`✓ Successfully uploaded ${files.length} image(s)!`, 'success');
                setTimeout(() => {
                    this.uploadMessage.style.display = 'none';
                }, this.config.messageDisplayDuration || 3000);
            } else {
                this.showMessage(`✗ Upload failed: ${result.message}`, 'error');
            }
        } catch (error) {
            console.error('Upload error:', error);
            this.showMessage(`✗ Upload failed: ${error.message}`, 'error');
        }
    }

    showMessage(message, type) {
        this.uploadMessage.classList.remove('success', 'error');
        this.uploadMessage.classList.add(type);
        this.uploadMessage.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> 
            ${message}
        `;
        this.uploadMessage.style.display = 'block';
    }
}
