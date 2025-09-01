// Global variables to store configuration data
let brandingData = {};
let themeData = {};
let gamesData = {};

// TODO: student exercise - Add error handling for failed API calls
// TODO: student exercise - Implement local storage for offline functionality
// TODO: student exercise - Add loading states for better UX

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('Kids Gaming Site initializing...');
    
    try {
        // Load all configuration data
        await loadConfigurationData();
        
        // Apply theme and branding
        applyTheme();
        applyBranding();
        
        // Populate content
        populateGames();
        initializeCountdown();
        
        console.log('Site initialization complete!');
    } catch (error) {
        console.error('Error initializing site:', error);
        showErrorMessage('Failed to load site content. Please refresh the page.');
    }
});

/**
 * Load all JSON configuration files
 */
async function loadConfigurationData() {
    try {
        // Load branding configuration
        const brandingResponse = await fetch('./data/branding.json');
        brandingData = await brandingResponse.json();
        
        // Load theme configuration
        const themeResponse = await fetch('./data/theme.json');
        themeData = await themeResponse.json();
        
        // Load games data
        const gamesResponse = await fetch('./data/games.json');
        gamesData = await gamesResponse.json();
        
        console.log('Configuration data loaded successfully');
    } catch (error) {
        console.error('Error loading configuration:', error);
        throw error;
    }
}

/**
 * Apply theme colors and fonts from theme.json
 */
function applyTheme() {
    const root = document.documentElement;
    
    // Apply theme colors first
    if (themeData.colors) {
        if (themeData.colors.primary) root.style.setProperty('--primary', themeData.colors.primary);
        if (themeData.colors.accent) root.style.setProperty('--accent', themeData.colors.accent);
        if (themeData.colors.background) root.style.setProperty('--bg', themeData.colors.background);
        if (themeData.colors.text) root.style.setProperty('--text', themeData.colors.text);
    }
    
    // Override with branding colors if available
    if (brandingData.brand && brandingData.brand.colors) {
        if (brandingData.brand.colors.primary) {
            root.style.setProperty('--primary', brandingData.brand.colors.primary);
        }
        if (brandingData.brand.colors.secondary) {
            root.style.setProperty('--accent', brandingData.brand.colors.secondary);
        }
    }
    
    // Apply font family
    if (themeData.font && themeData.font.family) {
        root.style.setProperty('--font-family', themeData.font.family);
    }
    
    console.log('Theme applied successfully');
}

/**
 * Apply branding elements from branding.json
 */
function applyBranding() {
    // Apply logo
    const logoElement = document.getElementById('site-logo');
    const orgNameElement = document.getElementById('org-name');
    
    if (brandingData.brand && brandingData.brand.logo && brandingData.brand.logo.title) {
        if (logoElement) {
            logoElement.src = brandingData.brand.logo.title;
            logoElement.alt = brandingData.brand.organizationName || 'Site Logo';
            logoElement.style.display = 'block';
        }
        if (orgNameElement) {
            orgNameElement.style.display = 'none';
        }
    } else {
        // Show organization name if no logo
        if (logoElement) logoElement.style.display = 'none';
        if (orgNameElement && brandingData.brand && brandingData.brand.organizationName) {
            orgNameElement.textContent = brandingData.brand.organizationName;
            orgNameElement.style.display = 'block';
        }
    }
    
    // Apply favicon
    if (brandingData.brand && brandingData.brand.logo && brandingData.brand.logo.favicon) {
        let favicon = document.getElementById('site-favicon');
        if (favicon) {
            favicon.href = brandingData.brand.logo.favicon;
        }
    }
    
    // Apply slogan to hero tagline
    if (brandingData.brand && brandingData.brand.slogan) {
        const taglineElement = document.getElementById('site-tagline');
        if (taglineElement) {
            taglineElement.textContent = brandingData.brand.slogan;
        }
        
        // Also update footer slogan
        const footerSlogan = document.getElementById('footer-slogan');
        if (footerSlogan) {
            footerSlogan.textContent = brandingData.brand.slogan;
        }
    }
    
    // Update organization name in footer
    if (brandingData.brand && brandingData.brand.organizationName) {
        const footerOrgName = document.getElementById('footer-org-name');
        if (footerOrgName) {
            footerOrgName.textContent = brandingData.brand.organizationName;
        }
    }
    
    // Populate contact information
    populateContactInfo();
    
    // Populate social media links
    populateSocialLinks();
    
    console.log('Branding applied successfully');
}

