const toolsData = {
    recon: [
        { name: 'Subfinder', category: ' reconnaissance', description: 'Subdomain discovery tool' },
        { name: 'Assetfinder', category: ' reconnaissance', description: 'Asset discovery tool' },
        { name: 'Findomain', category: ' reconnaissance', description: 'Fast subdomain enumeration' },
        { name: 'Amass', category: ' reconnaissance', description: 'Comprehensive subdomain enumeration' },
        { name: 'Sublist3r', category: ' reconnaissance', description: 'Subdomain enumeration using OSINT' }
    ],
    scanning: [
        { name: 'Nmap', category: ' scanning', description: 'Network discovery and security auditing' },
        { name: 'Masscan', category: ' scanning', description: 'Internet-scale port scanner' },
        { name: 'Zmap', category: ' scanning', description: 'Fast network scanner' },
        { name: 'Angry IP Scanner', category: ' scanning', description: 'IP address and port scanner' },
        { name: 'Unicornscan', category: ' scanning', description: 'Information gathering and correlation' }
    ],
    exploitation: [
        { name: 'Metasploit', category: ' exploitation', description: 'Framework for developing and executing exploit code' },
        { name: 'Sqlmap', category: ' exploitation', description: 'Automatic SQL injection and database takeover' },
        { name: 'Burp Suite', category: ' exploitation', description: 'Web application security testing' },
        { name: 'Exploit-db', category: ' exploitation', description: 'Comprehensive exploit database' },
        { name: 'Weevely', category: ' exploitation', description: 'Webshell generator and handler' }
    ],
    forensics: [
        { name: 'Sleuth Kit', category: ' forensics', description: 'Disk analysis and forensic investigation' },
        { name: 'Autopsy', category: ' forensics', description: 'Graphic interface for The Sleuth Kit' },
        { name: 'Volatility', category: ' forensics', description: 'Memory forensics and analysis' },
        { name: 'Strings', category: ' forensics', description: 'Extract printable strings from files' },
        { name: 'Wireshark', category: ' forensics', description: 'Network protocol analyzer' }
    ]
};

function renderTools(category) {
    const gridId = `${category}Tools`;
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';
    
    const tools = toolsData[category];
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <span class="category">${tool.category}</span>
        `;
        grid.appendChild(card);
    });
}

function updateStats() {
    const totalTools = Object.values(toolsData).reduce((sum, arr) => sum + arr.length, 0);
    const totalCategories = Object.keys(toolsData).length;
    
    document.getElementById('toolCount').textContent = totalTools;
    document.getElementById('categoryCount').textContent = totalCategories;
}

function renderDashboard() {
    const grid = document.getElementById('toolsGrid');
    grid.innerHTML = '';
    
    const allTools = [];
    Object.values(toolsData).forEach(arr => allTools.push(...arr));
    
    // Show first 6 tools as featured
    const featured = allTools.slice(0, 6);
    if (featured.length === 0) {
        grid.innerHTML = '<div style="color:#666; padding:20px;">No tools available</div>';
        return;
    }
    
    featured.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <span class="category">${tool.category}</span>
        `;
        grid.appendChild(card);
    });
}

// Cyber News Ticker
function initCyberNews() {
    const newsContainer = document.getElementById('cyberNews');
    if (!newsContainer) return;
    
    const headlines = [
        'New zero-day vulnerabilities discovered in widely-used software',
        'Major data breach affects millions of user records',
        'Latest ransomware techniques targeting enterprise networks',
        'Security researchers unveil new mitigation strategies',
        'Government issues emergency security advisory',
        'Popular password manager confirms security incident',
        'New phishing campaign targeting corporate executives',
        'Open source security tool receives major update'
    ];
    
    let index = 0;
    setInterval(() => {
        newsContainer.style.opacity = '0';
        setTimeout(() => {
            newsContainer.textContent = headlines[index];
            newsContainer.style.opacity = '1';
            index = (index + 1) % headlines.length;
        }, 300);
    }, 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderDashboard();
    renderTools('recon');
    
    // Nav links
    const navLinks = document.querySelectorAll('.sidebar nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const category = link.getAttribute('href').substring(1);
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active');
                if (section.id === category) {
                    section.classList.add('active');
                }
            });
            renderTools(category);
        });
    });
    
    // Dashboard initial load
    document.querySelector('.sidebar nav ul li a.active').click();
    
    // Initialize cyber news ticker
    initCyberNews();
});