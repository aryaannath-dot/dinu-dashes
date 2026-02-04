// Mumbai Route Data - Dadar to Colaba

export const LOCATIONS = [
    {
        name: 'Dadar',
        distance: 0,
        skyColor: '#FF6B35',      // Vibrant orange sunrise
        groundColor: '#1a1a2e',
        landmark: 'station',
        difficulty: 'easy'
    },
    {
        name: 'Prabhadevi',
        distance: 500,
        skyColor: '#FF8C42',      // Warm orange
        groundColor: '#16213e',
        landmark: 'temple',
        difficulty: 'easy'
    },
    {
        name: 'Worli',
        distance: 1200,
        skyColor: '#00D9FF',      // Bright cyan/teal
        groundColor: '#0f0f23',
        landmark: 'sealink',
        difficulty: 'easy'
    },
    {
        name: 'Haji Ali',
        distance: 2000,
        skyColor: '#4ECDC4',      // Turquoise
        groundColor: '#1a1a2e',
        landmark: 'mosque',
        difficulty: 'medium'
    },
    {
        name: 'Pedder Road',
        distance: 3000,
        skyColor: '#A855F7',      // Vibrant purple
        groundColor: '#0f0f23',
        landmark: 'buildings',
        difficulty: 'medium'
    },
    {
        name: 'Tardeo',
        distance: 4200,
        skyColor: '#FF4757',      // Bright red
        groundColor: '#1a1a2e',
        landmark: 'junction',
        difficulty: 'medium-hard'
    },
    {
        name: 'Kemps Corner',
        distance: 5500,
        skyColor: '#FFD93D',      // Bright yellow
        groundColor: '#16213e',
        landmark: 'flyover',
        difficulty: 'hard'
    },
    {
        name: 'Nepean Sea Road',
        distance: 7000,
        skyColor: '#6BCB77',      // Bright green
        groundColor: '#0f0f23',
        landmark: 'coast',
        difficulty: 'hard'
    },
    {
        name: 'Malabar Hill',
        distance: 9000,
        skyColor: '#2ECC71',      // Emerald green
        groundColor: '#1a1a2e',
        landmark: 'trees',
        difficulty: 'very-hard'
    },
    {
        name: 'Marine Drive',
        distance: 11500,
        skyColor: '#3B82F6',      // Bright blue
        groundColor: '#0f0f23',
        landmark: 'queens-necklace',
        difficulty: 'very-hard'
    },
    {
        name: 'Nariman Point',
        distance: 14500,
        skyColor: '#EC4899',      // Hot pink
        groundColor: '#1a1a2e',
        landmark: 'skyline',
        difficulty: 'extreme'
    },
    {
        name: 'Colaba',
        distance: 18000,
        skyColor: '#F43F5E',      // Rose red - LEGENDARY!
        groundColor: '#0f0f23',
        landmark: 'gateway',
        difficulty: 'legendary'
    }
];

export const TOTAL_DISTANCE = 18000;

export const LOCATION_MESSAGES = {
    'Dadar': ["Let's go Dinu!", "Starting strong!", "Mumbai awaits!"],
    'Prabhadevi': ["Keep running!", "You got this!", "Great start!"],
    'Worli': ["Amazing view ahead!", "Sea breeze incoming!", "Beautiful!"],
    'Haji Ali': ["Halfway magic!", "So proud of you!", "Iconic spot!"],
    'Pedder Road': ["Climbing up!", "You're doing great!", "Keep pushing!"],
    'Tardeo': ["Don't stop now!", "Keep shining!", "You're amazing!"],
    'Kemps Corner': ["Almost there!", "Nandini is the best!", "Incredible run!"],
    'Nepean Sea Road': ["Beautiful coast!", "You're incredible!", "So close!"],
    'Malabar Hill': ["Green paradise!", "Legend in the making!", "Breathtaking!"],
    'Marine Drive': ["Queen's Necklace!", "Breathtaking view!", "Almost legendary!"],
    'Nariman Point': ["City lights!", "Almost legendary!", "Final stretch!"],
    'Colaba': ["YOU DID IT!", "LEGENDARY RUN!", "INCREDIBLE!!!"]
};

export const RANDOM_ENCOURAGEMENTS = [
    "Clean jump!",
    "Nice one!",
    "Keep going!",
    "You can do this!",
    "So proud of you!",
    "Amazing!",
    "Perfect!",
    "Nandini is awesome!",
    "You're the best!",
    "Unstoppable!",
    "Beautiful!",
    "Graceful!",
    "Like a pro!"
];

export const SEASONS = [
    { name: 'Spring', tint: 'rgba(255, 182, 193, 0.08)', particles: 'petals' },
    { name: 'Summer', tint: 'rgba(255, 165, 0, 0.08)', particles: 'none' },
    { name: 'Monsoon', tint: 'rgba(100, 149, 237, 0.12)', particles: 'rain' },
    { name: 'Winter', tint: 'rgba(200, 200, 255, 0.08)', particles: 'fog' }
];

export function getLocationByDistance(distance) {
    for (let i = LOCATIONS.length - 1; i >= 0; i--) {
        if (distance >= LOCATIONS[i].distance) {
            return { location: LOCATIONS[i], index: i };
        }
    }
    return { location: LOCATIONS[0], index: 0 };
}

export function getProgressPercentage(distance) {
    return Math.min(100, (distance / TOTAL_DISTANCE) * 100);
}
