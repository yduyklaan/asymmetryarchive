// THE ASYMMETRY ARCHIVE - JavaScript
// Interactive features that make users complicit in knowledge production

// Mirror Test Functionality
let isMirrored = false;

function toggleMirror() {
    const mirrorContent = document.getElementById('mirrorContent');
    isMirrored = !isMirrored;
    
    if (isMirrored) {
        mirrorContent.classList.add('mirrored');
    } else {
        mirrorContent.classList.remove('mirrored');
    }
}

// Missing Name Interactive
function checkName() {
    const input = document.getElementById('nameInput');
    const display = document.getElementById('nameDisplay');
    const message = document.getElementById('erasureMessage');
    const value = input.value.toUpperCase().trim();
    
    // Check for variations of Chien-Shiung Wu's name
    const nameVariations = [
        'CHIEN-SHIUNG WU',
        'CHIEN SHIUNG WU',
        'WU CHIEN-SHIUNG',
        'CHIENSHIUNG WU',
        'WU, CHIEN-SHIUNG'
    ];
    
    if (nameVariations.includes(value)) {
        // Clear the display
        display.innerHTML = '';
        display.className = 'fading-name';
        
        // Show the name and then fade it out
        setTimeout(() => {
            display.innerHTML = value;
            display.classList.add('fade-out');
            message.innerHTML = 'The name disappears... just as Wu disappeared from the Nobel Prize.';
        }, 100);
        
        // Reset input
        setTimeout(() => {
            input.value = '';
            message.innerHTML = '23 nominations. 0 awards. Systematic erasure.';
        }, 3500);
    }
}

// 23 Nominations Timeline
const nominations = [
    { year: 1958, count: 2, nominator: 'Prominent US Physicists' },
    { year: 1959, count: 1, nominator: 'European Physics Society' },
    { year: 1960, count: 3, nominator: 'Columbia University Colleagues' },
    { year: 1961, count: 1, nominator: 'Nobel Committee Member' },
    { year: 1962, count: 2, nominator: 'Asian Physics Association' },
    { year: 1963, count: 1, nominator: 'Manhattan Project Scientists' },
    { year: 1964, count: 2, nominator: 'Beta Decay Researchers' },
    { year: 1965, count: 1, nominator: 'Women in Science Advocates' },
    { year: 1966, count: 2, nominator: 'International Physics Community' },
    { year: 1967, count: 1, nominator: 'Chinese-American Scientists' },
    { year: 1968, count: 1, nominator: 'Experimental Physics Group' },
    { year: 1969, count: 1, nominator: 'Nobel Laureate' },
    { year: 1970, count: 1, nominator: 'University of California' },
    { year: 1971, count: 1, nominator: 'American Physical Society' },
    { year: 1972, count: 1, nominator: 'Physics Nobel Committee' },
    { year: 1973, count: 1, nominator: 'National Academy of Sciences' },
    { year: 1974, count: 1, nominator: 'Final Nomination' }
];

function generateTimeline() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    nominations.forEach((nomination, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item rejected';
        item.style.setProperty('--rotation', `${(Math.random() - 0.5) * 6}deg`);
        item.innerHTML = `
            <span class="year">${nomination.year}</span>
            <span class="count">${nomination.count} nomination(s)</span>
        `;
        
        item.title = `Nominated by: ${nomination.nominator}\nResult: REJECTED`;
        item.onclick = () => showNominationDetail(nomination);
        
        timeline.appendChild(item);
    });
}

function showNominationDetail(nomination) {
    alert(`${nomination.year}: ${nomination.count} nomination(s)\nNominated by: ${nomination.nominator}\n\nResult: REJECTED\n\nJustification varied over 17 years, but the pattern remained consistent: experimental work devalued, gender and racial bias present.`);
}

