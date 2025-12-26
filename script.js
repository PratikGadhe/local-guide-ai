// Dhule Local Street Food Guide - Recommendation Engine
// Based on local knowledge from Dhule, Maharashtra

// Data Models - Strictly based on product.md information
const DHULE_FOOD_DATA = {
    // Food areas as mentioned in product.md
    areas: {
        'deopur-food-park': {
            id: 'deopur-food-park',
            name: 'Deopur Food Park',
            description: 'Well-known food park where many street food stalls are located in one place',
            location: 'Deopur',
            peakHours: 'Evening (5 PM - 9 PM)',
            characteristics: ['Family-oriented', 'Multiple stalls', 'Evening destination'],
            culturalContext: 'Families and groups visit this area in the evening to try different varieties of street food'
        },
        'agra-road-khau-gali': {
            id: 'agra-road-khau-gali',
            name: 'Agra Road Khau Gali',
            description: 'Popular Khau Gali with many food stalls offering wide variety of snacks and fast food',
            location: 'Agra Road',
            peakHours: 'Evening and Night (5 PM - Late)',
            characteristics: ['Diverse options', 'Active evening/night', 'Snacks and fast food'],
            culturalContext: 'Especially active during evening and night hours with wide variety of options'
        },
        'deopur-breakfast': {
            id: 'deopur-breakfast',
            name: 'Deopur Breakfast Area',
            description: 'Famous for morning breakfast spots, especially Shyam Pohe',
            location: 'Deopur',
            peakHours: 'Morning (7 AM - 11 AM)',
            characteristics: ['Morning specialties', 'Poha varieties', 'Pre-work dining'],
            culturalContext: 'Most popular place is Shyam Pohe which offers different varieties of poha'
        }
    },

    // Food items - Only those explicitly mentioned in product.md
    items: {
        // Morning items (7 AM - 11 AM) - Light breakfast before work/college
        'poha': {
            id: 'poha',
            name: 'Poha',
            description: 'Light breakfast item, especially famous at Shyam Pohe',
            timeSlots: ['morning'],
            areas: ['deopur-breakfast'],
            spiceLevel: 'mild',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Most popular breakfast choice, eaten before work or college'
        },
        'chai': {
            id: 'chai',
            name: 'Chai',
            description: 'Traditional tea, perfect morning companion',
            timeSlots: ['morning'],
            areas: ['deopur-breakfast'],
            spiceLevel: 'mild',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Essential morning beverage in Dhule culture'
        },
        'kachori': {
            id: 'kachori',
            name: 'Kachori',
            description: 'Light breakfast snack',
            timeSlots: ['morning'],
            areas: ['deopur-breakfast'],
            spiceLevel: 'medium',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Popular morning snack before work or college'
        },
        'samosa': {
            id: 'samosa',
            name: 'Samosa',
            description: 'Light breakfast snack',
            timeSlots: ['morning'],
            areas: ['deopur-breakfast'],
            spiceLevel: 'medium',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Common breakfast choice in Dhule'
        },

        // Afternoon items (12 PM - 4 PM) - Casual hangouts with friends/family
        'pizza': {
            id: 'pizza',
            name: 'Pizza',
            description: 'Casual dining option for friends and family outings',
            timeSlots: ['afternoon'],
            areas: ['agra-road-khau-gali'],
            spiceLevel: 'mild',
            suitableFor: ['family', 'young_people'],
            isAffordable: true,
            culturalSignificance: 'Popular for afternoon hangouts with friends or family'
        },
        'burgers': {
            id: 'burgers',
            name: 'Burgers',
            description: 'Fast food option for casual dining',
            timeSlots: ['afternoon'],
            areas: ['agra-road-khau-gali'],
            spiceLevel: 'mild',
            suitableFor: ['family', 'young_people'],
            isAffordable: true,
            culturalSignificance: 'Preferred for afternoon casual hangouts'
        },

        // Evening items (5 PM - 9 PM) - Most popular street food time, family-oriented
        'vada-pav': {
            id: 'vada-pav',
            name: 'Vada Pav',
            description: 'Popular street food, perfect for evening family outings',
            timeSlots: ['evening'],
            areas: ['deopur-food-park', 'agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Most popular evening street food choice in Dhule'
        },
        'pav-vada': {
            id: 'pav-vada',
            name: 'Pav Vada',
            description: 'Evening street food favorite',
            timeSlots: ['evening'],
            areas: ['deopur-food-park', 'agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Common evening choice when families visit food parks'
        },
        'pani-puri': {
            id: 'pani-puri',
            name: 'Pani Puri',
            description: 'Spicy street snack, evening favorite',
            timeSlots: ['evening'],
            areas: ['deopur-food-park', 'agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Popular evening street food, matches local preference for spicy food'
        },
        'bhajiya': {
            id: 'bhajiya',
            name: 'Bhajiya',
            description: 'Fried snack, perfect for evening',
            timeSlots: ['evening'],
            areas: ['deopur-food-park', 'agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Evening street food that aligns with spicy food preferences'
        },
        'pav-bhaji': {
            id: 'pav-bhaji',
            name: 'Pav Bhaji',
            description: 'Spicy street food, evening specialty',
            timeSlots: ['evening'],
            areas: ['deopur-food-park', 'agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['family', 'all'],
            isAffordable: true,
            culturalSignificance: 'Popular evening choice, matches local love for spicy food'
        },

        // Night items (After 9 PM) - Spicy and filling, popular with young people
        'manchurian': {
            id: 'manchurian',
            name: 'Manchurian',
            description: 'Spicy and filling Chinese dish, night favorite',
            timeSlots: ['night'],
            areas: ['agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['young_people'],
            isAffordable: true,
            culturalSignificance: 'Night food especially popular among young people'
        },
        'noodles': {
            id: 'noodles',
            name: 'Noodles',
            description: 'Chinese street food, spicy and filling',
            timeSlots: ['night'],
            areas: ['agra-road-khau-gali'],
            spiceLevel: 'spicy',
            suitableFor: ['young_people'],
            isAffordable: true,
            culturalSignificance: 'Popular night option for young people in Dhule'
        }
    }
};

// Time slot definitions based on product.md
const TIME_SLOTS = {
    morning: { start: 7, end: 11, label: 'Morning (7 AM - 11 AM)' },
    afternoon: { start: 12, end: 16, label: 'Afternoon (12 PM - 4 PM)' },
    evening: { start: 17, end: 21, label: 'Evening (5 PM - 9 PM)' },
    night: { start: 22, end: 6, label: 'Night (After 9 PM)' }
};

// Recommendation Engine - Core logic following Dhule's food culture
class RecommendationEngine {
    constructor() {
        this.foodData = DHULE_FOOD_DATA;
    }

    /**
     * Get current time slot based on local time
     * Follows Dhule's time-based eating patterns from product.md
     */
    getCurrentTimeSlot() {
        const now = new Date();
        const hour = now.getHours();

        // Morning: 7 AM - 11 AM (breakfast before work/college)
        if (hour >= 7 && hour < 12) {
            return 'morning';
        }
        // Afternoon: 12 PM - 4 PM (casual hangouts)
        else if (hour >= 12 && hour < 17) {
            return 'afternoon';
        }
        // Evening: 5 PM - 9 PM (most popular street food time, family-oriented)
        else if (hour >= 17 && hour < 22) {
            return 'evening';
        }
        // Night: After 9 PM (spicy food for young people)
        else {
            return 'night';
        }
    }

    /**
     * Get recommendations based on time slot
     * Strictly follows product.md time-based preferences
     */
    getRecommendationsByTime(timeSlot) {
        try {
            // Validate time slot
            if (!timeSlot || !TIME_SLOTS[timeSlot]) {
                console.warn(`Invalid time slot: ${timeSlot}. Using current time slot.`);
                timeSlot = this.getCurrentTimeSlot();
            }

            const recommendations = [];
            
            // Filter food items by time slot
            Object.values(this.foodData.items).forEach(item => {
                if (item.timeSlots && item.timeSlots.includes(timeSlot)) {
                    recommendations.push(item);
                }
            });

            // Apply Dhule-specific prioritization based on product.md
            return this.prioritizeByLocalCulture(recommendations, timeSlot);
        } catch (error) {
            console.error('Error getting recommendations by time:', error);
            return this.getFallbackRecommendations();
        }
    }

    /**
     * Get recommendations based on selected area
     * Follows area-specific offerings from product.md
     */
    getRecommendationsByArea(areaId) {
        try {
            // Validate area ID
            if (!areaId || !this.foodData.areas[areaId]) {
                console.warn(`Invalid area ID: ${areaId}`);
                return [];
            }

            const recommendations = [];
            
            Object.values(this.foodData.items).forEach(item => {
                if (item.areas && item.areas.includes(areaId)) {
                    recommendations.push(item);
                }
            });

            return recommendations;
        } catch (error) {
            console.error('Error getting recommendations by area:', error);
            return [];
        }
    }

    /**
     * Get recommendations based on both time and area
     * Combines time-based and location-based filtering
     */
    getRecommendationsByTimeAndArea(timeSlot, areaId) {
        try {
            // Validate inputs
            if (!timeSlot || !TIME_SLOTS[timeSlot]) {
                console.warn(`Invalid time slot: ${timeSlot}. Using current time slot.`);
                timeSlot = this.getCurrentTimeSlot();
            }

            if (!areaId || !this.foodData.areas[areaId]) {
                console.warn(`Invalid area ID: ${areaId}. Falling back to time-based recommendations.`);
                return this.getRecommendationsByTime(timeSlot);
            }

            const recommendations = [];
            
            Object.values(this.foodData.items).forEach(item => {
                if (item.timeSlots && item.areas && 
                    item.timeSlots.includes(timeSlot) && item.areas.includes(areaId)) {
                    recommendations.push(item);
                }
            });

            return this.prioritizeByLocalCulture(recommendations, timeSlot);
        } catch (error) {
            console.error('Error getting recommendations by time and area:', error);
            return this.getFallbackRecommendations();
        }
    }

    /**
     * Prioritize recommendations based on Dhule's local culture
     * Implements specific rules from product.md
     */
    prioritizeByLocalCulture(items, timeSlot) {
        return items.sort((a, b) => {
            // Evening: Prioritize street food items (as per product.md)
            if (timeSlot === 'evening') {
                const streetFoodItems = ['vada-pav', 'pav-vada', 'pani-puri', 'bhajiya', 'pav-bhaji'];
                const aIsStreetFood = streetFoodItems.includes(a.id);
                const bIsStreetFood = streetFoodItems.includes(b.id);
                
                if (aIsStreetFood && !bIsStreetFood) return -1;
                if (!aIsStreetFood && bIsStreetFood) return 1;
            }

            // Night: Prioritize Chinese food (as per product.md)
            if (timeSlot === 'night') {
                const chineseItems = ['manchurian', 'noodles'];
                const aIsChinese = chineseItems.includes(a.id);
                const bIsChinese = chineseItems.includes(b.id);
                
                if (aIsChinese && !bIsChinese) return -1;
                if (!aIsChinese && bIsChinese) return 1;
            }

            // Morning: Prioritize Poha (especially Shyam Pohe as per product.md)
            if (timeSlot === 'morning') {
                if (a.id === 'poha') return -1;
                if (b.id === 'poha') return 1;
            }

            // General prioritization: spicy food preferred (local culture)
            if (a.spiceLevel === 'spicy' && b.spiceLevel !== 'spicy') return -1;
            if (a.spiceLevel !== 'spicy' && b.spiceLevel === 'spicy') return 1;

            // Affordable options preferred (local culture)
            if (a.isAffordable && !b.isAffordable) return -1;
            if (!a.isAffordable && b.isAffordable) return 1;

            return 0;
        });
    }

    /**
     * Get area information
     */
    getAreaInfo(areaId) {
        return this.foodData.areas[areaId];
    }

    /**
     * Get all available areas
     */
    getAllAreas() {
        return Object.values(this.foodData.areas);
    }

    /**
     * Search food items by name or description
     */
    searchFoodItems(query) {
        try {
            if (!query || typeof query !== 'string') {
                return [];
            }

            const searchTerm = query.toLowerCase().trim();
            if (searchTerm === '') {
                return [];
            }

            const results = [];

            Object.values(this.foodData.items).forEach(item => {
                if (item.name && item.description &&
                    (item.name.toLowerCase().includes(searchTerm) || 
                     item.description.toLowerCase().includes(searchTerm))) {
                    results.push(item);
                }
            });

            return results;
        } catch (error) {
            console.error('Error searching food items:', error);
            return [];
        }
    }

    /**
     * Get fallback recommendations when errors occur
     */
    getFallbackRecommendations() {
        try {
            // Return popular items from current time slot
            const currentTimeSlot = this.getCurrentTimeSlot();
            const fallbackItems = [];

            // Get a few popular items for the current time
            Object.values(this.foodData.items).forEach(item => {
                if (item.timeSlots && item.timeSlots.includes(currentTimeSlot)) {
                    fallbackItems.push(item);
                }
            });

            return fallbackItems.slice(0, 3); // Return top 3 items
        } catch (error) {
            console.error('Error getting fallback recommendations:', error);
            return [];
        }
    }
}

// Initialize the recommendation engine
const recommendationEngine = new RecommendationEngine();

// UI Controller - Manages interface interactions and updates
class UIController {
    constructor(recommendationEngine) {
        this.engine = recommendationEngine;
        this.currentTimeSlot = this.engine.getCurrentTimeSlot();
        this.selectedArea = null;
    }

    /**
     * Initialize the UI and set up event listeners
     */
    init() {
        this.setupEventListeners();
        this.updateTimeBasedRecommendations();
        this.populateAreaDropdown();
        this.updateCurrentTimeDisplay();
        
        // Update time display every minute
        setInterval(() => {
            this.updateCurrentTimeDisplay();
        }, 60000);
    }

    /**
     * Set up event listeners for UI interactions
     */
    setupEventListeners() {
        // Time slot dropdown change
        const timeSelect = document.getElementById('time-select');
        if (timeSelect) {
            timeSelect.addEventListener('change', (e) => {
                this.handleTimeSelection(e.target.value);
            });
        }

        // Area dropdown change
        const areaSelect = document.getElementById('area-select');
        if (areaSelect) {
            areaSelect.addEventListener('change', (e) => {
                this.handleAreaSelection(e.target.value);
            });
        }

        // Get recommendations button
        const getRecommendationsBtn = document.getElementById('get-recommendations');
        if (getRecommendationsBtn) {
            getRecommendationsBtn.addEventListener('click', () => {
                this.getRecommendations();
            });
        }

        // Search functionality
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Auto-update every minute to check for time slot changes
        setInterval(() => {
            this.checkTimeSlotChange();
        }, 60000); // Check every minute
    }

    /**
     * Handle time slot selection
     * Updates recommendations based on Dhule's time-based eating patterns
     */
    handleTimeSelection(timeSlot) {
        try {
            if (!timeSlot || !TIME_SLOTS[timeSlot]) {
                console.warn(`Invalid time slot selected: ${timeSlot}`);
                return;
            }

            this.currentTimeSlot = timeSlot;
            console.log(`Time slot changed to: ${timeSlot}`);
            
            // Update recommendations based on new time slot
            if (this.selectedArea) {
                const recommendations = this.engine.getRecommendationsByTimeAndArea(timeSlot, this.selectedArea);
                this.updateRecommendations(recommendations);
            } else {
                const recommendations = this.engine.getRecommendationsByTime(timeSlot);
                this.updateRecommendations(recommendations);
            }
        } catch (error) {
            console.error('Error handling time selection:', error);
            this.showErrorMessage('Unable to update recommendations. Please try again.');
        }
    }

    /**
     * Handle area selection
     * Filters recommendations by selected Dhule food area
     */
    handleAreaSelection(areaId) {
        try {
            this.selectedArea = areaId;
            console.log(`Area selected: ${areaId}`);
            
            if (areaId === 'all') {
                this.selectedArea = null;
                const recommendations = this.engine.getRecommendationsByTime(this.currentTimeSlot);
                this.updateRecommendations(recommendations);
            } else {
                const recommendations = this.engine.getRecommendationsByTimeAndArea(this.currentTimeSlot, areaId);
                this.updateRecommendations(recommendations);
            }
        } catch (error) {
            console.error('Error handling area selection:', error);
            this.showErrorMessage('Unable to filter by area. Please try again.');
        }
    }

    /**
     * Get recommendations based on current selections
     */
    getRecommendations() {
        try {
            let recommendations;
            
            if (this.selectedArea) {
                recommendations = this.engine.getRecommendationsByTimeAndArea(this.currentTimeSlot, this.selectedArea);
            } else {
                recommendations = this.engine.getRecommendationsByTime(this.currentTimeSlot);
            }
            
            this.updateRecommendations(recommendations);
        } catch (error) {
            console.error('Error getting recommendations:', error);
            this.showErrorMessage('Unable to load recommendations. Please refresh the page.');
        }
    }

    /**
     * Update the recommendations display
     */
    updateRecommendations(recommendations) {
        const container = document.getElementById('recommendations-container');
        if (!container) return;

        // Clear previous recommendations
        container.innerHTML = '';

        if (recommendations.length === 0) {
            container.innerHTML = `
                <div class="no-recommendations">
                    <p>No recommendations found for the selected time and area.</p>
                    <p>Try selecting a different time slot or area.</p>
                </div>
            `;
            return;
        }

        // Display current context
        const contextInfo = document.createElement('div');
        contextInfo.className = 'context-info';
        contextInfo.innerHTML = `
            <h3>Recommendations for ${TIME_SLOTS[this.currentTimeSlot].label}</h3>
            ${this.selectedArea ? `<p>Area: ${this.engine.getAreaInfo(this.selectedArea).name}</p>` : ''}
        `;
        container.appendChild(contextInfo);

        // Display recommendations
        recommendations.forEach(item => {
            const itemElement = this.createFoodItemElement(item);
            container.appendChild(itemElement);
        });
    }

    /**
     * Create HTML element for a food item
     */
    createFoodItemElement(item) {
        const element = document.createElement('div');
        element.className = 'food-item';
        
        // Get area names for display
        const areaNames = item.areas.map(areaId => 
            this.engine.getAreaInfo(areaId).name
        ).join(', ');

        element.innerHTML = `
            <div class="food-item-header">
                <h4>${item.name}</h4>
                <span class="spice-level ${item.spiceLevel}">${item.spiceLevel}</span>
            </div>
            <p class="description">${item.description}</p>
            <div class="food-item-details">
                <span class="areas"><strong>Available at:</strong> ${areaNames}</span>
                <span class="suitable-for"><strong>Suitable for:</strong> ${item.suitableFor.join(', ')}</span>
                ${item.isAffordable ? '<span class="affordable">💰 Affordable</span>' : ''}
            </div>
            <p class="cultural-context"><em>${item.culturalSignificance}</em></p>
        `;

        return element;
    }

    /**
     * Handle search functionality
     */
    handleSearch(query) {
        if (query.trim() === '') {
            // If search is empty, show time-based recommendations
            this.getRecommendations();
            return;
        }

        const searchResults = this.engine.searchFoodItems(query);
        this.updateRecommendations(searchResults);
    }

    /**
     * Populate area dropdown with Dhule food areas
     */
    populateAreaDropdown() {
        const areaSelect = document.getElementById('area-select');
        if (!areaSelect) return;

        // Clear existing options except the first one
        areaSelect.innerHTML = '<option value="all">All Areas</option>';

        // Add Dhule food areas
        const areas = this.engine.getAllAreas();
        areas.forEach(area => {
            const option = document.createElement('option');
            option.value = area.id;
            option.textContent = area.name;
            areaSelect.appendChild(option);
        });
    }

    /**
     * Update time-based recommendations automatically
     */
    updateTimeBasedRecommendations() {
        const timeSelect = document.getElementById('time-select');
        if (timeSelect) {
            timeSelect.value = this.currentTimeSlot;
        }
        
        const recommendations = this.engine.getRecommendationsByTime(this.currentTimeSlot);
        this.updateRecommendations(recommendations);
    }

    /**
     * Check if time slot has changed and update accordingly
     * Implements automatic time-based updates as per requirements
     */
    checkTimeSlotChange() {
        const newTimeSlot = this.engine.getCurrentTimeSlot();
        if (newTimeSlot !== this.currentTimeSlot) {
            console.log(`Time slot automatically changed from ${this.currentTimeSlot} to ${newTimeSlot}`);
            this.currentTimeSlot = newTimeSlot;
            this.updateTimeBasedRecommendations();
        }
    }

    /**
     * Update current time display
     */
    updateCurrentTimeDisplay() {
        try {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
            });
            const timeSlotLabel = TIME_SLOTS[this.currentTimeSlot].label;
            
            const timeDisplay = document.getElementById('current-time-display');
            if (timeDisplay) {
                timeDisplay.textContent = `${timeString} - ${timeSlotLabel}`;
            }
        } catch (error) {
            console.error('Error updating time display:', error);
        }
    }

    /**
     * Show error message to user
     */
    showErrorMessage(message) {
        const container = document.getElementById('recommendations-container');
        if (container) {
            container.innerHTML = `
                <div class="error-message">
                    <h3>⚠️ Something went wrong</h3>
                    <p>${message}</p>
                    <button onclick="location.reload()" class="btn-primary">Refresh Page</button>
                </div>
            `;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    try {
        const uiController = new UIController(recommendationEngine);
        uiController.init();
        
        console.log('Dhule Street Food Guide initialized');
        console.log(`Current time slot: ${recommendationEngine.getCurrentTimeSlot()}`);
    } catch (error) {
        console.error('Error initializing application:', error);
        
        // Show basic error message if initialization fails
        const container = document.getElementById('recommendations-container');
        if (container) {
            container.innerHTML = `
                <div class="error-message">
                    <h3>⚠️ Application Error</h3>
                    <p>Unable to initialize the Dhule Street Food Guide. Please refresh the page.</p>
                    <button onclick="location.reload()" class="btn-primary">Refresh Page</button>
                </div>
            `;
        }
    }
});