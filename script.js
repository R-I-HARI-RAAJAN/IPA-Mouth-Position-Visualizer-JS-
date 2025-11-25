// --- 1. Simplified Word-to-IPA Mapping (for demonstration) ---
// In a real application, you'd use a comprehensive phonetic library/API.
const simplePhoneticDictionary = {
    // Vowels - demonstrates tongue height/backness
    'cat': '/æ/', // Low Front Vowel
    'see': '/i/', // High Front Vowel
    'too': '/u/', // High Back Vowel (Rounded)
    'day': '/eɪ/',// Mid-Front Diphthong (Visualizing initial /e/)
    // Consonants - demonstrates place of articulation/lip rounding
    'bee': '/b/', // Bilabial Stop
    'top': '/t/', // Alveolar Stop
    'ship': '/ʃ/',// Post-Alveolar Fricative
    'with': '/w/' // Labial-velar approximant
};

// --- 2. IPA-to-Articulation Data Mapping ---
// Defines the SVG path data for the TONGUE and LIPS for various sounds.
// The path for the tongue is: M100 240 C [control1_x] [control1_y], [control2_x] [control2_y], [end_x] [end_y] Z
// A lower Y value means a higher position in the mouth.
const articulationMap = {
    // --- Vowels (focus on tongue position) ---
    // High Front Vowel /i/ (Tongue high and forward)
    '/i/': {
        tonguePath: "M80 220 C 130 140, 180 180, 100 180 Z",
        lipsPath: "M200 220 C 210 215, 210 225, 200 230", // Unrounded lips (default)
        description: "High Front Vowel. Tongue is high and forward."
    },
    // Low Front Vowel /æ/ (Tongue low and forward)
    '/æ/': {
        tonguePath: "M100 260 C 150 250, 190 200, 100 200 Z",
        lipsPath: "M200 220 C 210 215, 210 225, 200 230",
        description: "Low Front Vowel. Tongue is low and slightly forward."
    },
    // High Back Vowel /u/ (Tongue high and back, Lips rounded)
    '/u/': {
        tonguePath: "M120 220 C 170 160, 190 190, 120 190 Z",
        lipsPath: "M200 220 C 215 210, 215 230, 200 240", // Rounded lips (puckered)
        description: "High Back Vowel. Tongue is high and back. Lips are rounded."
    },
    // Mid Vowel /e/ (As a representation of the first part of /eɪ/)
    '/e/': {
        tonguePath: "M90 230 C 140 180, 180 190, 100 190 Z",
        lipsPath: "M200 220 C 210 215, 210 225, 200 230",
        description: "Mid Front Vowel. Tongue is in a mid, forward position."
    },

    // --- Consonants (focus on place of articulation/manner) ---
    // Bilabial /b/ (Lips closed/touching) - Simplified by moving lip path closer
    '/b/': {
        tonguePath: "M100 240 C 150 240, 180 180, 100 180 Z", // Neutral tongue
        lipsPath: "M195 220 C 205 215, 205 225, 195 230", // Lips closer
        description: "Bilabial Stop. Lips momentarily close completely."
    },
    // Alveolar /t/ (Tongue tip raised near alveolar ridge)
    '/t/': {
        tonguePath: "M100 240 C 150 170, 185 170, 100 180 Z", // Tongue tip raised near teeth/ridge
        lipsPath: "M200 220 C 210 215, 210 225, 200 230",
        description: "Alveolar Stop. Tongue tip touches the alveolar ridge."
    },
    // Post-Alveolar /ʃ/ (Tongue raised further back, slight lip rounding)
    '/ʃ/': {
        tonguePath: "M100 230 C 150 160, 170 170, 100 180 Z",
        lipsPath: "M200 220 C 215 210, 215 230, 200 235", // Slight rounding
        description: "Post-Alveolar Fricative. Tongue is raised behind the alveolar ridge."
    },
    // Labial-Velar /w/ (Lip rounding and back of tongue raised)
    '/w/': {
        tonguePath: "M120 220 C 170 160, 190 190, 120 190 Z", // Similar to /u/ (back/high)
        lipsPath: "M200 220 C 215 210, 215 230, 200 240", // Strong rounding
        description: "Labial-Velar Approximant. Requires lip rounding and back of tongue raised."
    },
    // Default/Unknown (Schwa /ə/ or neutral position)
    'default': {
        tonguePath: "M100 240 C 150 240, 180 180, 100 180 Z", // Neutral position
        lipsPath: "M200 220 C 210 215, 210 225, 200 230",
        description: "Unknown/Default. Displays a neutral or schwa-like position."
    }
};


// --- 3. Main Visualization Function ---
function visualizeWord() {
    const word = document.getElementById('wordInput').value.trim().toLowerCase();
    const ipaOutputElement = document.getElementById('ipaOutput');
    const tongueElement = document.getElementById('tongue');
    const lipsElement = document.getElementById('lips');
    
    // 1. Get the IPA symbol for the word (using the simplified dictionary)
    let ipaSymbol = simplePhoneticDictionary[word];
    let articulationData;

    if (ipaSymbol) {
        // Since we are simplifying, we only visualize the first sound if it's a diphthong
        let firstSound = ipaSymbol.length > 3 ? ipaSymbol.substring(1, 3) : ipaSymbol.substring(1, ipaSymbol.length - 1);
        
        // Find the specific articulation data, falling back to default
        articulationData = articulationMap[firstSound] || articulationMap[ipaSymbol] || articulationMap['default'];
        
        ipaOutputElement.textContent = ipaSymbol + ' (' + articulationData.description + ')';
    } else {
        // Word not found, use default visualization
        ipaSymbol = '?';
        articulationData = articulationMap['default'];
        ipaOutputElement.textContent = `Word "${word}" not found in dictionary. Showing default position.`;
    }

    // 2. Animate the SVG elements
    tongueElement.setAttribute('d', articulationData.tonguePath);
    lipsElement.setAttribute('d', articulationData.lipsPath);
}

// Set initial state on load
document.addEventListener('DOMContentLoaded', () => {
    visualizeWord(); // Initializes with default/unknown state
});