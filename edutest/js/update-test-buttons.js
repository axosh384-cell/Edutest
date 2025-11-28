// This script will add data-test attributes to all test buttons
document.addEventListener('DOMContentLoaded', function() {
    // Get all test button containers
    const testButtons = document.querySelectorAll('section > div:last-child');
    
    testButtons.forEach(container => {
        // Find the parent section element
        const section = container.closest('section');
        if (!section) return;
        
        // Get the section ID
        const sectionId = section.id;
        
        // Find the button inside this container
        const button = container.querySelector('button');
        if (!button) return;
        
        // Add data-test attribute with section ID
        button.setAttribute('data-test', sectionId);
    });
    
    console.log('Test buttons updated with data-test attributes');
});
