// Menu page module - creates and manages menu content
export function loadMenu(container) {
    // Create main menu section
    const menuSection = createMenuSection();
    
    // Add all menu categories
    const categories = [
        createAntipastiMenu(),
        createPastaMenu(), 
        createPizzaMenu(),
        createSecondMenu(),
        createDessertMenu(),
        createBeverageMenu()
    ];
    
    categories.forEach(category => {
        menuSection.appendChild(category);
    });
    
    container.appendChild(menuSection);
}

// Create the main menu container
function createMenuSection() {
    const section = document.createElement('section');
    section.className = 'menu-section';
    
    const title = document.createElement('h2');
    title.textContent = 'Our Menu';
    section.appendChild(title);
    
    return section;
}

// Create Antipasti (Appetizers) menu section
function createAntipastiMenu() {
    const antipastiItems = [
        {
            name: 'Bruschetta Classica',
            description: 'Toasted bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil',
            price: '$12'
        },
        {
            name: 'Antipasto Misto',
            description: 'Selection of cured meats, aged cheeses, marinated vegetables, and olives',
            price: '$18'
        },
        {
            name: 'Arancini Siciliani',
            description: 'Crispy risotto balls stuffed with mozzarella and peas, served with marinara sauce',
            price: '$14'
        },
        {
            name: 'Carpaccio di Manzo',
            description: 'Thinly sliced raw beef with arugula, capers, and Parmigiano-Reggiano',
            price: '$16'
        }
    ];
    
    return createMenuCategory('Antipasti', antipastiItems);
}

// Create Pasta menu section
function createPastaMenu() {
    const pastaItems = [
        {
            name: 'Spaghetti Carbonara',
            description: 'Classic Roman pasta with eggs, pancetta, Pecorino Romano, and black pepper',
            price: '$22'
        },
        {
            name: 'Fettuccine Alfredo',
            description: 'Fresh pasta in creamy Parmigiano-Reggiano sauce with butter and herbs',
            price: '$20'
        },
        {
            name: 'Penne Arrabbiata',
            description: 'Penne pasta in spicy tomato sauce with garlic, red chilies, and fresh basil',
            price: '$18'
        },
        {
            name: 'Lasagna della Casa',
            description: 'Layers of pasta, meat sauce, béchamel, and three Italian cheeses',
            price: '$24'
        },
        {
            name: 'Ravioli di Ricotta e Spinaci',
            description: 'Handmade ravioli filled with ricotta and spinach in sage butter sauce',
            price: '$23'
        },
        {
            name: 'Linguine alle Vongole',
            description: 'Fresh linguine with clams in white wine, garlic, and parsley sauce',
            price: '$26'
        }
    ];
    
    return createMenuCategory('Pasta', pastaItems);
}

// Create Pizza menu section
function createPizzaMenu() {
    const pizzaItems = [
        {
            name: 'Pizza Margherita',
            description: 'San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil',
            price: '$18'
        },
        {
            name: 'Pizza Pepperoni',
            description: 'Tomato sauce, mozzarella, and spicy Italian pepperoni',
            price: '$20'
        },
        {
            name: 'Pizza Quattro Stagioni',
            description: 'Four seasons pizza with artichokes, mushrooms, ham, and olives',
            price: '$24'
        },
        {
            name: 'Pizza Prosciutto e Funghi',
            description: 'Tomato sauce, mozzarella, prosciutto di Parma, and fresh mushrooms',
            price: '$25'
        },
        {
            name: 'Pizza Bianca',
            description: 'White pizza with ricotta, mozzarella, garlic, and rosemary',
            price: '$19'
        }
    ];
    
    return createMenuCategory('Pizza', pizzaItems);
}

// Create Secondi (Main Courses) menu section
function createSecondMenu() {
    const secondItems = [
        {
            name: 'Osso Buco alla Milanese',
            description: 'Braised veal shanks with saffron risotto and gremolata',
            price: '$34'
        },
        {
            name: 'Pollo Parmigiana',
            description: 'Breaded chicken breast with tomato sauce and melted mozzarella',
            price: '$28'
        },
        {
            name: 'Branzino in Crosta di Sale',
            description: 'Mediterranean sea bass baked in sea salt crust with herbs',
            price: '$32'
        },
        {
            name: 'Vitello Tonnato',
            description: 'Slow-cooked veal with tuna and caper sauce, served cold',
            price: '$30'
        }
    ];
    
    return createMenuCategory('Secondi Piatti', secondItems);
}

// Create Dessert menu section
function createDessertMenu() {
    const dessertItems = [
        {
            name: 'Tiramisu',
            description: 'Classic Italian dessert with mascarpone, coffee, and cocoa',
            price: '$12'
        },
        {
            name: 'Panna Cotta',
            description: 'Vanilla panna cotta with mixed berry coulis',
            price: '$10'
        },
        {
            name: 'Cannoli Siciliani',
            description: 'Crispy pastry shells filled with sweet ricotta and chocolate chips',
            price: '$11'
        },
        {
            name: 'Gelato',
            description: 'Artisanal gelato - ask your server for today\'s flavors',
            price: '$8'
        }
    ];
    
    return createMenuCategory('Dolci', dessertItems);
}

// Create Beverage menu section
function createBeverageMenu() {
    const beverageItems = [
        {
            name: 'Italian Wine Selection',
            description: 'Curated selection of reds and whites from various Italian regions',
            price: '$8-45'
        },
        {
            name: 'Espresso',
            description: 'Traditional Italian espresso made with premium beans',
            price: '$4'
        },
        {
            name: 'Cappuccino',
            description: 'Perfect blend of espresso, steamed milk, and foam',
            price: '$5'
        },
        {
            name: 'Italian Sodas',
            description: 'Sparkling water, Aranciata, Limonata, and Chinotto',
            price: '$4'
        }
    ];
    
    return createMenuCategory('Bevande', beverageItems);
}

// Utility function to create a menu category section
function createMenuCategory(categoryName, items) {
    const category = document.createElement('div');
    category.className = 'menu-category';
    
    // Category title
    const title = document.createElement('h3');
    title.textContent = categoryName;
    category.appendChild(title);
    
    // Menu grid container
    const menuGrid = document.createElement('div');
    menuGrid.className = 'menu-grid';
    
    // Create menu items
    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        
        menuItem.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
            </div>
            <div class="item-price">${item.price}</div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
    
    category.appendChild(menuGrid);
    return category;
}