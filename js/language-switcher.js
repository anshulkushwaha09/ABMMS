/**
 * Language Switcher for ABMMS Website
 * Handles translation between Hindi and English
 */

document.addEventListener('DOMContentLoaded', function() {
    // Check for saved language preference or default to Hindi
    let currentLanguage = localStorage.getItem('preferredLanguage') || 'hi';
    
    // Translations dictionary
    const translations = {
        'home': {
            'hi': 'मुखपृष्ठ',
            'en': 'Home'
        },
        'about': {
            'hi': 'हमारे बारे में',
            'en': 'About Us'
        },
        'national': {
            'hi': 'राष्ट्रीय संगठन',
            'en': 'National Organization'
        },
        'state': {
            'hi': 'राज्य संगठन',
            'en': 'State Organization'
        },
        'district': {
            'hi': 'जिला संगठन',
            'en': 'District Organization'
        },
        'blog': {
            'hi': 'ब्लॉग',
            'en': 'Blog'
        },
        'contact': {
            'hi': 'संपर्क करें',
            'en': 'Contact Us'
        },
        'language': {
            'hi': 'भाषा',
            'en': 'Language'
        }
    };
    
    // Function to switch language
    function switchLanguage(lang) {
        currentLanguage = lang;
        
        // Update all elements with data-translate-key attribute
        document.querySelectorAll('[data-translate-key]').forEach(element => {
            const key = element.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                element.textContent = translations[key][lang];
            }
        });
        
        // Store language preference
        localStorage.setItem('preferredLanguage', lang);
    }
    
    // Apply the saved language on page load
    switchLanguage(currentLanguage);
    
    // Add event listeners to language switcher buttons if they exist
    const langButtons = document.querySelectorAll('.language-switcher button');
    if (langButtons.length > 0) {
        langButtons.forEach(button => {
            button.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                switchLanguage(lang);
            });
        });
    }
});