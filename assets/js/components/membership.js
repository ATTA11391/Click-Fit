export class MembershipForm {
    constructor() {
        this.modal = document.getElementById('membership-modal');
        this.form = document.getElementById('membership-form');
        this.closeBtn = document.querySelector('.membership-modal-close');
        this.formMessage = document.getElementById('form-message');
        this.init();
    }

    init() {
        if (!this.modal || !this.form) return;

        this.setupEventListeners();
        this.setupJoinButtons();
    }

    setupEventListeners() {
        this.closeBtn.addEventListener('click', () => {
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

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    setupJoinButtons() {
        const joinButtons = document.querySelectorAll('a[href="#join"], .btn-join');

        joinButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal();
            });
        });
    }

    openModal() {
        this.modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            this.modal.classList.add('active');
        }, 10);

        this.resetForm();
    }

    closeModal() {
        this.modal.classList.remove('active');

        setTimeout(() => {
            this.modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 400);
    }

    resetForm() {
        this.form.reset();
        this.formMessage.style.display = 'none';
        this.formMessage.className = 'form-message';
    }

    async handleSubmit() {
        try {
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData.entries());

            if (!data.firstName || !data.lastName || !data.email || !data.phone || !data.fitnessGoal || !data.membershipPlan) {
                this.showMessage('Please fill in all required fields', 'error');
                return;
            }

            if (!data.terms) {
                this.showMessage('Please accept the terms and conditions', 'error');
                return;
            }

            const submitBtn = this.form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Processing...</span>';

            // Simulated submission - replace with real API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            this.showMessage('Application submitted successfully! We\'ll contact you soon.', 'success');

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            setTimeout(() => {
                this.closeModal();
            }, 2000);

            console.log('Membership application:', data);

        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('An error occurred. Please try again.', 'error');
        }
    }

    showMessage(message, type) {
        this.formMessage.className = `form-message ${type}`;
        this.formMessage.innerHTML = message;
        this.formMessage.style.display = 'block';

        if (type === 'error') {
            setTimeout(() => {
                this.formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// Allow closing modal from inline onclick
window.closeMembershipModal = function () {
    const modal = document.getElementById('membership-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 400);
    }
};
