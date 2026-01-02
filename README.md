# EventMinds - AI-Powered Event Planner & Vendor Concierge

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [File Structure](#file-structure)
- [Design & UI Elements](#design--ui-elements)
- [Interactive Components](#interactive-components)
- [Color Scheme](#color-scheme)
- [Animation Effects](#animation-effects)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)

## Project Overview

EventMinds is an AI-powered event management system that helps users plan events effortlessly with intelligent tools for vendor search, contract analysis, schedule generation, moodboard creation, and budget allocation. The platform uses advanced AI technologies to streamline event planning processes.

## Features

### Core AI Features
- **Vibe-Match Vendor Search**: Semantic search for vendors based on style and specialty
- **Contract "Gotcha" Detector**: AI-powered contract analysis with risk detection
- **Run of Show Generator**: Automated schedule generation with time logic
- **Theme & Moodboard Creator**: Visual design suggestions with color palettes
- **Smart Budget Allocator**: AI-powered budget recommendations based on industry standards

### UI/UX Features
- Interactive dashboard with feature panels
- Hover effects and animations throughout
- Responsive design for all devices
- Modern gradient backgrounds
- Smooth scrolling navigation
- Dynamic color-changing effects

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern features (flexbox, grid, gradients)
- **Animations**: CSS animations and JavaScript-based scroll triggers
- **Icons**: Font Awesome
- **Charts**: Chart.js for budget visualization
- **APIs**: Gemini AI, Pinecone for vector search (simulated in demo)

## File Structure

```
pp/
├── index.html          # Main HTML file with all sections
├── styles.css          # Comprehensive CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This documentation file
```

## Design & UI Elements

### Layout Structure
- Fixed navigation header with smooth scrolling
- Hero section with animated greeting card
- Features section with small square cards in a single line
- Dashboard section with interactive panels
- About section with centered creators grid
- Unique footer with inspirational quotes

### Visual Elements
- **Backgrounds**: Gradient backgrounds with subtle patterns
- **Cards**: Interactive cards with hover effects and animations
- **Buttons**: Animated buttons with gradient effects
- **Typography**: Inter font family for modern look
- **Icons**: Font Awesome icons throughout

## Interactive Components

### Navigation
- Smooth scrolling to sections
- Active state highlighting
- Mobile-responsive hamburger menu

### Feature Cards
- Small square cards in single line layout
- Hover animations and scaling effects
- Click functionality to show detailed descriptions
- Active state highlighting

### Dashboard Panels
- Interactive feature panels
- Form inputs with validation
- Dynamic content generation
- Chart visualizations

### Hover Effects
- Color-changing effects on interactive elements
- Scale and transform animations
- Glowing shadows and border effects
- Dynamic filter effects

## Color Scheme

### Primary Colors
- **Primary**: #00d4ff (Bright cyan blue)
- **Secondary**: #7b68ee (Soft purple)
- **Accent**: #ff6b6b (Vibrant red)
- **AI Color**: #00ffcc (Bright teal)

### Supporting Colors
- **Text Dark**: #2d3748 (Deep gray)
- **Text Light**: #718096 (Medium gray)
- **Background Light**: #f8f9fa (Soft white)
- **Success**: #00cc99 (Teal green)
- **Warning**: #ffcc00 (Bright yellow)
- **Danger**: #ff6b6b (Red)

### Gradient Combinations
- Hero background: Linear gradient (dark blue to deeper blue)
- Cards: Subtle gradient overlays
- Buttons: Multi-color gradient effects
- Dynamic effects: Rotating hue gradients

## Animation Effects

### CSS Animations
- **fadeInUp**: Fade in with upward movement
- **float**: Gentle floating motion
- **pulse**: Pulsing effect for attention
- **gradientShift**: Animated gradient backgrounds
- **scaleIn**: Scale up entrance animation
- **rotateIn**: Rotate and scale entrance

### Scroll Animations
- Intersection Observer for trigger-on-view
- Random animation assignment to elements
- Smooth entrance effects for all sections
- Staggered animations for visual interest

### Interactive Animations
- Hover-triggered animations
- Dynamic color effects on mouseover
- Button press animations
- Card flip and scaling effects

## Installation & Setup

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Text editor for customization
- Local server (optional for advanced features)

### Basic Setup
1. Clone or download the repository
2. Open `index.html` in your preferred browser
3. All functionality works offline except external API calls

### Advanced Setup (Optional)
1. Set up a local server (e.g., Live Server in VS Code)
2. Enable CORS if making external API calls
3. Configure environment variables for API keys

## Usage

### Navigation
- Use the navigation menu to jump between sections
- Click on feature cards to see detailed descriptions
- Scroll through the page to trigger animations

### Dashboard Features
1. Click on any feature in the dashboard to open the panel
2. Fill in the required fields for each feature
3. Click the action button to generate results
4. View and interact with generated content

### Interactive Elements
- Hover over cards and buttons to see effects
- Click on feature cards in the main section to see details
- Use the mobile menu for navigation on smaller screens

## Customization

### Colors
- Update CSS variables in the `:root` section
- Modify gradients and background colors
- Adjust hover effects and active states

### Animations
- Modify animation durations and timing functions
- Change animation types in CSS classes
- Adjust scroll trigger behavior in JavaScript

### Content
- Edit text content in `index.html`
- Update feature descriptions and details
- Modify creator information in the about section
- Customize the footer quote and links

### Layout
- Adjust grid and flexbox properties
- Modify responsive breakpoints
- Change card sizes and spacing
- Update section padding and margins

## Troubleshooting

### Common Issues
- **Animations not working**: Check browser compatibility (requires modern browser)
- **Images not loading**: Verify internet connection for external images
- **JavaScript errors**: Check browser console for specific errors
- **Layout issues**: Verify all HTML elements are properly closed

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Tips
- Minimize external requests for faster loading
- Optimize images for web use
- Use efficient CSS selectors
- Reduce unnecessary animations on lower-end devices

## License

This project is created for demonstration purposes. Feel free to use and modify for your own projects.

## Acknowledgments

- Font Awesome for icons
- Chart.js for data visualization
- Unsplash for background images
- Google Fonts for typography