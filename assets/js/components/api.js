export class APIService {
    constructor(config) {
        this.config = config;
    }

    async fetchData() {
        try {
            const response = await fetch(this.config.baseUrl, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { success: true, data };
        } catch (error) {
            console.error('API fetch error:', error);
            return { success: false, error: error.message };
        }
    }

    displayAPIData(data) {
        const apiContent = document.getElementById('api-content');
        if (!apiContent) return;

        if (!data || !Array.isArray(data)) {
            apiContent.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger" role="alert">
                        <i class="fas fa-exclamation-triangle"></i> 
                        Error loading data
                    </div>
                </div>
            `;
            return;
        }

        let html = '';
        const itemsToShow = data.slice(0, 6);

        itemsToShow.forEach((item, index) => {
            const itemData = item.data || {};
            const dataFields = Object.keys(itemData).length > 0
                ? Object.entries(itemData).map(([key, value]) =>
                    `<strong>${key}:</strong> ${value}`
                ).join(' | ')
                : 'No additional data';

            html += `
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="${index * 100}">
                    <div class="api-item">
                        <h4><i class="fas fa-mobile-alt"></i> ${item.name || 'Unnamed Item'}</h4>
                        <p><strong>ID:</strong> ${item.id}</p>
                        <p>${dataFields}</p>
                    </div>
                </div>
            `;
        });

        apiContent.innerHTML = html;

        // Refresh AOS animations
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    async loadAPIData() {
        const result = await this.fetchData();
        if (result.success) {
            this.displayAPIData(result.data);
        } else {
            this.displayAPIData(null);
        }
    }
}
