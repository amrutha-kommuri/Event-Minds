// EventMinds - AI-Powered Event Management System

// Mock Vendor Database (would normally come from Pinecone/backend)
const mockVendors = [
    {
        id: 1,
        name: "DJ Snake",
        type: "DJ",
        description: "Specializes in EDM and Bollywood remixes. High energy performances with professional sound systems. Known for creating electric atmospheres at college fests and parties.",
        price: "₹50,000",
        rating: 4.8,
        specialties: ["EDM", "Bollywood", "High Energy", "Professional Setup"]
    },
    {
        id: 2,
        name: "Royal Catering",
        type: "Caterer",
        description: "Premium catering service specializing in spicy street food with rustic stall setups. Authentic flavors, traditional presentation, perfect for festivals and outdoor events.",
        price: "₹200 per plate",
        rating: 4.9,
        specialties: ["Street Food", "Spicy Cuisine", "Rustic Setup", "Traditional"]
    },
    {
        id: 3,
        name: "Moody Lens Photography",
        type: "Photographer",
        description: "Candid photographer capturing moody, atmospheric shots. Specializes in low-light photography with dramatic compositions. Perfect for capturing authentic moments.",
        price: "₹30,000",
        rating: 4.7,
        specialties: ["Candid", "Moody", "Low Light", "Dramatic"]
    },
    {
        id: 4,
        name: "Neon Dreams Decor",
        type: "Decorator",
        description: "Cyberpunk and futuristic event decoration. Specializes in neon lights, LED installations, and modern tech-themed setups. Perfect for hackathons and tech events.",
        price: "₹1,00,000",
        rating: 4.6,
        specialties: ["Cyberpunk", "Neon", "Futuristic", "Tech Theme"]
    },
    {
        id: 5,
        name: "Classic Elegance",
        type: "Photographer",
        description: "Wedding and event photographer with elegant, timeless style. Captures beautiful portraits and formal event documentation.",
        price: "₹40,000",
        rating: 4.8,
        specialties: ["Elegant", "Formal", "Portraits", "Wedding"]
    },
    {
        id: 6,
        name: "Spice Route Catering",
        type: "Caterer",
        description: "Authentic Indian street food with modern twist. Rustic presentation with contemporary flavors. Perfect for college events and festivals.",
        price: "₹180 per plate",
        rating: 4.5,
        specialties: ["Street Food", "Indian", "Rustic", "Modern Twist"]
    },
    {
        id: 7,
        name: "Bass Drop DJ",
        type: "DJ",
        description: "Electronic music specialist focusing on deep bass and progressive house. Creates immersive sound experiences with state-of-the-art equipment.",
        price: "₹45,000",
        rating: 4.7,
        specialties: ["Electronic", "Bass", "Progressive", "Immersive"]
    },
    {
        id: 8,
        name: "Rustic Charm Decor",
        type: "Decorator",
        description: "Wedding and event decorator specializing in rustic, pastel-themed setups. Vintage elements with modern touches. Perfect for outdoor weddings.",
        price: "₹80,000",
        rating: 4.9,
        specialties: ["Rustic", "Pastel", "Vintage", "Outdoor"]
    },
    {
        id: 9,
        name: "Spice Street Kitchen",
        type: "Caterer",
        description: "Authentic street food specialist with rustic stall setups. Specializes in spicy Indian street food with traditional presentation. Perfect for festivals and outdoor events.",
        price: "₹150 per plate",
        rating: 4.7,
        specialties: ["Street Food", "Spicy", "Rustic", "Stall Setup", "Traditional"]
    },
    {
        id: 10,
        name: "Candid Moments Photography",
        type: "Photographer",
        description: "Specializes in capturing candid, moody shots with dramatic lighting. Known for authentic, emotional photography that tells a story.",
        price: "₹35,000",
        rating: 4.8,
        specialties: ["Candid", "Moody", "Dramatic", "Authentic", "Low Light"]
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupFileUpload();
    initializeDashboard();
    setupScrollAnimations();
});

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Add animation class when element comes into view
                const animationClasses = [
                    'slideInFromLeft', 'slideInFromRight', 
                    'slideInFromTop', 'slideInFromBottom', 
                    'scaleIn', 'rotateIn', 'fadeInUp'
                ];
                
                // Choose a random animation class if none is specified
                if (!entry.target.classList.contains('animated')) {
                    const randomAnimation = animationClasses[Math.floor(Math.random() * animationClasses.length)];
                    entry.target.classList.add(randomAnimation);
                    entry.target.classList.add('animated');
                }
            }
        });
    }, observerOptions);

    // Observe all elements that should animate
    const elementsToAnimate = [
        '.feature-card', 
        '.user-card', 
        '.section-header', 
        '.action-btn',
        '.vendor-card',
        '.arch-card',
        '.workflow-item',
        '.creator-card',
        '.greeting-card',
        '.floating-card',
        '.hero-title',
        '.hero-subtitle',
        '.hero-description',
        '.feature-panel',
        '.social-links',
        '.footer-section',
        '.footer-bottom'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            if (!el.classList.contains('fade-in-up')) {
                el.classList.add('fade-in-up');
            }
            observer.observe(el);
        });
    });
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            navMenu.classList.remove('active');
        });
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    window.addEventListener('scroll', updateActiveNav);
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