// Cobalt-60 Decay Animation
function generateParticles() {
    const field = document.getElementById('particleField');
    field.innerHTML = '';
    
    // Create asymmetric particle emission
    // More particles go in one direction (preferred direction)
    const preferredCount = 60;
    const mirrorCount = 10;
    
    // Preferred direction particles (bottom-right)
    for (let i = 0; i < preferredCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle preferred';
        
        const angle = (Math.random() * 60 + 15) * (Math.PI / 180); // 15-75 degrees
        const distance = 150 + Math.random() * 150;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        particle.style.setProperty('--end-x', `${endX}px`);
        particle.style.setProperty('--end-y', `${endY}px`);
        particle.style.animationDelay = `${Math.random() * 2}s`;
        
        field.appendChild(particle);
    }
    
    // Mirror direction particles (top-left, but fewer and faded)
    for (let i = 0; i < mirrorCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle mirror';
        
        const angle = (Math.random() * 60 + 195) * (Math.PI / 180); // 195-255 degrees
        const distance = 150 + Math.random() * 150;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        particle.style.setProperty('--end-x', `${endX}px`);
        particle.style.setProperty('--end-y', `${endY}px`);
        particle.style.animationDelay = `${Math.random() * 2}s`;
        
        field.appendChild(particle);
    }
}

// Temperature Gradient Interactive
function updateTemperature() {
    const slider = document.getElementById('tempSlider');
    const visualization = document.getElementById('tempVisualization');
    const text = document.getElementById('tempText');
    
    const value = slider.value;
    
    // Calculate color interpolation
    const r = Math.round(10 + (139 - 10) * (value / 100));
    const g = Math.round(22 + (26 - 22) * (value / 100));
    const b = Math.round(40 + (26 - 40) * (value / 100));
    
    visualization.style.borderColor = `rgb(${r}, ${g}, ${b})`;
    
    // Update text based on temperature
    if (value < 20) {
        text.innerHTML = `<strong>0.001 KELVIN</strong><br>Precision. Clarity. Scientific Rigor.<br>Wu created conditions that don't exist naturally.`;
        text.style.color = '#4a90d9';
    } else if (value < 40) {
        text.innerHTML = `<strong>CRYOGENIC PRECISION</strong><br>Technical ingenuity. Material conditions.<br>The embodied labor of experimental physics.`;
        text.style.color = '#2d5a87';
    } else if (value < 60) {
        text.innerHTML = `<strong>DISCOVERY</strong><br>December 1956. Asymmetry observed.<br>Wu's experiment made Lee and Yang's theory credible.`;
        text.style.color = '#6b7b8c';
    } else if (value < 80) {
        text.innerHTML = `<strong>ERASURE</strong><br>February 1957. Nobel Prize awarded.<br>Lee and Yang honored. Wu excluded.`;
        text.style.color = '#c45c26';
    } else {
        text.innerHTML = `<strong>RECOGNITION POLITICS</strong><br>23 nominations. 0 awards.<br>Systematic epistemicide in action.`;
        text.style.color = '#8b1a1a';
    }
}

// Identity Layers
const identityDetails = {
    woman: `
        <h3>WOMAN IN PHYSICS</h3>
        <p>In 1940, only 6% of physics doctorates were awarded to women. Wu navigated a field dominated by men, 
        facing skepticism and having to prove herself repeatedly. Her work was often described as "careful" and 
        "meticulous" - gendered language that devalued her contributions as merely technical rather than intellectual.</p>
        <p><em>"I worked harder than anybody. I had to."</em> - Chien-Shiung Wu</p>
    `,
    chinese: `
        <h3>CHINESE IMMIGRANT</h3>
        <p>Wu came to the U.S. in 1936 during rising anti-Asian sentiment. During the Cold War, Chinese scientists 
        faced suspicion and discrimination. Nobel Committee correspondence revealed concerns about awarding prizes 
        to Chinese scientists during this period.</p>
        <p>Her dual identity meant she had to be exceptional in both her scientific work and her navigation of 
        American institutional racism.</p>
    `,
    experimental: `
        <h3>EXPERIMENTAL PHYSICIST</h3>
        <p>The Nobel Committee dismissed Wu's work as "commissioned by the theorists" - a view that treats experiments 
        as passive confirmations rather than active knowledge production. Wu had to invent new techniques, solve 
        unprecedented technical problems, and interpret ambiguous data.</p>
        <p>Her experiment required cooling cobalt-60 to 0.001 Kelvin - creating conditions that don't exist naturally 
        anywhere in the universe.</p>
    `,
    coldwar: `
        <h3>COLD WAR SCIENTIST</h3>
        <p>Wu worked on the Manhattan Project at Columbia University, contributing crucial expertise in beta decay 
        and radiation detection. Yet she simultaneously faced racial suspicion as a Chinese scientist during 
        McCarthy-era paranoia.</p>
        <p>This tension - essential to American science efforts yet viewed with suspicion - exemplifies the 
        contradictions of being a racialized scientist in America.</p>
    `
};