/**
 * Populate contact information in footer
 */
function populateContactInfo() {
    const contactContainer = document.getElementById('contact-info');
    if (!contactContainer || !brandingData.brand) return;
    
    const brand = brandingData.brand;
    let contactHTML = '<h3>Contact Us</h3>';
    
    if (brand.email) {
        contactHTML += `<p>Email: <a href="mailto:${brand.email}" class="contact-link">${brand.email}</a></p>`;
    }
    if (brand.mobile) {
        contactHTML += `<p>Phone: <a href="tel:${brand.mobile}" class="contact-link">${brand.mobile}</a></p>`;
    }
    if (brand.website) {
        contactHTML += `<p>Website: <a href="${brand.website}" class="contact-link" target="_blank">${brand.website}</a></p>`;
    }
    
    contactContainer.innerHTML = contactHTML;
}

/**
 * Populate social media links in footer
 */
function populateSocialLinks() {
    const socialContainer = document.getElementById('social-links');
    if (!socialContainer || !brandingData.brand || !brandingData.brand.socialMedia) return;
    
    const socialMedia = brandingData.brand.socialMedia;
    let socialHTML = '<h3>Follow Us</h3><div class="social-icons">';
    
    // TODO: student exercise - Add icons for each social platform
    if (socialMedia.linkedin) {
        socialHTML += `<a href="${socialMedia.linkedin}" class="social-link" target="_blank" aria-label="LinkedIn">📘</a>`;
    }
    if (socialMedia.instagram) {
        socialHTML += `<a href="${socialMedia.instagram}" class="social-link" target="_blank" aria-label="Instagram">📷</a>`;
    }
    if (socialMedia.github) {
        socialHTML += `<a href="${socialMedia.github}" class="social-link" target="_blank" aria-label="GitHub">💻</a>`;
    }
    if (socialMedia.x) {
        socialHTML += `<a href="${socialMedia.x}" class="social-link" target="_blank" aria-label="X (Twitter)">🐦</a>`;
    }
    if (socialMedia.youtube) {
        socialHTML += `<a href="${socialMedia.youtube}" class="social-link" target="_blank" aria-label="YouTube">📺</a>`;
    }
    if (socialMedia.blog) {
        socialHTML += `<a href="${socialMedia.blog}" class="social-link" target="_blank" aria-label="Blog">📝</a>`;
    }
    
    socialHTML += '</div>';
    socialContainer.innerHTML = socialHTML;
}

/**
 * Populate games section with data from games.json
 */
function populateGames() {
    const gamesContainer = document.getElementById('games-container');
    const loadingElement = document.getElementById('games-loading');
    
    if (!gamesContainer || !gamesData.games) {
        if (loadingElement) loadingElement.textContent = 'No games found';
        return;
    }
    
    // Hide loading indicator
    if (loadingElement) loadingElement.style.display = 'none';
    
    // Update site title if provided
    if (gamesData.title) {
        document.title = gamesData.title;
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) heroTitle.textContent = gamesData.title;
    }
    
    // Update tagline if provided
    if (gamesData.tagline) {
        const taglineElement = document.getElementById('site-tagline');
        if (taglineElement) taglineElement.textContent = gamesData.tagline;
    }
    
    // Update countdown title if provided
    if (gamesData.countdownTitle) {
        const countdownTitle = document.getElementById('countdown-title');
        if (countdownTitle) countdownTitle.textContent = gamesData.countdownTitle;
    }
    
    // Generate game cards
    const gameCards = gamesData.games.map(game => createGameCard(game)).join('');
    gamesContainer.innerHTML = gameCards;
    
    console.log(`${gamesData.games.length} games loaded successfully`);
}

