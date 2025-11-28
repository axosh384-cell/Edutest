/**
 * Test Button Initialization Module
 * Handles initialization of test buttons and navigation to test pages
 */
'use strict';

const TestInitializer = (() => {
    // Module state
    let isInitialized = false;
    let observer = null;
    
    /**
     * Handles test button click event
     * @param {Event} e - Click event
     */
    function handleTestButtonClick(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const button = e.currentTarget;
        const testId = button.getAttribute('data-test');
        
        if (!testId) {
            console.error('Test ID is missing from button');
            return;
        }
        
        console.log('Test button clicked:', testId);
        
        // Use startTest if available, otherwise fall back to direct navigation
        if (typeof window.startTest === 'function') {
            window.startTest(testId);
        } else {
            console.warn('startTest function not found, using direct navigation');
            window.location.href = `tests/test.html?test=${testId}`;
        }
    }
    
    /**
     * Initializes test buttons in the given container
     * @param {HTMLElement} container - Container to search for buttons
     * @returns {boolean} True if any buttons were initialized
     */
    function initButtonsInContainer(container) {
        const testButtons = container.querySelectorAll('button:has(i.fa-tasks):not([data-test-initialized])');
        
        testButtons.forEach(button => {
            const section = button.closest('section[id]');
            if (!section) return;
            
            // Set up button attributes
            button.setAttribute('data-test', section.id);
            button.addEventListener('click', handleTestButtonClick);
            button.setAttribute('data-test-initialized', 'true');
            
            console.log('Initialized test button for section:', section.id);
        });
        
        return testButtons.length > 0;
    }
    
    /**
     * Main initialization function
     */
    function init() {
        if (isInitialized) return;
        
        try {
            // Initialize buttons in the main document
            const buttonsInitialized = initButtonsInContainer(document);
            
            if (buttonsInitialized) {
                isInitialized = true;
                cleanup();
                console.log('Test buttons initialized successfully');
                return true;
            }
            
            // If no buttons found, set up observer for dynamic content
            setupObserver();
            return false;
            
        } catch (error) {
            console.error('Error initializing test buttons:', error);
            return false;
        }
    }
    
    /**
     * Sets up mutation observer for dynamic content
     */
    function setupObserver() {
        if (observer) return;
        
        observer = new MutationObserver(mutations => {
            if (isInitialized) {
                cleanup();
                return;
            }
            
            for (const mutation of mutations) {
                if (mutation.addedNodes.length > 0) {
                    if (initButtonsInContainer(document)) {
                        isInitialized = true;
                        cleanup();
                        console.log('Test buttons initialized from dynamic content');
                        break;
                    }
                }
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: false,
            characterData: false
        });
    }
    
    /**
     * Cleans up observers and event listeners
     */
    function cleanup() {
        if (observer) {
            observer.disconnect();
            observer = null;
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            // Small delay to ensure all content is loaded
            setTimeout(init, 100);
        });
    } else {
        // Small delay to ensure all content is loaded
        setTimeout(init, 100);
    }
    
    // Public API
    return {
        init,
        cleanup
    };
})();