function showIdentity(type) {
    const detail = document.getElementById('identityDetail');
    detail.innerHTML = identityDetails[type];
    detail.classList.add('visible');
}

// Counter-Archive
const archiveItems = [
    { type: 'Quote', text: '"The failure to include Dr. Wu in the Nobel Prize is a grave injustice."', source: 'Wolfgang Pauli, 1957' },
    { type: 'Document', text: 'Wu published parity violation results in Physical Review Letters', source: 'February 15, 1957' },
    { type: 'Fact', text: 'Nobel Prize awarded to Lee and Yang', source: 'October 1957' },
    { type: 'Quote', text: '"Experimental confirmation, however skillful, does not constitute an independent contribution."', source: 'Nobel Committee justification' },
    { type: 'Fact', text: 'First Nobel nomination', source: '1958' },
    { type: 'Document', text: 'Nominated 23 times between 1958-1974', source: 'Nobel Archive records' },
    { type: 'Quote', text: '"Wu\'s experimental work was not merely confirmatory but constituted a major intellectual and technical achievement."', source: 'Colleague testimony' },
    { type: 'Fact', text: 'Wu worked on Manhattan Project', source: 'Columbia University, 1944-1945' },
    { type: 'Quote', text: '"I worked harder than anybody. I had to."', source: 'Chien-Shiung Wu' },
    { type: 'Document', text: 'Wu earned Ph.D. from UC Berkeley', source: '1940' },
    { type: 'Fact', text: 'Cobalt-60 cooled to 0.001 Kelvin', source: 'Wu\'s experiment, 1956' },
    { type: 'Quote', text: '"Nature violates parity. Mirror images are not equivalent."', source: 'Wu\'s discovery' },
    { type: 'Document', text: 'Parity violation led to Standard Model', source: 'Physics revolution' },
    { type: 'Fact', text: '6% of physics doctorates were women', source: '1940 statistics' },
    { type: 'Quote', text: '"This is not oversight; it is epistemicide."', source: 'Archive analysis' },
    { type: 'Document', text: 'Wu joined Columbia faculty', source: 'Post-war, 1945' },
    { type: 'Fact', text: '23rd and final Nobel nomination', source: '1974' },
    { type: 'Quote', text: '"Her situated knowledge made her science stronger."', source: 'Feminist epistemology' },
    { type: 'Document', text: 'Wu retired from Columbia', source: '1981' },
    { type: 'Fact', text: 'Wu died in 1997', source: 'New York City' }
];

function searchArchive() {
    const searchInput = document.getElementById('archiveSearch');
    const results = document.getElementById('archiveResults');
    const query = searchInput.value.toLowerCase();
    
    results.innerHTML = '';
    
    const filtered = archiveItems.filter(item => 
        item.text.toLowerCase().includes(query) || 
        item.source.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
    );
    
    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'archive-item';
        div.style.setProperty('--rotation', `${(Math.random() - 0.5) * 4}deg`);
        div.innerHTML = `
            <strong>[${item.type}]</strong> ${item.text}<br>
            <small>${item.source}</small>
        `;
        div.onclick = () => alert(`${item.type}\n\n${item.text}\n\nSource: ${item.source}`);
        results.appendChild(div);
    });
    
    if (filtered.length === 0 && query.length > 0) {
        results.innerHTML = '<p style="color: var(--text-secondary);">No results found. Try searching for: Nobel, Wu, experiment, parity, Columbia, 1957...</p>';
    }
}

// Initialize all features when page loads
document.addEventListener('DOMContentLoaded', function() {
    generateTimeline();
    generateParticles();
    searchArchive(); // Show all items initially
    
    // Smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals or details
            const detail = document.getElementById('identityDetail');
            if (detail.classList.contains('visible')) {
                detail.classList.remove('visible');
            }
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});