/**
 * Create HTML for a single game card
 * @param {Object} game - Game object with properties: id, name, description, thumb, difficulty, url
 * @returns {string} HTML string for game card
 */
function createGameCard(game) {
    const rating = game.rating ? `<div class="game-rating">⭐ ${game.rating}/5</div>` : '';
    const features = game.features ? `<div class="game-features">${game.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}</div>` : '';
    
    return `
        <div class="game-card" role="article" aria-labelledby="game-${game.id}" data-difficulty="${game.difficulty || 'Easy'}" data-category="${game.category || 'General'}">
            <img src="${game.thumb || './assets/images/placeholder-game.jpg'}" 
                 alt="${game.name} thumbnail" 
                 class="game-thumb"
                 loading="lazy"
                 onerror="this.src='./assets/images/placeholder-game.jpg'">
            <div class="game-info">
                <h3 class="game-title" id="game-${game.id}">${game.name}</h3>
                <p class="game-description">${game.description}</p>
                ${features}
                <div class="game-meta">
                    <span class="game-difficulty" aria-label="Difficulty level">${game.difficulty || 'Easy'}</span>
                    ${game.ageRange ? `<span class="age-range">Ages ${game.ageRange}</span>` : ''}
                    ${rating}
                </div>
                <a href="${game.url || '#'}" 
                   class="game-link" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   aria-describedby="game-${game.id}">
                   Play Now
                </a>
            </div>
        </div>
    `;
}

/**
 * Initialize countdown timer
 */
function initializeCountdown() {
    if (!gamesData.countdownTarget) {
        console.log('No countdown target specified');
        return;
    }
    
    const targetDate = new Date(gamesData.countdownTarget).getTime();
    
    // Update countdown every second
    const countdownInterval = setInterval(() => {
        updateCountdown(targetDate, countdownInterval);
    }, 1000);
    
    // Initial update
    updateCountdown(targetDate, countdownInterval);
}

/**
 * Update countdown display
 * @param {number} targetDate - Target date in milliseconds
 * @param {number} intervalId - Interval ID for clearing when countdown ends
 */
function updateCountdown(targetDate, intervalId) {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
        clearInterval(intervalId);
        document.getElementById('countdown-timer').innerHTML = '<h3>Event Started!</h3>';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update display with leading zeros
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

/**
 * Smooth scroll to games section
 */
function scrollToGames() {
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
        gamesSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Smooth scroll to any section
 * @param {string} sectionId - ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Display error message to user
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #ff4757;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        z-index: 10000;
        max-width: 300px;
    `;
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    // Remove error message after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
}

// TODO: student exercise - Implement game search functionality
function searchGames(query) {
    // Filter games based on search query
    // Update games container with filtered results
    console.log('Searching for:', query);
}

// TODO: student exercise - Implement game filtering by difficulty
function filterGamesByDifficulty(difficulty) {
    // Filter games by difficulty level
    // Update games container with filtered results
    console.log('Filtering by difficulty:', difficulty);
}

// TODO: student exercise - Add game favorites functionality
function toggleGameFavorite(gameId) {
    // Toggle favorite status for a game
    // Store favorites in localStorage
    console.log('Toggling favorite for game:', gameId);
}

// TODO: student exercise - Implement dark mode toggle
function toggleDarkMode() {
    // Toggle between light and dark themes
    // Store preference in localStorage
    console.log('Toggling dark mode');
}

// Export functions for testing purposes (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadConfigurationData,
        applyTheme,
        applyBranding,
        populateGames,
        createGameCard,
        initializeCountdown,
        updateCountdown
    };
}