function scrollToSection(sectionId) {
    // Ensure sectionId starts with #
    const id = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
    const section = document.querySelector(id);
    if (section) {
        const offset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Dashboard Feature Panels
function showFeature(featureName) {
    // Hide all panels
    document.querySelectorAll('.feature-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    // Show selected panel
    const panel = document.getElementById(`${featureName}-panel`);
    if (panel) {
        panel.classList.add('active');
        scrollToSection('#dashboard');
    }
}

// Feature card interactions for small feature cards
function setupFeatureCardInteractions() {
    const featureCards = document.querySelectorAll('.feature-card-small');
    
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const featureName = this.getAttribute('data-feature');
            
            // Hide all feature details
            document.querySelectorAll('.feature-detail').forEach(detail => {
                detail.classList.remove('active');
            });
            
            // Show the selected feature detail
            const detail = document.getElementById(`${featureName}-detail`);
            if (detail) {
                detail.classList.add('active');
                
                // Scroll to the details
                detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Add active class to the clicked card
                featureCards.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Initialize feature card interactions
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupFeatureCardInteractions);
} else {
    setupFeatureCardInteractions();
}

function initializeDashboard() {
    // Show first panel by default
    showFeature('vendor-search');
}

// 1. Vibe-Match Vendor Search (Semantic Search Simulation)
function searchVendors() {
    const query = document.getElementById('vendorSearchInput').value.trim();
    const resultsDiv = document.getElementById('vendorResults');
    const searchBtn = document.querySelector('#vendor-search-panel .btn-primary');

    if (!query) {
        resultsDiv.innerHTML = `
            <div class="info-message">
                <i class="fas fa-lightbulb"></i>
                <p>Please enter a description to search for vendors</p>
            </div>
        `;
        return;
    }

    // Show loading state
    if (searchBtn) {
        searchBtn.classList.add('loading');
        searchBtn.disabled = true;
    }
    resultsDiv.innerHTML = '<div class="info-message"><i class="fas fa-spinner fa-spin"></i><p>Searching vendors...</p></div>';

    // Simulate semantic search (in real app, this would query Pinecone)
    setTimeout(() => {
        const matchedVendors = performSemanticSearch(query);
        
        // Remove loading state
        if (searchBtn) {
            searchBtn.classList.remove('loading');
            searchBtn.disabled = false;
        }
    
        if (matchedVendors.length === 0) {
            resultsDiv.innerHTML = `
                <div class="info-message">
                    <i class="fas fa-search"></i>
                    <p>No vendors found matching your description. Try different keywords or broader terms.</p>
                </div>
            `;
            return;
        }

        // Show results with match indicators
        resultsDiv.innerHTML = `
            <div class="results-header">
                <h4>Found ${matchedVendors.length} matching vendor${matchedVendors.length !== 1 ? 's' : ''}</h4>
            </div>
            ${matchedVendors.map(vendor => `
                <div class="vendor-card">
                    <div class="vendor-header">
                        <h4>${vendor.name}</h4>
                        <span class="vendor-type-badge">${vendor.type}</span>
                    </div>
                    <p>${vendor.description}</p>
                    <div class="vendor-specialties">
                        ${vendor.specialties.map(spec => `<span class="specialty-tag">${spec}</span>`).join('')}
                    </div>
                    <div class="vendor-meta">
                        <span class="vendor-price">${vendor.price}</span>
                        <span class="vendor-rating">
                            <i class="fas fa-star"></i> ${vendor.rating}
                        </span>
                    </div>
                </div>
            `).join('')}
        `;
    }, 800);
}

// Enhanced semantic search with better matching
function performSemanticSearch(query) {
    const queryLower = query.toLowerCase();
    const keywords = extractKeywords(queryLower);
    
    // Expanded semantic mapping with synonyms and related terms
    const semanticMap = {
        // Vendor types
        'photographer': ['photographer', 'photo', 'photography', 'camera', 'shoot', 'pictures', 'images', 'capture', 'lens'],
        'caterer': ['caterer', 'catering', 'food', 'cuisine', 'meal', 'dining', 'restaurant', 'chef', 'kitchen'],
        'dj': ['dj', 'disc jockey', 'music', 'sound', 'audio', 'playlist', 'mix', 'turntable', 'beat'],
        'decorator': ['decorator', 'decoration', 'decor', 'design', 'setup', 'arrangement', 'styling', 'theme', 'ambiance'],
        
        // Styles and attributes
        'candid': ['candid', 'natural', 'unposed', 'authentic', 'spontaneous', 'real', 'genuine'],
        'moody': ['moody', 'atmospheric', 'dramatic', 'dark', 'emotional', 'intense', 'cinematic'],
        'spicy': ['spicy', 'hot', 'fiery', 'pungent', 'zesty', 'bold', 'flavorful', 'tangy'],
        'street': ['street', 'street food', 'outdoor', 'stall', 'vendor', 'market', 'sidewalk'],
        'rustic': ['rustic', 'country', 'rural', 'traditional', 'vintage', 'old-fashioned', 'wooden', 'natural'],
        'stall': ['stall', 'booth', 'stand', 'counter', 'kiosk', 'setup'],
        'edm': ['edm', 'electronic', 'dance', 'house', 'techno', 'trance', 'electronic music'],
        'bollywood': ['bollywood', 'indian', 'hindi', 'desi', 'bhangra', 'punjabi'],
        'neon': ['neon', 'glow', 'bright', 'luminous', 'fluorescent', 'vibrant', 'electric'],
        'cyberpunk': ['cyberpunk', 'futuristic', 'sci-fi', 'tech', 'digital', 'neon', 'holographic'],
        'elegant': ['elegant', 'sophisticated', 'refined', 'classy', 'luxurious', 'premium', 'upscale'],
        'high energy': ['high energy', 'energetic', 'lively', 'dynamic', 'vibrant', 'exciting', 'powerful'],
        'professional': ['professional', 'expert', 'skilled', 'experienced', 'quality', 'premium']
    };
    
    // Calculate relevance scores for each vendor
    const vendorScores = mockVendors.map(vendor => {
        const vendorText = `${vendor.name} ${vendor.description} ${vendor.specialties.join(' ')} ${vendor.type}`.toLowerCase();
        let score = 0;
        const matchedTerms = [];
        
        // Direct keyword matching (higher weight)
        keywords.forEach(keyword => {
            if (vendorText.includes(keyword)) {
                score += 5;
                matchedTerms.push(keyword);
            }
        });
        
        // Semantic matching through synonym map
        Object.keys(semanticMap).forEach(term => {
            const synonyms = semanticMap[term];
            const queryHasTerm = synonyms.some(syn => queryLower.includes(syn));
            const vendorHasTerm = synonyms.some(syn => vendorText.includes(syn));
            
            if (queryHasTerm && vendorHasTerm) {
                score += 4;
                matchedTerms.push(term);
            }
        });
        
        // Type matching (very important)
        Object.keys(semanticMap).forEach(type => {
            if (['photographer', 'caterer', 'dj', 'decorator'].includes(type)) {
                const synonyms = semanticMap[type];
                const queryHasType = synonyms.some(syn => queryLower.includes(syn));
                if (queryHasType && vendor.type.toLowerCase() === type) {
                    score += 10;
                    matchedTerms.push(type);
                }
            }
        });
        
        // Specialty matching
        vendor.specialties.forEach(specialty => {
            const specialtyLower = specialty.toLowerCase();
            if (queryLower.includes(specialtyLower)) {
                score += 6;
                matchedTerms.push(specialty);
            }
            
            // Check synonyms for specialties
            Object.keys(semanticMap).forEach(term => {
                if (semanticMap[term].includes(specialtyLower) && queryLower.includes(term)) {
                    score += 4;
                }
            });
        });
        
        // Partial word matching (fuzzy matching)
        keywords.forEach(keyword => {
            if (keyword.length > 3) {
                // Check if any word in vendor text starts with or contains the keyword
                const vendorWords = vendorText.split(/\s+/);
                vendorWords.forEach(word => {
                    if (word.includes(keyword) || keyword.includes(word)) {
                        score += 2;
                    }
                });
            }
        });
        
        // Description quality match
        if (vendor.description.toLowerCase().includes(queryLower.substring(0, 10))) {
            score += 3;
        }
        
        return { vendor, score, matchedTerms: [...new Set(matchedTerms)] };
    });
    
    // Filter vendors with score > 0 and sort by score (descending)
    const relevantVendors = vendorScores
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map(item => item.vendor);
    
    // If no exact matches, return related vendors (lower threshold)
    if (relevantVendors.length === 0) {
        return vendorScores
            .filter(item => item.score >= 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
            .map(item => item.vendor);
    }
    
    return relevantVendors;
}

function extractKeywords(text) {
    // Enhanced keyword extraction
    const stopWords = ['a', 'an', 'the', 'is', 'are', 'was', 'were', 'who', 'which', 'that', 'with', 'for', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'from', 'of', 'as', 'by', 'i', 'need', 'want', 'looking', 'for'];
    
    // Remove punctuation and split
    const cleaned = text.replace(/[^\w\s]/g, ' ').toLowerCase();
    const words = cleaned.split(/\s+/);
    
    // Filter out stop words and short words, keep meaningful terms
    const keywords = words.filter(word => 
        word.length > 2 && 
        !stopWords.includes(word) &&
        !/^\d+$/.test(word) // Exclude pure numbers
    );
    
    // Also extract phrases (2-3 word combinations)
    const phrases = [];
    for (let i = 0; i < words.length - 1; i++) {
        const phrase = `${words[i]} ${words[i + 1]}`;
        if (phrase.length > 5 && !stopWords.includes(words[i]) && !stopWords.includes(words[i + 1])) {
            phrases.push(phrase);
        }
    }
    
    return [...new Set([...keywords, ...phrases])];
}

// 2. Contract Analysis (RAG Simulation)
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('contractFile');

    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary-color)';
    });
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--border-color)';
    });
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border-color)';
        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/pdf') {
            analyzeContract(file);
        }
    });
}

