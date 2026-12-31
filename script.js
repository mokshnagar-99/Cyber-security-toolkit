// ============================================
// CYBER TOOLS - Security Repository App
// Live News + Terminal + Matrix + Tool Docs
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
// TOOL DOCUMENTATION - Nmap (Full Guide)
// ============================================

const toolDocs = {
    Nmap: {
        title: 'NMAP - Network Mapper',
        category: 'SCANNING',
        description: 'Free and open-source utility for network discovery and security auditing. Used to discover hosts and services on a computer network, thus building a "map" of the network.',
        install: {
            linux: 'sudo apt update\nsudo apt install nmap -y\n\n# Or on RHEL/CentOS:\nsudo yum install nmap -y',
            windows: '# Download from https://nmap.org/download\n# Run nmap-<version>-setup.exe\n# Or using Chocolatey:\nchoco install nmap',
            macos: '# Using Homebrew:\nbrew install nmap\n\n# Or download DMG from https://nmap.org/download'
        },
        protocol: [
            { step: 'Identify Target', detail: 'Determine the IP address, hostname, or network range you want to scan. Only scan systems you own or have written permission to test.' },
            { step: 'Choose Scan Type', detail: 'Select the appropriate scan based on your goal: ping sweep for host discovery, SYN stealth scan for port mapping, or service/version detection for banner grabbing.' },
            { step: 'Execute Scan', detail: 'Run nmap with your chosen flags against the target. Use -oN or -oX to save results to a file for later analysis.' },
            { step: 'Analyze Results', detail: 'Review open ports, detected services, versions, and OS fingerprints. Cross-reference findings with known vulnerabilities.' },
            { step: 'Document Findings', detail: 'Record all open ports, running services, and potential security issues in a formal report with remediation recommendations.' }
        ],
        commands: [
            { name: 'nmap <target>', desc: 'Basic scan - checks 1000 most common ports on target' },
            { name: 'nmap -sS <target>', desc: 'TCP SYN stealth scan - half-open scan, less likely to be logged' },
            { name: 'nmap -sV <target>', desc: 'Service version detection - identifies service versions running on open ports' },
            { name: 'nmap -O <target>', desc: 'OS detection - attempts to identify the target operating system' },
            { name: 'nmap -p- <target>', desc: 'Full port scan - scans all 65535 TCP ports' },
            { name: 'nmap -A <target>', desc: 'Aggressive scan - enables OS detection, version detection, script scanning, and traceroute' },
            { name: 'nmap -sn <network>', desc: 'Ping sweep - discovers live hosts on a network without port scanning' },
            { name: 'nmap -oN output.txt <target>', desc: 'Save results to normal format file' },
            { name: 'nmap -oX output.xml <target>', desc: 'Save results to XML format for parsing' },
            { name: 'nmap --script vuln <target>', desc: 'Run vulnerability scanning scripts (NSE)' }
        ],
        output: `Starting Nmap 7.93 ( https://nmap.org ) at 2024-01-15 14:30:00 UTC
Nmap scan report for 192.168.1.10
Host is up (0.0024s latency).
Not shown: 997 closed ports
PORT     STATE SERVICE    VERSION
22/tcp   open  ssh        OpenSSH 8.2p1 Ubuntu 4ubuntu0.5 (Ubuntu Linux; protocol 2.0)
80/tcp   open  http       Apache httpd 2.4.41 ((Ubuntu))
443/tcp  open  ssl/http   Apache httpd 2.4.41 ((Ubuntu))
Service Info: OS: Linux; Cpe: /o:canonical:ubuntu:20.04

Nmap done: 1 IP address (1 host up) scanned in 5.23 seconds`,
        useCases: [
            'Network inventory and asset discovery',
            'Identifying open ports and running services',
            'OS fingerprinting for target profiling',
            'Firewall rule testing and validation',
            'Vulnerability scanning with NSE scripts',
            'Network troubleshooting and connectivity testing'
        ]
    }
};

// ============================================
// LIVE NEWS FROM REDDIT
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

    allPosts.sort((a, b) => b.ups - a.ups);
    const topPosts = allPosts.slice(0, 6);

    renderNewsCarousel(newsContainer, topPosts);
    updateNewsTime(newsTime);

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
// TOOL MODAL SYSTEM
// ============================================

const toolModal = document.createElement('div');
toolModal.id = 'toolModal';
toolModal.className = 'modal-overlay';
toolModal.innerHTML = `
    <div class="modal-container">
        <div class="modal-header">
            <div class="modal-close" id="closeToolModal">✕</div>
            <div class="modal-badge" id="modalCategory"></div>
            <h1 id="modalTitle">Tool Name</h1>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <h2>Overview</h2>
                <p id="modalDescription"></p>
            </div>
            <div class="modal-section">
                <h2>Installation</h2>
                <div class="install-tabs">
                    <button class="install-tab active" data-os="linux">Linux</button>
                    <button class="install-tab" data-os="windows">Windows</button>
                    <button class="install-tab" data-os="macos">macOS</button>
                </div>
                <div class="install-content">
                    <div class="install-pane active" id="install-linux"></div>
                    <div class="install-pane" id="install-windows"></div>
                    <div class="install-pane" id="install-macos"></div>
                </div>
            </div>
            <div class="modal-section">
                <h2>Step-by-Step Protocol</h2>
                <ol class="protocol-list" id="modalProtocol"></ol>
            </div>
            <div class="modal-section">
                <h2>Command Reference</h2>
                <div class="cmd-grid" id="modalCommands"></div>
            </div>
            <div class="modal-section">
                <h2>Output Interpretation</h2>
                <div class="output-box" id="modalOutput"></div>
            </div>
            <div class="modal-section">
                <h2>Common Use Cases</h2>
                <ul class="use-cases" id="modalUseCases"></ul>
            </div>
            <div class="modal-warning">
                ⚠️ <strong>Legal Disclaimer:</strong> Only scan systems you own or have explicit written permission to test. Unauthorized scanning may violate laws and terms of service.
            </div>
        </div>
    </div>
`;
document.body.appendChild(toolModal);

