// Mumbai Route Data - Dadar to Colaba

export const LOCATIONS = [
    {
        name: 'Dadar',
        distance: 0,
        skyColor: '#F4A574',      // Soft warm peach sunrise
        groundColor: '#2D2A4A',   // Soft muted purple-gray
        landmark: 'station',
        difficulty: 'easy'
    },
    {
        name: 'Prabhadevi',
        distance: 500,
        skyColor: '#F7B385',      // Warm apricot
        groundColor: '#352F5A',   // Muted lavender-gray
        landmark: 'temple',
        difficulty: 'easy'
    },
    {
        name: 'Worli',
        distance: 1200,
        skyColor: '#E8A0BF',      // Soft dusty rose
        groundColor: '#2D2A4A',
        landmark: 'sealink',
        difficulty: 'easy'
    },
    {
        name: 'Haji Ali',
        distance: 2000,
        skyColor: '#D4A5C9',      // Soft mauve
        groundColor: '#352F5A',
        landmark: 'mosque',
        difficulty: 'medium'
    },
    {
        name: 'Pedder Road',
        distance: 3000,
        skyColor: '#C9A0DC',      // Soft lavender
        groundColor: '#2D2A4A',
        landmark: 'buildings',
        difficulty: 'medium'
    },
    {
        name: 'Tardeo',
        distance: 4200,
        skyColor: '#F4A0A0',      // Soft coral pink
        groundColor: '#352F5A',
        landmark: 'junction',
        difficulty: 'medium-hard'
    },
    {
        name: 'Kemps Corner',
        distance: 5500,
        skyColor: '#FFD4A3',      // Soft golden peach
        groundColor: '#2D2A4A',
        landmark: 'flyover',
        difficulty: 'hard'
    },
    {
        name: 'Nepean Sea Road',
        distance: 7000,
        skyColor: '#A8D4C4',      // Soft sage green
        groundColor: '#352F5A',
        landmark: 'coast',
        difficulty: 'hard'
    },
    {
        name: 'Malabar Hill',
        distance: 9000,
        skyColor: '#B5D8C7',      // Soft mint
        groundColor: '#2D2A4A',
        landmark: 'trees',
        difficulty: 'very-hard'
    },
    {
        name: 'Marine Drive',
        distance: 11500,
        skyColor: '#A8C5E2',      // Soft powder blue
        groundColor: '#352F5A',
        landmark: 'queens-necklace',
        difficulty: 'very-hard'
    },
    {
        name: 'Nariman Point',
        distance: 14500,
        skyColor: '#E8B4D4',      // Soft pink
        groundColor: '#2D2A4A',
        landmark: 'skyline',
        difficulty: 'extreme'
    },
    {
        name: 'Colaba',
        distance: 18000,
        skyColor: '#F4B8C5',      // Soft rose - LEGENDARY!
        groundColor: '#352F5A',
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