function handleContractUpload(event) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
        analyzeContract(file);
    }
}

function analyzeContract(file) {
    const analysisDiv = document.getElementById('contractAnalysis');
    const riskItemsDiv = document.getElementById('riskItems');
    const uploadArea = document.getElementById('uploadArea');

    // Show loading
    uploadArea.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        <p>Analyzing contract...</p>
    `;

    // Simulate RAG analysis (in real app, this would use Gemini AI with RAG)
    setTimeout(() => {
        uploadArea.style.display = 'none';
        analysisDiv.style.display = 'block';

        // Mock risk analysis results
        const risks = [
            {
                type: 'danger',
                clause: 'Clause 4.2 - Cancellation Policy',
                description: 'Warning: Clause 4.2 allows the vendor to cancel within 24 hours without providing a refund. This is non-standard and risky for event organizers.',
                recommendation: 'Request modification to include minimum 7-day notice period with partial refund.'
            },
            {
                type: 'warning',
                clause: 'Clause 9.1 - Overtime Charges',
                description: 'The contract states double charges for every hour past 10 PM. This is higher than industry standard (typically 1.5x).',
                recommendation: 'Negotiate overtime rate to 1.5x or clarify exact end time in contract.'
            },
            {
                type: 'danger',
                clause: 'Clause 12.3 - Hidden Fees',
                description: 'Equipment setup fee is mentioned in fine print but not included in quoted price. This could add 20% to total cost.',
                recommendation: 'Request all-inclusive pricing or detailed breakdown before signing.'
            }
        ];

        riskItemsDiv.innerHTML = risks.map(risk => `
            <div class="risk-item ${risk.type === 'warning' ? 'warning' : ''}">
                <h5>${risk.clause}</h5>
                <p>${risk.description}</p>
                <p><strong>Recommendation:</strong> ${risk.recommendation}</p>
            </div>
        `).join('');

        showNotification('Contract analysis complete!', 'success');
    }, 2000);
}

// 3. Run of Show Generator
function generateSchedule(event) {
    event.preventDefault();
    
    const eventType = document.getElementById('eventType').value;
    const duration = parseInt(document.getElementById('eventDuration').value);
    const activities = document.getElementById('keyActivities').value.split(',').map(a => a.trim());
    const startDateTime = new Date(document.getElementById('startDateTime').value);

    const scheduleOutput = document.getElementById('scheduleOutput');
    const timeline = document.getElementById('timeline');

    // Show loading
    timeline.innerHTML = '<p>Generating schedule...</p>';

    // Simulate AI generation (in real app, this would use Gemini AI)
    setTimeout(() => {
        const schedule = generateAISchedule(eventType, duration, activities, startDateTime);
        
        timeline.innerHTML = schedule.map(item => `
            <div class="timeline-item">
                <div class="timeline-time">${item.time}</div>
                <div class="timeline-activity">${item.activity}</div>
            </div>
        `).join('');

        scheduleOutput.style.display = 'block';
        showNotification('Schedule generated successfully!', 'success');
    }, 1500);
}

function generateAISchedule(eventType, duration, activities, startTime) {
    const schedule = [];
    let currentTime = new Date(startTime);
    
    // AI logic for scheduling
    const activityDurations = {
        'opening ceremony': 30,
        'lunch': 60,
        'dinner': 90,
        'coding': 120,
        'judging': 60,
        'awards': 30,
        'networking': 45,
        'workshop': 90,
        'keynote': 60,
        'break': 15
    };

    activities.forEach((activity, index) => {
        const activityLower = activity.toLowerCase();
        let duration = 60; // default
        
        // Smart duration assignment
        Object.keys(activityDurations).forEach(key => {
            if (activityLower.includes(key)) {
                duration = activityDurations[key];
            }
        });

        // Add buffer time between activities (except first)
        if (index > 0) {
            currentTime = new Date(currentTime.getTime() + 15 * 60000); // 15 min buffer
        }

        const timeStr = currentTime.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });

        schedule.push({
            time: timeStr,
            activity: activity
        });

        currentTime = new Date(currentTime.getTime() + duration * 60000);
    });

    return schedule;
}

// 4. Theme & Moodboard Creator
function generateMoodboard() {
    const theme = document.getElementById('themeInput').value.trim();
    const output = document.getElementById('moodboardOutput');
    const palette = document.getElementById('colorPalette');
    const description = document.getElementById('visualDescription');

    if (!theme) {
        showNotification('Please enter a theme description', 'warning');
        return;
    }

    // Show loading
    output.style.display = 'block';
    palette.innerHTML = '<p>Generating color palette...</p>';
    description.innerHTML = '<p>Creating visual description...</p>';

    // Simulate AI generation (in real app, this would use Gemini AI)
    setTimeout(() => {
        const moodboard = generateAIMoodboard(theme);
        
        palette.innerHTML = moodboard.colors.map(color => `
            <div class="color-swatch">
                <div class="color-box" style="background: ${color.hex};"></div>
                <span class="color-code">${color.hex}</span>
            </div>
        `).join('');

        description.innerHTML = `
            <h4>Visual Description</h4>
            <p>${moodboard.description}</p>
            <h4 style="margin-top: 1.5rem;">Design Elements</h4>
            <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
                ${moodboard.elements.map(el => `<li>${el}</li>`).join('')}
            </ul>
        `;

        showNotification('Moodboard generated!', 'success');
    }, 2000);
}

function generateAIMoodboard(theme) {
    const themeLower = theme.toLowerCase();
    
    // AI-generated moodboard based on theme
    if (themeLower.includes('cyberpunk') || themeLower.includes('neon')) {
        return {
            colors: [
                { hex: '#00FFFF', name: 'Cyan' },
                { hex: '#FF00FF', name: 'Magenta' },
                { hex: '#000000', name: 'Black' },
                { hex: '#1A1A2E', name: 'Dark Blue' },
                { hex: '#FF0080', name: 'Hot Pink' }
            ],
            description: 'A futuristic cyberpunk aesthetic with vibrant neon lights creating an electric atmosphere. Dark spaces illuminated by glowing cyan and magenta accents, creating depth and contrast. Holographic elements and digital glitch effects add to the tech-forward vibe.',
            elements: [
                'Neon LED strip lighting in cyan and magenta',
                'Holographic projection displays',
                'Dark matte surfaces with reflective accents',
                'Digital typography with glitch effects',
                'Geometric patterns with neon outlines'
            ]
        };
    } else if (themeLower.includes('rustic') || themeLower.includes('pastel')) {
        return {
            colors: [
                { hex: '#F5E6D3', name: 'Cream' },
                { hex: '#E8B4B8', name: 'Dusty Rose' },
                { hex: '#A8D5BA', name: 'Sage Green' },
                { hex: '#D4A5A5', name: 'Blush' },
                { hex: '#F7F3E9', name: 'Ivory' }
            ],
            description: 'A romantic rustic theme with soft pastel colors creating a warm, inviting atmosphere. Natural textures like wood and burlap combined with delicate floral arrangements. Vintage elements with modern touches for a timeless yet contemporary feel.',
            elements: [
                'Wooden crates and barrels as decor pieces',
                'Pastel-colored fabric drapes and bunting',
                'Vintage lanterns with soft candlelight',
                'Wildflower arrangements in mason jars',
                'Burlap table runners with lace accents'
            ]
        };
    } else {
        // Default elegant theme
        return {
            colors: [
                { hex: '#2C3E50', name: 'Navy' },
                { hex: '#E74C3C', name: 'Crimson' },
                { hex: '#ECF0F1', name: 'Silver' },
                { hex: '#34495E', name: 'Slate' },
                { hex: '#F39C12', name: 'Gold' }
            ],
            description: 'An elegant and sophisticated event design with a classic color palette. Rich textures and refined details create a luxurious atmosphere. Balanced composition with both bold statements and subtle accents.',
            elements: [
                'Luxurious fabric draping in rich colors',
                'Crystal and metallic accents',
                'Sophisticated centerpieces',
                'Professional lighting design',
                'Premium materials and finishes'
            ]
        };
    }
}

// 5. Smart Budget Allocator
let budgetChart = null;

function allocateBudget(event) {
    event.preventDefault();
    
    const totalBudget = parseFloat(document.getElementById('totalBudget').value);
    const priorities = document.getElementById('budgetPriorities').value.toLowerCase();
    
    const output = document.getElementById('budgetOutput');
    const breakdown = document.getElementById('budgetBreakdown');

    // Show loading
    output.style.display = 'block';
    breakdown.innerHTML = '<p>Calculating optimal budget allocation...</p>';

    // Simulate AI allocation (in real app, this would use Gemini AI with industry data)
    setTimeout(() => {
        const allocation = generateAIBudget(totalBudget, priorities);
        
        // Create pie chart
        createBudgetChart(allocation);
        
        // Show breakdown
        breakdown.innerHTML = allocation.categories.map(cat => `
            <div class="budget-item">
                <h5>${cat.name}</h5>
                <div class="amount">₹${cat.amount.toLocaleString('en-IN')}</div>
                <div class="percentage">${cat.percentage}% of total</div>
            </div>
        `).join('');

        showNotification('Budget allocated successfully!', 'success');
    }, 1500);
}

function generateAIBudget(total, priorities) {
    // Industry standard ratios (would come from database in real app)
    const baseRatios = {
        catering: 0.30,
        venue: 0.20,
        decor: 0.15,
        sound: 0.10,
        photography: 0.08,
        lighting: 0.07,
        miscellaneous: 0.10
    };

    // Adjust based on priorities
    const adjustedRatios = { ...baseRatios };
    
    if (priorities.includes('food') || priorities.includes('catering')) {
        adjustedRatios.catering = 0.40;
        adjustedRatios.decor = 0.10;
        adjustedRatios.miscellaneous = 0.05;
    }
    
    if (priorities.includes('decor') || priorities.includes('decoration')) {
        adjustedRatios.decor = 0.25;
        adjustedRatios.catering = 0.25;
    }
    
    if (priorities.includes('sound') || priorities.includes('music')) {
        adjustedRatios.sound = 0.15;
        adjustedRatios.photography = 0.06;
    }

    // Normalize to ensure total is 100%
    const totalRatio = Object.values(adjustedRatios).reduce((a, b) => a + b, 0);
    Object.keys(adjustedRatios).forEach(key => {
        adjustedRatios[key] = (adjustedRatios[key] / totalRatio) * 100;
    });

    return {
        categories: Object.keys(adjustedRatios).map(name => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            amount: Math.round((total * adjustedRatios[name]) / 100),
            percentage: adjustedRatios[name].toFixed(1)
        }))
    };
}

function createBudgetChart(allocation) {
    const ctx = document.getElementById('budgetChart');
    
    if (budgetChart) {
        budgetChart.destroy();
    }

    const colors = [
        '#6366f1', '#8b5cf6', '#ec4899', '#10b981',
        '#f59e0b', '#ef4444', '#6b7280'
    ];

    budgetChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: allocation.categories.map(c => c.name),
            datasets: [{
                data: allocation.categories.map(c => c.amount),
                backgroundColor: colors.slice(0, allocation.categories.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = '₹' + context.parsed.toLocaleString('en-IN');
                            const percentage = allocation.categories[context.dataIndex].percentage + '%';
                            return `${label}: ${value} (${percentage})`;
                        }
                    }
                }
            }
        }
    });
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'warning' ? 'var(--warning-color)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Make functions globally accessible after all definitions
window.scrollToSection = scrollToSection;
window.showFeature = showFeature;
window.searchVendors = searchVendors;
window.generateMoodboard = generateMoodboard;
