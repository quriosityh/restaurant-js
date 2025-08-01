// Main entry point - handles initial setup and navigation
import './style.css';
import  loadHome  from './home.js';
import { loadMenu } from './menu.js';
import { loadContact } from './contact.js';

// Main application class for managing the restaurant page
class RestaurantApp {
    constructor() {
        this.currentPage = 'home';
        this.init();
    }

    // Initialize the application
    init() {
        this.createHeader();
        this.createMain();
        this.createFooter();
        this.loadHome(); // Load home page by default
        this.attachEventListeners();
    }

    // Create the header with navigation
    createHeader() {
        const content = document.getElementById('content');
        
        const header = document.createElement('header');
        header.innerHTML = `
            <div class="header-content">
                <div class="logo">Giuseppe's</div>
                <nav>
                    <ul>
                        <li><button class="nav-btn active" data-page="home">Home</button></li>
                        <li><button class="nav-btn" data-page="menu">Menu</button></li>
                        <li><button class="nav-btn" data-page="contact">Contact</button></li>
                    </ul>
                </nav>
            </div>
        `;
        
        content.appendChild(header);
    }

    // Create the main content area
    createMain() {
        const content = document.getElementById('content');
        const main = document.createElement('main');
        main.id = 'main-content';
        content.appendChild(main);
    }

    // Create the footer
    createFooter() {
        const content = document.getElementById('content');
        
        const footer = document.createElement('footer');
        footer.innerHTML = `
            <p>&copy; 2024 Giuseppe's Ristorante. Authentic Italian cuisine since 1952.</p>
        `;
        
        content.appendChild(footer);
    }

    // Attach event listeners for navigation
    attachEventListeners() {
        const navButtons = document.querySelectorAll('.nav-btn');
        
        navButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                this.navigateTo(page);
            });
        });
    }

    // Handle navigation between pages
    navigateTo(page) {
        if (this.currentPage === page) return;

        // Update active navigation button
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Load the appropriate page content
        switch(page) {
            case 'home':
                this.loadHome();
                break;
            case 'menu':
                this.loadMenu();
                break;
            case 'contact':
                this.loadContact();
                break;
            default:
                this.loadHome();
        }

        this.currentPage = page;
    }

    // Load home page content
    loadHome() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '';
        loadHome(mainContent);
        mainContent.classList.add('fade-in');
    }

    // Load menu page content
    loadMenu() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '';
        loadMenu(mainContent);
        mainContent.classList.add('fade-in');
    }

    // Load contact page content
    loadContact() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '';
        loadContact(mainContent);
        mainContent.classList.add('fade-in');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RestaurantApp();
});