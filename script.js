// ============================================
// CYBER TOOLS - Security Repository App
// Live News + Terminal + Matrix + Execution
// ============================================

const toolsData = {
    recon: [
        { name: 'Subfinder', category: ' reconnaissance', description: 'Passive subdomain discovery using OSINT sources' },
        { name: 'Assetfinder', category: ' reconnaissance', description: 'Find domains and subdomains related to a given domain' },
        { name: 'Findomain', category: ' reconnaissance', description: 'The fastest and most complete subdomain enumerator' },
        { name: 'Amass', category: ' reconnaissance', description: 'In-depth attack surface mapping and asset discovery' },
        { name: 'Sublist3r', category: ' reconnaissance', description: 'Fast subdomains enumeration tool for penetration testers' }
    ],
    scanning: [
        { name: 'Nmap', category: ' scanning', description: 'Network discovery and security auditing scanner' },
        { name: 'Masscan', category: ' scanning', description: 'Internet-scale port scanner capable of scanning the entire internet' },
        { name: 'Zmap', category: ' scanning', description: 'Fast network scanner designed for internet-scale network studies' },
        { name: 'Angry IP Scanner', category: ' scanning', description: 'Fast and friendly network scanner for Windows, Mac, and Linux' },
        { name: 'Unicornscan', category: ' scanning', description: 'Information gathering and correlation engine for security researchers' }
    ],
    exploitation: [
        { name: 'Metasploit', category: ' exploitation', description: 'Penetration testing framework for developing and executing exploit code' },
        { name: 'Sqlmap', category: ' exploitation', description: 'Automatic SQL injection and database takeover tool' },
        { name: 'Burp Suite', category: ' exploitation', description: 'Integrated platform for performing security testing of web applications' },
        { name: 'Exploit-db', category: ' exploitation', description: 'The ultimate archive of exploits and vulnerable software' },
        { name: 'Weevely', category: ' exploitation', description: 'Weaponized web shell for stealthy post-exploitation' }
    ],
    forensics: [
        { name: 'Sleuth Kit', category: ' forensics', description: 'Library and collection of digital forensics tools' },
        { name: 'Autopsy', category: ' forensics', description: 'Graphic interface to The Sleuth Kit and other digital forensics tools' },
        { name: 'Volatility', category: ' forensics', description: 'Advanced memory forensics framework for incident response and malware analysis' },
        { name: 'Strings', category: ' forensics', description: 'Extract printable character sequences from binary files' },
        { name: 'Wireshark', category: ' forensics', description: 'World\'s foremost network protocol analyzer for deep packet inspection' }
    ]
};

// ============================================
// LIVE NEWS FROM REDDIT (r/cybersecurity, r/netsec)
// ============================================

async function fetchCyberNews() {
    const newsContainer = document.getElementById('cyberNews');
    const newsTime = document.getElementById('newsTime');
    const subreddits = ['cybersecurity', 'netsec'];
    let allPosts = [];

    for (const sub of subreddits) {
        try {
            const response = await fetch(`https://www.reddit.com/r/${sub}/hot.json?limit=5`, {
                headers: { 'User-Agent': 'CyberToolsDashboard/1.0' }
            });
            const data = await response.json();
            const posts = data.data.children
                .filter(child => !child.data.stickied)
                .map(child => ({
                    title: child.data.title,
                    ups: child.data.ups,
                    comments: child.data.num_comments,
                    url: child.data.url,
                    subreddit: child.data.subreddit,
                    created: child.data.created_utc
                }));
            allPosts = allPosts.concat(posts);
        } catch (err) {
            console.error(`Error fetching from r/${sub}:`, err);
        }
    }

    // Sort by upvotes descending
    allPosts.sort((a, b) => b.ups - a.ups);
    const topPosts = allPosts.slice(0, 6);

    renderNewsCarousel(newsContainer, topPosts);
    updateNewsTime(newsTime);

    // Rotate news every 8 seconds
    setInterval(() => {
        const currentIndex = (parseInt(newsContainer.dataset.currentIndex || '0') + 1) % topPosts.length;
        newsContainer.dataset.currentIndex = currentIndex;
        renderNewsCard(newsContainer, currentIndex);
        updateNewsTime(newsTime);
    }, 8000);

    if (topPosts.length > 0) {
        renderNewsCard(newsContainer, 0);
        newsContainer.dataset.currentIndex = '0';
    }
}

