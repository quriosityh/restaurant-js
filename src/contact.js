// Contact page module - creates and manages contact information
export function loadContact(container) {
    // Create main contact container
    const contactContainer = createContactContainer();

    // Add contact sections
    const contactGrid = createContactGrid();
    contactContainer.appendChild(contactGrid);

    container.appendChild(contactContainer);
}

// Create the main contact container
function createContactContainer() {
    const container = document.createElement('section');
    container.className = 'contact-container';

    // Add main title
    const title = document.createElement('h2');
    title.textContent = 'Contact Us';
    container.appendChild(title);

    // Add subtitle
    const subtitle = document.createElement('p');
    subtitle.textContent = 'We would love to hear from you! Contact us for reservations, special events, or any questions about our restaurant.';
    subtitle.style.textAlign = 'center';
    subtitle.style.fontSize = '1.2rem';
    subtitle.style.marginBottom = '2rem';
    subtitle.style.color = '#666';
    container.appendChild(subtitle);

    return container;
}

// Create the contact information grid
function createContactGrid() {
    const grid = document.createElement('div');
    grid.className = 'contact-grid';

    // Add contact information section
    const contactInfo = createContactInfo();
    grid.appendChild(contactInfo);

    // Add hours section
    const hours = createHoursInfo();
    grid.appendChild(hours);

    // Add location section
    const location = createLocationInfo();
    grid.appendChild(location);

    return grid;
}

// Create contact information section
function createContactInfo() {
    const section = document.createElement('div');
    section.className = 'contact-info';

    section.innerHTML = `
        <h3>Get In Touch</h3>
        <p><strong>Phone:</strong> (555) 123-4567</p>
        <p><strong>Email:</strong> info@giuseppesristorante.com</p>
        <p><strong>Reservations:</strong> reservations@giuseppesristorante.com</p>
        <p><strong>Private Events:</strong> events@giuseppesristorante.com</p>
        <p style="margin-top: 1.5rem; color: #d4af37; font-weight: bold;">
            For reservations, please call at least 24 hours in advance.
        </p>
    `;

    return section;
}

// Create hours information section
function createHoursInfo() {
    const section = document.createElement('div');
    section.className = 'hours';

    section.innerHTML = `
        <h3>Hours of Operation</h3>
        <p><strong>Monday - Thursday:</strong></p>
        <p>Lunch: 11:30 AM - 3:00 PM</p>
        <p>Dinner: 5:00 PM - 10:00 PM</p>
        
        <p style="margin-top: 1rem;"><strong>Friday - Saturday:</strong></p>
        <p>Lunch: 11:30 AM - 3:00 PM</p>
        <p>Dinner: 5:00 PM - 11:00 PM</p>
        
        <p style="margin-top: 1rem;"><strong>Sunday:</strong></p>
        <p>Brunch: 10:00 AM - 3:00 PM</p>
        <p>Dinner: 4:00 PM - 9:00 PM</p>
        
        <p style="margin-top: 1.5rem; color: #d4af37; font-style: italic;">
            Closed on major holidays
        </p>
    `;

    return section;
}

// Create location information section
function createLocationInfo() {
    const section = document.createElement('div');
    section.className = 'contact-info';

    section.innerHTML = `
        <h3>Visit Us</h3>
        <p><strong>Address:</strong></p>
        <p>123 Little Italy Street</p>
        <p>Downtown District</p>
        <p>New York, NY 10013</p>
        
        <p style="margin-top: 1rem;"><strong>Parking:</strong></p>
        <p>Valet parking available evenings</p>
        <p>Street parking and nearby garages</p>
        
        <p style="margin-top: 1rem;"><strong>Public Transportation:</strong></p>
        <p>Subway: 6 train to Spring St</p>
        <p>Bus: M21 and M103 lines</p>
        
        <p style="margin-top: 1.5rem; color: #d4af37; font-weight: bold;">
            Located in the heart of Little Italy
        </p>
    `;

    return section;
}