// Home page module - creates and manages home page content
export default  function loadHome(container) {
    // Create hero section
    const hero = createHeroSection();
    
    // Create features section 
    const features = createFeaturesSection();
    
    // Append sections to container
    container.appendChild(hero);
    container.appendChild(features);
}

// Create the main hero section with restaurant introduction
function createHeroSection() {
    const heroSection = document.createElement('section');
    heroSection.className = 'hero';
    
    heroSection.innerHTML = `
        <h1>Welcome to Giuseppe's Ristorante</h1>
        <p>Experience authentic Italian cuisine in the heart of the city. Our family recipes have been passed down through four generations, bringing you the true taste of Italy with every bite.</p>
        <p>From handmade pasta to wood-fired pizzas, every dish is crafted with love, tradition, and the finest ingredients imported directly from Italy.</p>
    `;
    
    return heroSection;
}

// Create the features section highlighting restaurant qualities
function createFeaturesSection() {
    const featuresSection = document.createElement('section');
    featuresSection.className = 'features';
    
    // Feature data
    const features = [
        {
            title: 'Authentic Recipes',
            description: 'Traditional Italian recipes passed down through generations, using only the finest imported ingredients from various regions of Italy.'
        },
        {
            title: 'Fresh Ingredients',
            description: 'We source the freshest local produce daily and import specialty items directly from Italy to ensure authentic flavors in every dish.'
        },
        {
            title: 'Family Atmosphere',
            description: 'Enjoy a warm, welcoming environment perfect for family dinners, romantic dates, or celebrating special occasions with friends.'
        },
        {
            title: 'Expert Chefs',
            description: 'Our master chefs trained in Italy bring decades of experience and passion for Italian cuisine to your table.'
        },
        {
            title: 'Wine Selection',
            description: 'Carefully curated selection of Italian wines from renowned vineyards, perfectly paired with our authentic dishes.'
        },
        {
            title: 'Private Events',
            description: 'Host your special celebrations in our private dining room, complete with customized menus and dedicated service.'
        }
    ];
    
    // Create feature cards
    features.forEach(feature => {
        const featureCard = document.createElement('div');
        featureCard.className = 'feature-card';
        
        featureCard.innerHTML = `
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        `;
        
        featuresSection.appendChild(featureCard);
    });
    
    return featuresSection;
}