function renderNewsCarousel(container, posts) {
    container.innerHTML = '';
    posts.forEach((post, i) => {
        const card = document.createElement('div');
        card.className = `news-item ${i === 0 ? 'active' : 'inactive'}`;
        card.dataset.index = i;
        card.innerHTML = `
            <div class="news-meta">
                <span class="news-source">r/${post.subreddit}</span>
                <span class="news-score">${post.ups} ▲ ${post.comments}💬</span>
            </div>
            <div class="news-title">${post.title}</div>
        `;
        container.appendChild(card);
    });
}

function renderNewsCard(container, postIndex) {
    const items = container.querySelectorAll('.news-item');
    items.forEach((item, i) => {
        if (parseInt(item.dataset.index) === postIndex) {
            item.classList.remove('inactive');
            item.classList.add('active');
        } else {
            item.classList.remove('active');
            item.classList.add('inactive');
        }
    });
}

function updateNewsTime(element) {
    const now = new Date();
    element.textContent = `Updated: ${now.toLocaleTimeString()}`;
}

// ============================================
// MATRIX RAIN BACKGROUND
// ============================================

function initMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.className = 'matrix-canvas';
    canvas.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1; opacity: 0.15;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) drops[i] = 1;

    function draw() {
        ctx.fillStyle = 'rgba(5, 5, 16, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff88';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }

    setInterval(draw, 50);

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// TERMINAL COMMAND INTERFACE
// ============================================

const terminalOverlay = document.createElement('div');
terminalOverlay.className = 'terminal-overlay';
terminalOverlay.innerHTML = `
    <div class="terminal-header">
        <div class="terminal-title">ROOT@CYBER:~#</div>
        <button class="terminal-close" id="closeTerminal">✕</button>
    </div>
    <div class="terminal-body" id="terminalBody">
        <div class="terminal-line">Welcome to Cyber Tools Terminal v2.0</div>
        <div class="terminal-line">Type 'help' for available commands</div>
        <div class="terminal-line"></div>
    </div>
    <div class="terminal-input">
        <span class="prompt">root@cyber:~$</span>
        <input type="text" id="terminalInput" autofocus autocomplete="off">
    </div>
`;
document.body.appendChild(terminalOverlay);

let terminalHistory = ['help', 'ls', 'clear', 'exec', 'news', 'matrix', 'exit'];
let terminalHistoryIndex = -1;

function openTerminal() {
    terminalOverlay.classList.add('active');
    document.getElementById('terminalInput').focus();
}

function closeTerminal() {
    terminalOverlay.classList.remove('active');
}

function addTerminalLine(text, type = 'normal') {
    const body = document.getElementById('terminalBody');
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.textContent = text;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
}

function processCommand(cmd) {
    const lower = cmd.trim().toLowerCase();
    const body = document.getElementById('terminalBody');

    if (lower === 'help') {
        addTerminalLine('Available commands:');
        addTerminalLine('  help      - Show this help menu');
        addTerminalLine('  ls        - List available tool categories');
        addTerminalLine('  exec <tool> - Execute a tool simulation');
        addTerminalLine('  news      - Refresh cyber intelligence feed');
        addTerminalLine('  matrix    - Toggle matrix rain intensity');
        addTerminalLine('  clear     - Clear terminal screen');
        addTerminalLine('  exit      - Close terminal');
    } else if (lower === 'ls') {
        addTerminalLine('recon/  scanning/  exploitation/  forensics/');
    } else if (lower.startsWith('exec ')) {
        const toolName = lower.substring(5).trim();
        executeToolSimulation(toolName);
    } else if (lower === 'news') {
        fetchCyberNews();
        addTerminalLine('News feed refreshed from Reddit (r/cybersecurity, r/netsec)');
    } else if (lower === 'matrix') {
        const canvas = document.querySelector('.matrix-canvas');
        canvas.style.opacity = canvas.style.opacity === '0.15' ? '0.4' : '0.15';
        addTerminalLine('Matrix intensity toggled');
    } else if (lower === 'clear') {
        body.innerHTML = '';
        addTerminalLine('Terminal cleared');
    } else if (lower === 'exit') {
        closeTerminal();
    } else {
        addTerminalLine(`Command not found: ${cmd}`, 'error');
    }
}