let currentToolDoc = null;

function openToolModal(toolName) {
    const doc = toolDocs[toolName];
    if (!doc) return;

    currentToolDoc = doc;

    document.getElementById('modalTitle').textContent = doc.title;
    document.getElementById('modalCategory').textContent = doc.category;
    document.getElementById('modalDescription').textContent = doc.description;

    // Installation
    document.getElementById('install-linux').innerHTML = '<pre>' + doc.install.linux + '</pre>';
    document.getElementById('install-windows').innerHTML = '<pre>' + doc.install.windows + '</pre>';
    document.getElementById('install-macos').innerHTML = '<pre>' + doc.install.macos + '</pre>';

    // Protocol
    const protocolList = document.getElementById('modalProtocol');
    protocolList.innerHTML = '';
    doc.protocol.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = '<strong>' + p.step + '</strong>' + p.detail;
        protocolList.appendChild(li);
    });

    // Commands
    const cmdGrid = document.getElementById('modalCommands');
    cmdGrid.innerHTML = '';
    doc.commands.forEach(c => {
        const card = document.createElement('div');
        card.className = 'cmd-card';
        card.innerHTML = '<span class="cmd-name">' + c.name + '</span><span class="cmd-desc">' + c.desc + '</span>';
        cmdGrid.appendChild(card);
    });

    // Output
    document.getElementById('modalOutput').textContent = doc.output;

    // Use cases
    const useCases = document.getElementById('modalUseCases');
    useCases.innerHTML = '';
    doc.useCases.forEach(u => {
        const li = document.createElement('li');
        li.textContent = u;
        useCases.appendChild(li);
    });

    // Reset tabs
    document.querySelectorAll('.install-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.install-tab[data-os="linux"]').classList.add('active');
    document.querySelectorAll('.install-pane').forEach(p => p.classList.remove('active'));
    document.getElementById('install-linux').classList.add('active');

    toolModal.classList.add('active');
}

function closeToolModal() {
    toolModal.classList.remove('active');
    currentToolDoc = null;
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
        addTerminalLine('  docs <tool> - Open tool documentation');
        addTerminalLine('  news      - Refresh cyber intelligence feed');
        addTerminalLine('  matrix    - Toggle matrix rain intensity');
        addTerminalLine('  clear     - Clear terminal screen');
        addTerminalLine('  exit      - Close terminal');
    } else if (lower === 'ls') {
        addTerminalLine('recon/  scanning/  exploitation/  forensics/');
    } else if (lower.startsWith('exec ')) {
        const toolName = lower.substring(5).trim();
        executeToolSimulation(toolName);
    } else if (lower.startsWith('docs ')) {
        const toolName = lower.substring(5).trim();
        if (toolDocs[toolName]) {
            openToolModal(toolName);
            addTerminalLine('Opening documentation for ' + toolName + '...');
        } else {
            addTerminalLine('Documentation not available for: ' + toolName, 'error');
        }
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

    grid.querySelectorAll('.exec-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openTerminal();
            processCommand(`exec ${btn.dataset.tool}`);
        });
    });

    // Click card body to open docs (for Nmap)
    grid.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('exec-btn')) return;
            const toolName = card.querySelector('h3').textContent;
            openToolModal(toolName);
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
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openTerminal();
            processCommand(`exec ${btn.dataset.tool}`);
        });
    });

    grid.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('exec-btn')) return;
            const toolName = card.querySelector('h3').textContent;
            openToolModal(toolName);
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
    if ((e.key === '`' || (e.ctrlKey && e.key === 'k')) && !e.shiftKey) {
        e.preventDefault();
        if (terminalOverlay.classList.contains('active')) {
            closeTerminal();
        } else {
            openTerminal();
        }
    }

    // Close modal with Escape
    if (e.key === 'Escape' && toolModal.classList.contains('active')) {
        closeToolModal();
    }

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

    document.querySelector('.nav-link.active').click();

    fetchCyberNews();
    initMatrixRain();
    startUptime();

    document.getElementById('closeTerminal').addEventListener('click', closeTerminal);
    document.getElementById('closeToolModal').addEventListener('click', closeToolModal);
    document.getElementById('refreshBtn').addEventListener('click', fetchCyberNews);

    // Install tab switching
    document.querySelectorAll('.install-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.install-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.install-pane').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('install-' + tab.dataset.os).classList.add('active');
        });
    });

    // Click overlay to close modal
    toolModal.addEventListener('click', (e) => {
        if (e.target === toolModal) closeToolModal();
    });
});