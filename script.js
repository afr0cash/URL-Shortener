// URL Shortener Application
class URLShortener {
    constructor() {
        this.urls = this.loadUrls();
        this.baseUrl = window.location.origin + window.location.pathname;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderUrlsList();
    }

    // Generate a short code for the URL
    generateShortCode() {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let shortCode = '';
        for (let i = 0; i < 7; i++) {
            shortCode += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return shortCode;
    }

    // Shorten a URL
    shortenUrl(longUrl) {
        // Validate URL
        try {
            new URL(longUrl);
        } catch (e) {
            throw new Error('Please enter a valid URL');
        }

        // Check if URL already exists
        const existing = this.urls.find(url => url.longUrl === longUrl);
        if (existing) {
            return existing;
        }

        // Generate short code
        let shortCode;
        do {
            shortCode = this.generateShortCode();
        } while (this.urls.some(url => url.shortCode === shortCode));

        const urlData = {
            id: Date.now(),
            longUrl: longUrl,
            shortCode: shortCode,
            shortUrl: `${this.baseUrl}#${shortCode}`,
            createdAt: new Date().toISOString(),
            clicks: 0
        };

        this.urls.unshift(urlData);
        this.saveUrls();
        return urlData;
    }

    // Get URL by short code
    getUrlByShortCode(shortCode) {
        return this.urls.find(url => url.shortCode === shortCode);
    }

    // Save URLs to localStorage
    saveUrls() {
        localStorage.setItem('shortenedUrls', JSON.stringify(this.urls));
    }

    // Load URLs from localStorage
    loadUrls() {
        const stored = localStorage.getItem('shortenedUrls');
        return stored ? JSON.parse(stored) : [];
    }

    // Clear all URLs
    clearAllUrls() {
        if (this.urls.length === 0) return;
        
        if (confirm('Are you sure you want to delete all shortened URLs?')) {
            this.urls = [];
            this.saveUrls();
            this.renderUrlsList();
        }
    }

    // Delete a specific URL
    deleteUrl(id) {
        this.urls = this.urls.filter(url => url.id !== id);
        this.saveUrls();
        this.renderUrlsList();
    }

    // Copy to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            } catch (err) {
                document.body.removeChild(textArea);
                return false;
            }
        }
    }

    // Show copy message
    showCopyMessage(message, isSuccess = true) {
        const copyMessage = document.getElementById('copyMessage');
        copyMessage.textContent = message;
        copyMessage.className = `copy-message ${isSuccess ? 'success' : ''}`;
        
        setTimeout(() => {
            copyMessage.textContent = '';
            copyMessage.className = 'copy-message';
        }, 2000);
    }

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days} days ago`;
        
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    // Truncate URL
    truncateUrl(url, maxLength = 50) {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength) + '...';
    }

    // Format short URL for display (shorter for local files)
    formatShortUrlForDisplay(shortUrl) {
        if (window.location.protocol === 'file:' && shortUrl.startsWith('file://')) {
            // Extract just the filename and hash for display
            const parts = shortUrl.split('#');
            const filename = parts[0].split('/').pop();
            const hash = parts[1] || '';
            return hash ? `${filename}#${hash}` : filename;
        }
        return shortUrl;
    }

    // Render URLs list
    renderUrlsList() {
        const urlsList = document.getElementById('urlsList');
        const emptyState = document.getElementById('emptyState');

        if (this.urls.length === 0) {
            urlsList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        urlsList.innerHTML = this.urls.map(url => `
            <div class="url-item">
                <div class="url-item-header">
                    <div class="url-item-content">
                        <div class="url-item-title">${this.truncateUrl(url.longUrl, 60)}</div>
                        <div class="url-item-short" title="${url.shortUrl}">${this.formatShortUrlForDisplay(url.shortUrl)}</div>
                    </div>
                    <div class="url-item-actions">
                        <button class="url-item-btn copy-item-btn" data-url="${url.shortUrl}">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M9.5 3.5V1.5C9.5 0.671573 8.82843 0 8 0H2C1.17157 0 0.5 0.671573 0.5 1.5V7.5C0.5 8.32843 1.17157 9 2 9H4M9.5 3.5H11C11.8284 3.5 12.5 4.17157 12.5 5V13C12.5 13.8284 11.8284 14.5 11 14.5H5C4.17157 14.5 3.5 13.8284 3.5 13V11M9.5 3.5L3.5 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Copy
                        </button>
                        <button class="url-item-btn delete" data-id="${url.id}">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners to list items
        urlsList.querySelectorAll('.copy-item-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const url = e.target.closest('.copy-item-btn').dataset.url;
                const success = await this.copyToClipboard(url);
                if (success) {
                    this.showCopyMessage('Copied to clipboard!');
                    btn.style.background = 'rgba(34, 197, 94, 0.2)';
                    setTimeout(() => {
                        btn.style.background = '';
                    }, 1000);
                }
            });
        });

        urlsList.querySelectorAll('.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('.delete').dataset.id);
                this.deleteUrl(id);
            });
        });
    }

    // Setup event listeners
    setupEventListeners() {
        const form = document.getElementById('urlForm');
        const copyBtn = document.getElementById('copyBtn');
        const clearAllBtn = document.getElementById('clearAllBtn');

        // Form submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const longUrlInput = document.getElementById('longUrl');
            const longUrl = longUrlInput.value.trim();

            if (!longUrl) return;

            try {
                // Add http:// if no protocol
                let urlToShorten = longUrl;
                if (!/^https?:\/\//i.test(urlToShorten)) {
                    urlToShorten = 'https://' + urlToShorten;
                }

                const result = this.shortenUrl(urlToShorten);
                
                // Show result
                const resultDiv = document.getElementById('result');
                const shortUrlInput = document.getElementById('shortUrl');
                // Store full URL for copying, but display shorter version for local files
                const displayUrl = this.formatShortUrlForDisplay(result.shortUrl);
                shortUrlInput.value = displayUrl;
                shortUrlInput.setAttribute('data-full-url', result.shortUrl);
                shortUrlInput.setAttribute('title', result.shortUrl); // Show full URL on hover
                resultDiv.style.display = 'block';

                // Scroll to result
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Clear input
                longUrlInput.value = '';
                longUrlInput.focus();

                // Update list
                this.renderUrlsList();
            } catch (error) {
                alert(error.message);
            }
        });

        // Copy button
        copyBtn.addEventListener('click', async () => {
            const shortUrlInput = document.getElementById('shortUrl');
            // Get full URL from data attribute or value
            const fullUrl = shortUrlInput.getAttribute('data-full-url') || shortUrlInput.value;
            const success = await this.copyToClipboard(fullUrl);
            if (success) {
                this.showCopyMessage('Copied to clipboard!');
                copyBtn.style.background = 'rgba(34, 197, 94, 0.3)';
                setTimeout(() => {
                    copyBtn.style.background = '';
                }, 1000);
            } else {
                this.showCopyMessage('Failed to copy', false);
            }
        });

        // Clear all button
        clearAllBtn.addEventListener('click', () => {
            this.clearAllUrls();
        });

        // Handle hash navigation (for shortened URLs)
        window.addEventListener('hashchange', () => {
            this.handleHashNavigation();
        });

        // Check hash on load
        if (window.location.hash) {
            this.handleHashNavigation();
        }
    }

    // Handle hash navigation
    handleHashNavigation() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const urlData = this.getUrlByShortCode(hash);
            if (urlData) {
                // Increment clicks
                urlData.clicks++;
                this.saveUrls();
                
                // Redirect to original URL
                window.location.href = urlData.longUrl;
            } else {
                alert('Short URL not found');
                window.location.hash = '';
            }
        }
    }
}

// Initialize the application
const urlShortener = new URLShortener();