function executeToolSimulation(toolName) {
    const body = document.getElementById('terminalBody');
    const allTools = [];
    Object.values(toolsData).forEach(arr => allTools.push(...arr));
    const tool = allTools.find(t => t.name.toLowerCase() === toolName || t.name.toLowerCase().includes(toolName));

    if (!tool) {
        addTerminalLine(`Tool not found: ${toolName}`, 'error');
        return;
    }

    addTerminalLine(`[EXECUTING] ${tool.name}...`, 'exec');
    addTerminalLine(`> ${tool.description}`, 'output');

    const steps = [
        '[*] Initializing module...',
        '[*] Loading signatures...',
        '[*] Scanning targets...',
        '[*] Analyzing results...',
        '[+] Execution complete'
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
        addTerminalLine(steps[stepIndex], 'output');
        stepIndex++;
        if (stepIndex >= steps.length) clearInterval(interval);
    }, 400);
}

// ============================================
// TOOL RENDERING
// ============================================

function renderTools(category) {
    const gridId = `${category}Tools`;
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';

    const tools = toolsData[category];
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="tool-header">
                <h3>${tool.name}</h3>
                <button class="exec-btn" data-tool="${tool.name}">EXEC</button>
            </div>
            <p>${tool.description}</p>
            <span class="category">${tool.category.trim()}</span>
        `;
        grid.appendChild(card);
    });

    // Add exec button listeners
    grid.querySelectorAll('.exec-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openTerminal();
            processCommand(`exec ${btn.dataset.tool}`);
        });
    });
}

function renderDashboard() {
    const grid = document.getElementById('dashboardTools');
    grid.innerHTML = '';

    const allTools = [];
    Object.values(toolsData).forEach(arr => allTools.push(...arr));
    const featured = allTools.slice(0, 6);

    featured.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="tool-header">
                <h3>${tool.name}</h3>
                <button class="exec-btn" data-tool="${tool.name}">EXEC</button>
            </div>
            <p>${tool.description}</p>
            <span class="category">${tool.category.trim()}</span>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll('.exec-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openTerminal();
            processCommand(`exec ${btn.dataset.tool}`);
        });
    });
}

function updateStats() {
    const totalTools = Object.values(toolsData).reduce((sum, arr) => sum + arr.length, 0);
    const totalCategories = Object.keys(toolsData).length;
    document.getElementById('totalTools').textContent = totalTools;
    document.getElementById('totalCategories').textContent = totalCategories;
}

// ============================================
// UPTIME COUNTER
// ============================================

function startUptime() {
    const start = Date.now();
    setInterval(() => {
        const diff = Date.now() - start;
        const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
        const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
        const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        document.getElementById('uptime').textContent = `${h}:${m}:${s}`;
    }, 1000);
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Open terminal with ` (backtick) or Ctrl+K
    if ((e.key === '`' || (e.ctrlKey && e.key === 'k')) && !e.shiftKey) {
        e.preventDefault();
        if (terminalOverlay.classList.contains('active')) {
            closeTerminal();
        } else {
            openTerminal();
        }
    }

    // Terminal input handling
    const input = document.getElementById('terminalInput');
    if (terminalOverlay.classList.contains('active') && document.activeElement === input) {
        if (e.key === 'Enter') {
            const cmd = input.value;
            addTerminalLine(`root@cyber:~$ ${cmd}`, 'command');
            processCommand(cmd);
            input.value = '';
            terminalHistoryIndex = -1;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            terminalHistoryIndex = Math.min(terminalHistoryIndex + 1, terminalHistory.length - 1);
            if (terminalHistoryIndex >= 0) input.value = terminalHistory[terminalHistoryIndex];
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            terminalHistoryIndex = Math.max(terminalHistoryIndex - 1, -1);
            input.value = terminalHistoryIndex >= 0 ? terminalHistory[terminalHistoryIndex] : '';
        }
    }
});

// ============================================
// NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderDashboard();

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const section = link.dataset.section;
            document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
            document.getElementById(section).classList.add('active');

            if (section !== 'dashboard') {
                renderTools(section);
            }
        });
    });

    // Dashboard initial
    document.querySelector('.nav-link.active').click();

    // Initialize features
    fetchCyberNews();
    initMatrixRain();
    startUptime();

    document.getElementById('closeTerminal').addEventListener('click', closeTerminal);
    document.getElementById('refreshBtn').addEventListener('click', fetchCyberNews);
});