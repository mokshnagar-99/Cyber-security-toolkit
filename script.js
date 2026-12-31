// ============================================
// CYBER TOOLS - Security Repository App
// ============================================

const toolsData = {
    recon: [
        { name: 'Subfinder', category: ' reconnaissance', description: 'Passive subdomain discovery using OSINT sources', website: 'https://github.com/projectdiscovery/subfinder', docs: false },
        { name: 'Assetfinder', category: ' reconnaissance', description: 'Find domains and subdomains related to a given domain', website: 'https://github.com/tomnomnom/assetfinder', docs: false },
        { name: 'Findomain', category: ' reconnaissance', description: 'The fastest and most complete subdomain enumerator', website: 'https://github.com/Findomain/Findomain', docs: false },
        { name: 'Amass', category: ' reconnaissance', description: 'In-depth attack surface mapping and asset discovery', website: 'https://github.com/OWASP/Amass', docs: true },
        { name: 'Sublist3r', category: ' reconnaissance', description: 'Fast subdomains enumeration tool for penetration testers', website: 'https://github.com/aboul3la/Sublist3r', docs: false }
    ],
    scanning: [
        { name: 'Nmap', category: ' scanning', description: 'Network discovery and security auditing scanner', website: 'https://nmap.org/', docs: true },
        { name: 'Masscan', category: ' scanning', description: 'Internet-scale port scanner capable of scanning the entire internet', website: 'https://github.com/robertdavidgraham/masscan', docs: false },
        { name: 'Zmap', category: ' scanning', description: 'Fast network scanner designed for internet-scale network studies', website: 'https://zmap.io/', docs: false },
        { name: 'Angry IP Scanner', category: ' scanning', description: 'Fast and friendly network scanner for Windows, Mac, and Linux', website: 'https://angryip.org/', docs: false },
        { name: 'Unicornscan', category: ' scanning', description: 'Information gathering and correlation engine for security researchers', website: 'https://github.com/unicornscan/unicornscan', docs: false }
    ],
    exploitation: [
        { name: 'Metasploit', category: ' exploitation', description: 'Penetration testing framework for developing and executing exploit code', website: 'https://www.metasploit.com/', docs: true },
        { name: 'Sqlmap', category: ' exploitation', description: 'Automatic SQL injection and database takeover tool', website: 'http://sqlmap.org/', docs: true },
        { name: 'Burp Suite', category: ' exploitation', description: 'Integrated platform for performing security testing of web applications', website: 'https://portswigger.net/burp', docs: true },
        { name: 'Exploit-db', category: ' exploitation', description: 'The ultimate archive of exploits and vulnerable software', website: 'https://www.exploit-db.com/', docs: false },
        { name: 'Weevely', category: ' exploitation', description: 'Weaponized web shell for stealthy post-exploitation', website: 'https://github.com/epinna/weevely3', docs: false }
    ],
    forensics: [
        { name: 'Sleuth Kit', category: ' forensics', description: 'Library and collection of digital forensics tools', website: 'https://www.sleuthkit.org/', docs: false },
        { name: 'Autopsy', category: ' forensics', description: 'Graphic interface to The Sleuth Kit and other digital forensics tools', website: 'https://www.autopsy.com/', docs: true },
        { name: 'Volatility', category: ' forensics', description: 'Advanced memory forensics framework for incident response and malware analysis', website: 'https://www.volatilityfoundation.org/', docs: true },
        { name: 'Strings', category: ' forensics', description: 'Extract printable character sequences from binary files', website: 'https://sourceware.org/binutils/docs/binutils/strings.html', docs: false },
        { name: 'Wireshark', category: ' forensics', description: 'World\'s foremost network protocol analyzer for deep packet inspection', website: 'https://www.wireshark.org/', docs: true }
    ]
};

// ============================================
// TOOL DOCUMENTATION - Full Guides
// ============================================

const toolDocs = {
    Nmap: {
        title: 'NMAP - Network Mapper',
        category: 'SCANNING',
        description: 'Free and open-source utility for network discovery and security auditing.',
        install: {
            linux: 'sudo apt update\nsudo apt install nmap -y',
            windows: 'Download from https://nmap.org/download\nRun nmap-<version>-setup.exe',
            macos: 'brew install nmap'
        },
        protocol: [
            { step: 'Identify Target', detail: 'Determine the IP address or hostname to scan.' },
            { step: 'Choose Scan Type', detail: 'Select scan: SYN stealth, version detection, or full port scan.' },
            { step: 'Execute Scan', detail: 'Run nmap with your chosen flags against the target.' },
            { step: 'Analyze Results', detail: 'Review open ports, services, and versions.' },
            { step: 'Document Findings', detail: 'Record findings in a formal report.' }
        ],
        commands: [
            { name: 'nmap <target>', desc: 'Basic scan - checks 1000 most common ports' },
            { name: 'nmap -sS <target>', desc: 'TCP SYN stealth scan' },
            { name: 'nmap -sV <target>', desc: 'Service version detection' },
            { name: 'nmap -O <target>', desc: 'OS detection' },
            { name: 'nmap -p- <target>', desc: 'Full port scan (65535 ports)' },
            { name: 'nmap -A <target>', desc: 'Aggressive scan with OS and version detection' },
            { name: 'nmap -sn <network>', desc: 'Ping sweep - host discovery only' },
            { name: 'nmap --script vuln <target>', desc: 'Run vulnerability scanning scripts' }
        ],
        output: `Starting Nmap 7.93 at 2024-01-15 14:30:00 UTC
Nmap scan report for 192.168.1.10
Host is up (0.0024s latency).
PORT     STATE SERVICE    VERSION
22/tcp   open  ssh        OpenSSH 8.2p1
80/tcp   open  http       Apache httpd 2.4.41
443/tcp  open  ssl/http   Apache httpd 2.4.41`,
        useCases: [
            'Network inventory and asset discovery',
            'Identifying open ports and running services',
            'OS fingerprinting for target profiling',
            'Firewall rule testing',
            'Vulnerability scanning with NSE scripts'
        ]
    },
    Sqlmap: {
        title: 'SQLMAP - Automatic SQL Injection Tool',
        category: 'EXPLOITATION',
        description: 'Automates the process of detecting and exploiting SQL injection flaws.',
        install: {
            linux: 'git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git sqlmap-dev\ncd sqlmap-dev\npython3 sqlmap.py -h',
            windows: 'Download from https://sqlmap.org/\nRun: python sqlmap.py -h',
            macos: 'brew install sqlmap'
        },
        protocol: [
            { step: 'Identify Target URL', detail: 'Find a URL with parameters that may be vulnerable.' },
            { step: 'Test for Vulnerability', detail: 'Run sqlmap against the target URL.' },
            { step: 'Enumerate Database', detail: 'If vulnerable, enumerate databases and tables.' },
            { step: 'Extract Data', detail: 'Extract specific data from the database.' },
            { step: 'Report Findings', detail: 'Document all vulnerable parameters.' }
        ],
        commands: [
            { name: 'sqlmap -u "<url>"', desc: 'Test URL for SQL injection' },
            { name: 'sqlmap -u "<url>" --dbs', desc: 'Enumerate all databases' },
            { name: 'sqlmap -u "<url>" -D <db> --tables', desc: 'List tables in a database' },
            { name: 'sqlmap -u "<url>" -D <db> -T <table> --dump', desc: 'Dump all data from a table' },
            { name: 'sqlmap -u "<url>" --batch', desc: 'Run with default answers' }
        ],
        output: `sqlmap/1.6.2#dev@https://sqlmap.org/
[*] starting @ 14:32:10 /2024-01-15/
[14:32:10] [INFO] testing connection to the target URL
[14:32:14] [INFO] GET parameter 'id' is injectable
[14:32:15] [INFO] the back-end DBMS is MySQL
available databases [2]:
[*] information_schema
[*] users_db`,
        useCases: [
            'Detect SQL injection vulnerabilities',
            'Enumerate database structure',
            'Extract data from vulnerable databases',
            'Web application security testing'
        ]
    },
    Wireshark: {
        title: 'Wireshark - Network Protocol Analyzer',
        category: 'FORENSICS',
        description: 'World\'s foremost network protocol analyzer for deep packet inspection.',
        install: {
            linux: 'sudo apt update\nsudo apt install wireshark -y',
            windows: 'Download from https://www.wireshark.org/download.html',
            macos: 'brew install --cask wireshark'
        },
        protocol: [
            { step: 'Install and Launch', detail: 'Install Wireshark and launch with capture permissions.' },
            { step: 'Select Interface', detail: 'Choose the network interface to capture from.' },
            { step: 'Start Capture', detail: 'Click start to begin recording network traffic.' },
            { step: 'Apply Filters', detail: 'Use display filters to narrow down traffic.' },
            { step: 'Analyze Packets', detail: 'Inspect individual packets and protocol details.' }
        ],
        commands: [
            { name: 'wireshark', desc: 'Launch Wireshark GUI' },
            { name: 'tshark -i eth0', desc: 'CLI: capture on interface eth0' },
            { name: 'tshark -r capture.pcap', desc: 'Read a saved capture file' },
            { name: 'tcp.port==80', desc: 'Filter: show only HTTP traffic' },
            { name: 'dns', desc: 'Filter: show only DNS traffic' }
        ],
        output: `Frame 1: 78 bytes on wire
Ethernet II, Src: 00:0c:29:xx:xx:xx, Dst: 00:50:56:xx:xx:xx
Internet Protocol Version 4, Src: 192.168.1.10, Dst: 93.184.216.34
Transmission Control Protocol, Src Port: 54321, Dst Port: 80
Hypertext Transfer Protocol
GET / HTTP/1.1\r\n
Host: example.com\r\n`,
        useCases: [
            'Network troubleshooting',
            'Security analysis and intrusion detection',
            'Protocol development and debugging',
            'Network forensics and incident response'
        ]
    },
    Metasploit: {
        title: 'METASPLOIT - Penetration Testing Framework',
        category: 'EXPLOITATION',
        description: 'Framework for developing and executing exploit code against remote targets.',
        install: {
            linux: 'curl https://raw.githubusercontent.com/rapid7/metasploit-framework/master/msfupdate | bash',
            windows: 'Download installer from https://www.metasploit.com/download',
            macos: 'brew install metasploit'
        },
        protocol: [
            { step: 'Start Framework', detail: 'Launch msfconsole and wait for it to load.' },
            { step: 'Select Exploit', detail: 'Choose an exploit module matching the target vulnerability.' },
            { step: 'Configure Options', detail: 'Set RHOST, RPORT, LHOST, LPORT and other options.' },
            { step: 'Select Payload', detail: 'Choose a payload (reverse shell, meterpreter, etc.).' },
            { step: 'Execute Exploit', detail: 'Run the exploit to establish a session.' }
        ],
        commands: [
            { name: 'msfconsole', desc: 'Launch Metasploit Framework console' },
            { name: 'use exploit/windows/smb/ms17_010_eternalblue', desc: 'Select EternalBlue exploit module' },
            { name: 'set RHOST 192.168.1.10', desc: 'Set target IP address' },
            { name: 'set PAYLOAD windows/x64/meterpreter/reverse_tcp', desc: 'Set the payload' },
            { name: 'exploit', desc: 'Run the exploit against the target' },
            { name: 'sessions -l', desc: 'List active sessions' }
        ],
        output: `msf6 > use exploit/windows/smb/ms17_010_eternalblue
msf6 exploit(...) > set RHOST 192.168.1.10
RHOST => 192.168.1.10
msf6 exploit(...) > set LHOST 192.168.1.5
LHOST => 192.168.1.5
msf6 exploit(...) > exploit
[*] Started reverse TCP handler on 192.168.1.5:4444`,
        useCases: [
            'Vulnerability exploitation and validation',
            'Penetration testing and red team exercises',
            'Post-exploitation and privilege escalation',
            'Security research'
        ]
    },
    Autopsy: {
        title: 'AUTOSPY - Digital Forensics Platform',
        category: 'FORENSICS',
        description: 'Graphic interface to The Sleuth Kit for digital forensics investigations.',
        install: {
            linux: 'Download from https://www.autopsy.com/download\n./autopsy',
            windows: 'Download installer from https://www.autopsy.com/download',
            macos: 'Download DMG from https://www.autopsy.com/download'
        },
        protocol: [
            { step: 'Create New Case', detail: 'Launch Autopsy and create a new case.' },
            { step: 'Add Data Source', detail: 'Add disk image, directory, or physical drive.' },
            { step: 'Ingest Data', detail: 'Run ingest modules against the data.' },
            { step: 'Review Results', detail: 'Examine extracted files and artifacts.' },
            { step: 'Generate Report', detail: 'Create a forensic report.' }
        ],
        commands: [
            { name: './autopsy', desc: 'Launch Autopsy GUI' },
            { name: 'Case Name', desc: 'Enter case name and number' },
            { name: 'Add Data Source', desc: 'Select disk image or drive to analyze' },
            { name: 'Ingest Modules', desc: 'Choose forensic modules to run' },
            { name: 'Keyword Search', desc: 'Search all data for keywords' },
            { name: 'Report', desc: 'Export findings as report' }
        ],
        output: `Case: Corporate_Investigation_2024
Data Source: evidence_image.ewf
Size: 45.2 GB
Items: 1,234,567
Ingest Results:
- File Type Identification: 15,234 files
- Keyword Search: 42 matches
- Hash Matching: 3 known bad files`,
        useCases: [
            'Digital forensics investigations',
            'Incident response and breach analysis',
            'Law enforcement evidence examination',
            'Malware analysis and artifact recovery'
        ]
    },
    Amass: {
        title: 'AMASS - Attack Surface Mapping',
        category: 'RECONNAISSANCE',
        description: 'In-depth attack surface mapping and asset discovery tool.',
        install: {
            linux: 'sudo apt install amass -y',
            windows: 'Download from https://github.com/OWASP/Amass/releases',
            macos: 'brew install amass'
        },
        protocol: [
            { step: 'Define Target Domain', detail: 'Specify the target domain for mapping.' },
            { step: 'Run Enumeration', detail: 'Execute Amass to discover subdomains and assets.' },
            { step: 'Review Results', detail: 'Analyze discovered assets and IPs.' },
            { step: 'Visualize Map', detail: 'Use Amass visualization for asset relationships.' },
            { step: 'Export Findings', detail: 'Export results for other tools.' }
        ],
        commands: [
            { name: 'amass enum -d example.com', desc: 'Enumerate subdomains for a domain' },
            { name: 'amass intel -org "Example Corp"', desc: 'Gather intelligence about an organization' },
            { name: 'amass viz -d3 -o graph.html', desc: 'Generate D3.js visualization graph' },
            { name: 'amass track -d example.com', desc: 'Monitor attack surface changes' }
        ],
        output: `__      __      _   _  ____  _____  ___   ____
\ \    / /   | \ | ||  _ \| ____|/ _ \ / ___|
 \ \  / /    |  \| || |_) |  _| | | | |
  \ \/ /     | |\  ||  _ <| |___| |_| | |___
   \  /      |_| \_||_| \_\_____|\___/ \____|
    \/
[*] Enumerating subdomains for example.com
[*] Performing DNS resolution
www.example.com     192.0.2.2
mail.example.com    192.0.2.3
dev.example.com     192.0.2.10`,
        useCases: [
            'Attack surface mapping and asset discovery',
            'Subdomain enumeration',
            'External network footprint analysis',
            'Bug bounty reconnaissance'
        ]
    },
    BurpSuite: {
        title: 'BURP SUITE - Web Application Security Testing',
        category: 'EXPLOITATION',
        description: 'Integrated platform for security testing of web applications.',
        install: {
            linux: 'Download from https://portswigger.net/burp/communitydownload\njava -jar burpsuite_community_linux.sh',
            windows: 'Download from https://portswigger.net/burp/communitydownload',
            macos: 'Download DMG from https://portswigger.net/burp/communitydownload'
        },
        protocol: [
            { step: 'Configure Proxy', detail: 'Set up Burp Suite as a proxy and configure your browser.' },
            { step: 'Intercept Traffic', detail: 'Turn on intercept to view and modify HTTP traffic.' },
            { step: 'Map Application', detail: 'Spider the target to discover endpoints.' },
            { step: 'Test for Vulnerabilities', detail: 'Use Scanner or manual testing.' },
            { step: 'Exploit Findings', detail: 'Use Repeater and Intruder to test vulnerabilities.' }
        ],
        commands: [
            { name: 'burpsuite', desc: 'Launch Burp Suite' },
            { name: 'Proxy > HTTP history', desc: 'View intercepted HTTP requests' },
            { name: 'Repeater', desc: 'Modify and resend requests' },
            { name: 'Intruder', desc: 'Automated attacks against parameters' },
            { name: 'Decoder', desc: 'Encode/decode data' },
            { name: 'Comparer', desc: 'Compare two pieces of data' }
        ],
        output: `HTTP/1.1 200 OK
Date: Mon, 15 Jan 2024 14:45:30 GMT
Server: Apache/2.4.41 (Ubuntu)
Content-Type: text/html; charset=UTF-8

<!DOCTYPE html>
<html>
<head><title>Example Application</title></head>
<body>
<h1>Welcome to the Application</h1>
</body>
</html>`,
        useCases: [
            'Web application penetration testing',
            'Manual vulnerability testing',
            'API security testing',
            'Session management analysis'
        ]
    }
};

// ============================================
// LIVE NEWS FROM REDDIT
// ============================================

async function fetchCyberNews() {
    try {
        const newsContainer = document.getElementById('cyberNews');
        const newsTime = document.getElementById('newsTime');
        if (!newsContainer) return;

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
                        subreddit: child.data.subreddit
                    }));
                allPosts = allPosts.concat(posts);
            } catch (err) {
                console.error('Error fetching from r/' + sub + ':', err);
            }
        }

        allPosts.sort((a, b) => b.ups - a.ups);
        const topPosts = allPosts.slice(0, 6);

        renderNewsCarousel(newsContainer, topPosts);
        updateNewsTime(newsTime);

        setInterval(() => {
            const currentIndex = (parseInt(newsContainer.dataset.currentIndex || '0') + 1) % Math.max(topPosts.length, 1);
            newsContainer.dataset.currentIndex = currentIndex;
            renderNewsCard(newsContainer, currentIndex);
            updateNewsTime(newsTime);
        }, 8000);

        if (topPosts.length > 0) {
            renderNewsCard(newsContainer, 0);
            newsContainer.dataset.currentIndex = '0';
        }
    } catch (err) {
        console.error('News fetch failed:', err);
    }
}

function renderNewsCarousel(container, posts) {
    container.innerHTML = '';
    posts.forEach((post, i) => {
        const card = document.createElement('div');
        card.className = 'news-item ' + (i === 0 ? 'active' : 'inactive');
        card.dataset.index = i;
        card.innerHTML = '<div class="news-meta"><span class="news-source">r/' + post.subreddit + '</span><span class="news-score">' + post.ups + ' ▲ ' + post.comments + '💬</span></div><div class="news-title">' + post.title + '</div>';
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
    element.textContent = 'Updated: ' + now.toLocaleTimeString();
}

// ============================================
// MATRIX RAIN BACKGROUND
// ============================================

function initMatrixRain() {
    try {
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
    } catch (err) {
        console.error('Matrix rain failed:', err);
    }
}

// ============================================
// TOOL MODAL SYSTEM
// ============================================

const toolModal = document.createElement('div');
toolModal.id = 'toolModal';
toolModal.className = 'modal-overlay';
toolModal.innerHTML = '<div class="modal-container"><div class="modal-header"><div class="modal-close" id="closeToolModal">✕</div><div class="modal-badge" id="modalCategory"></div><h1 id="modalTitle">Tool Name</h1></div><div class="modal-body"><div class="modal-section"><h2>Overview</h2><p id="modalDescription"></p></div><div class="modal-section"><h2>Installation</h2><div class="install-tabs"><button class="install-tab active" data-os="linux">Linux</button><button class="install-tab" data-os="windows">Windows</button><button class="install-tab" data-os="macos">macOS</button><button class="install-tab web-link" data-os="website" style="margin-left:auto; background:rgba(0,255,136,0.1); border-color:rgba(0,255,136,0.3); color:#00ff88;">🌐 Official Website</button></div><div class="install-content"><div class="install-pane active" id="install-linux"></div><div class="install-pane" id="install-windows"></div><div class="install-pane" id="install-macos"></div><div class="install-pane" id="install-website"></div></div></div><div class="modal-section" id="protocol-section"><h2>Step-by-Step Protocol</h2><ol class="protocol-list" id="modalProtocol"></ol></div><div class="modal-section" id="commands-section"><h2>Command Reference</h2><div class="cmd-grid" id="modalCommands"></div></div><div class="modal-section" id="output-section"><h2>Output Interpretation</h2><div class="output-box" id="modalOutput"></div></div><div class="modal-section" id="usecases-section"><h2>Common Use Cases</h2><ul class="use-cases" id="modalUseCases"></ul></div><div class="modal-warning">⚠️ <strong>Legal Disclaimer:</strong> Only test systems you own or have explicit written permission to test.</div></div></div>';
document.body.appendChild(toolModal);

let currentToolDoc = null;

function openToolModal(toolName) {
    try {
        const doc = toolDocs[toolName];
        const tool = findTool(toolName);

        if (!doc && !tool) return;

        currentToolDoc = doc;

        document.getElementById('modalTitle').textContent = doc ? doc.title : tool.name;
        document.getElementById('modalCategory').textContent = doc ? doc.category : tool.category.trim().toUpperCase();
        document.getElementById('modalDescription').textContent = doc ? doc.description : tool.description;

        const hasFullDocs = !!doc;
        document.getElementById('protocol-section').style.display = hasFullDocs ? 'block' : 'none';
        document.getElementById('commands-section').style.display = hasFullDocs ? 'block' : 'none';
        document.getElementById('output-section').style.display = hasFullDocs ? 'block' : 'none';
        document.getElementById('usecases-section').style.display = hasFullDocs ? 'block' : 'none';

        if (hasFullDocs) {
            document.getElementById('install-linux').innerHTML = '<pre>' + doc.install.linux + '</pre>';
            document.getElementById('install-windows').innerHTML = '<pre>' + doc.install.windows + '</pre>';
            document.getElementById('install-macos').innerHTML = '<pre>' + doc.install.macos + '</pre>';

            const protocolList = document.getElementById('modalProtocol');
            protocolList.innerHTML = '';
            doc.protocol.forEach(p => {
                const li = document.createElement('li');
                li.innerHTML = '<strong>' + p.step + '</strong>' + p.detail;
                protocolList.appendChild(li);
            });

            const cmdGrid = document.getElementById('modalCommands');
            cmdGrid.innerHTML = '';
            doc.commands.forEach(c => {
                const card = document.createElement('div');
                card.className = 'cmd-card';
                card.innerHTML = '<span class="cmd-name">' + c.name + '</span><span class="cmd-desc">' + c.desc + '</span>';
                cmdGrid.appendChild(card);
            });

            document.getElementById('modalOutput').textContent = doc.output;

            const useCases = document.getElementById('modalUseCases');
            useCases.innerHTML = '';
            doc.useCases.forEach(u => {
                const li = document.createElement('li');
                li.textContent = u;
                useCases.appendChild(li);
            });
        } else {
            const websitePane = document.getElementById('install-website');
            websitePane.innerHTML = '<div class="website-redirect"><div class="website-icon">🌐</div><div class="website-text"><div style="color:#00ff88; font-weight:bold; margin-bottom:8px;">Official Website</div><div style="color:#bbb; font-family:\'Space Mono\', monospace; word-break:break-all;">' + tool.website + '</div></div><button class="btn btn-web" onclick="window.open(\'' + tool.website + '\', \'_blank\')" style="margin-top:15px;">Visit Official Website</button></div>';
        }

        document.querySelectorAll('.install-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.install-pane').forEach(p => p.classList.remove('active'));

        if (hasFullDocs) {
            document.querySelector('.install-tab[data-os="linux"]').classList.add('active');
            document.getElementById('install-linux').classList.add('active');
        } else {
            document.querySelector('.install-tab[data-os="website"]').classList.add('active');
            document.getElementById('install-website').classList.add('active');
        }

        toolModal.classList.add('active');
    } catch (err) {
        console.error('openToolModal error:', err);
    }
}

function closeToolModal() {
    toolModal.classList.remove('active');
    currentToolDoc = null;
}

function findTool(name) {
    for (const category of Object.values(toolsData)) {
        const found = category.find(t => t.name === name);
        if (found) return found;
    }
    return null;
}

// ============================================
// TERMINAL COMMAND INTERFACE
// ============================================

const terminalOverlay = document.createElement('div');
terminalOverlay.className = 'terminal-overlay';
terminalOverlay.innerHTML = '<div class="terminal-header"><div class="terminal-title">ROOT@CYBER:~#</div><button class="terminal-close" id="closeTerminal">✕</button></div><div class="terminal-body" id="terminalBody"><div class="terminal-line">Welcome to Cyber Tools Terminal v2.0</div><div class="terminal-line">Type \'help\' for available commands</div><div class="terminal-line"></div></div><div class="terminal-input"><span class="prompt">root@cyber:~$</span><input type="text" id="terminalInput" autofocus autocomplete="off"></div>';
document.body.appendChild(terminalOverlay);

let terminalHistory = ['help', 'ls', 'clear', 'exec', 'docs', 'news', 'matrix', 'exit'];
let terminalHistoryIndex = -1;

function openTerminal() {
    terminalOverlay.classList.add('active');
    const input = document.getElementById('terminalInput');
    if (input) input.focus();
}

function closeTerminal() {
    terminalOverlay.classList.remove('active');
}

function addTerminalLine(text, type) {
    type = type || 'normal';
    const body = document.getElementById('terminalBody');
    const line = document.createElement('div');
    line.className = 'terminal-line ' + type;
    line.textContent = text;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
}

function processCommand(cmd) {
    try {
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
                addTerminalLine('Tip: Click the tool card to visit its official website', 'output');
            }
        } else if (lower === 'news') {
            fetchCyberNews();
            addTerminalLine('News feed refreshed from Reddit (r/cybersecurity, r/netsec)');
        } else if (lower === 'matrix') {
            const canvas = document.querySelector('.matrix-canvas');
            if (canvas) {
                canvas.style.opacity = canvas.style.opacity === '0.15' ? '0.4' : '0.15';
            }
            addTerminalLine('Matrix intensity toggled');
        } else if (lower === 'clear') {
            body.innerHTML = '';
            addTerminalLine('Terminal cleared');
        } else if (lower === 'exit') {
            closeTerminal();
        } else {
            addTerminalLine('Command not found: ' + cmd, 'error');
        }
    } catch (err) {
        console.error('processCommand error:', err);
    }
}

function executeToolSimulation(toolName) {
    try {
        const body = document.getElementById('terminalBody');
        const tool = findTool(toolName);

        if (!tool) {
            addTerminalLine('Tool not found: ' + toolName, 'error');
            return;
        }

        addTerminalLine('[EXECUTING] ' + tool.name + '...', 'exec');
        addTerminalLine('> ' + tool.description, 'output');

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
    } catch (err) {
        console.error('executeToolSimulation error:', err);
    }
}

// ============================================
// TOOL RENDERING
// ============================================

function renderTools(category) {
    try {
        const gridId = category + 'Tools';
        const grid = document.getElementById(gridId);
        if (!grid) {
            console.error('Grid not found:', gridId);
            return;
        }
        grid.innerHTML = '';

        const tools = toolsData[category];
        if (!tools || tools.length === 0) {
            grid.innerHTML = '<div style="color:#666; padding:20px;">No tools in this category</div>';
            return;
        }

        tools.forEach(tool => {
            const card = document.createElement('div');
            card.className = 'tool-card';
            card.dataset.tool = tool.name;
            card.dataset.website = tool.website || '';
            card.innerHTML = '<div class="tool-header"><h3>' + tool.name + '</h3><button class="exec-btn" data-tool="' + tool.name + '">EXEC</button></div><p>' + tool.description + '</p><span class="category">' + tool.category.trim() + '</span>';
            grid.appendChild(card);
        });

        grid.querySelectorAll('.exec-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                openTerminal();
                processCommand('exec ' + this.dataset.tool);
            });
        });

        grid.querySelectorAll('.tool-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('exec-btn')) return;
                const toolName = this.dataset.tool;
                const website = this.dataset.website;

                if (toolDocs[toolName]) {
                    openToolModal(toolName);
                } else if (website) {
                    window.open(website, '_blank');
                }
            });
        });
    } catch (err) {
        console.error('renderTools error:', err);
    }
}

function renderDashboard() {
    try {
        const grid = document.getElementById('dashboardTools');
        if (!grid) {
            console.error('Dashboard tools grid not found');
            return;
        }
        grid.innerHTML = '';

        const allTools = [];
        Object.values(toolsData).forEach(arr => allTools.push(...arr));
        const featured = allTools.slice(0, 6);

        featured.forEach(tool => {
            const card = document.createElement('div');
            card.className = 'tool-card';
            card.dataset.tool = tool.name;
            card.dataset.website = tool.website || '';
            card.innerHTML = '<div class="tool-header"><h3>' + tool.name + '</h3><button class="exec-btn" data-tool="' + tool.name + '">EXEC</button></div><p>' + tool.description + '</p><span class="category">' + tool.category.trim() + '</span>';
            grid.appendChild(card);
        });

        grid.querySelectorAll('.exec-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                openTerminal();
                processCommand('exec ' + this.dataset.tool);
            });
        });

        grid.querySelectorAll('.tool-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('exec-btn')) return;
                const toolName = this.dataset.tool;
                const website = this.dataset.website;

                if (toolDocs[toolName]) {
                    openToolModal(toolName);
                } else if (website) {
                    window.open(website, '_blank');
                }
            });
        });
    } catch (err) {
        console.error('renderDashboard error:', err);
    }
}

function updateStats() {
    try {
        const totalTools = Object.values(toolsData).reduce(function(sum, arr) { return sum + arr.length; }, 0);
        const totalCategories = Object.keys(toolsData).length;
        const toolsEl = document.getElementById('totalTools');
        const catsEl = document.getElementById('totalCategories');
        const execsEl = document.getElementById('totalExecutions');
        if (toolsEl) toolsEl.textContent = totalTools;
        if (catsEl) catsEl.textContent = totalCategories;
        if (execsEl) execsEl.textContent = '0';
        console.log('Stats updated:', totalTools, 'tools,', totalCategories, 'categories');
    } catch (err) {
        console.error('updateStats error:', err);
    }
}

// ============================================
// UPTIME COUNTER
// ============================================

function startUptime() {
    try {
        const start = Date.now();
        setInterval(() => {
            const diff = Date.now() - start;
            const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
            const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
            const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
            const el = document.getElementById('uptime');
            if (el) el.textContent = h + ':' + m + ':' + s;
        }, 1000);
    } catch (err) {
        console.error('startUptime error:', err);
    }
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    try {
        if ((e.key === '`' || (e.ctrlKey && e.key === 'k')) && !e.shiftKey) {
            e.preventDefault();
            if (terminalOverlay.classList.contains('active')) {
                closeTerminal();
            } else {
                openTerminal();
            }
        }

        if (e.key === 'Escape' && toolModal.classList.contains('active')) {
            closeToolModal();
        }

        const input = document.getElementById('terminalInput');
        if (terminalOverlay.classList.contains('active') && document.activeElement === input) {
            if (e.key === 'Enter') {
                const cmd = input.value;
                addTerminalLine('root@cyber:~$ ' + cmd, 'command');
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
    } catch (err) {
        console.error('Keydown error:', err);
    }
});

// ============================================
// NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    try {
        updateStats();
        renderDashboard();

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                navLinks.forEach(function(l) { l.classList.remove('active'); });
                link.classList.add('active');

                const section = link.dataset.section;
                document.querySelectorAll('section').forEach(function(s) { s.classList.remove('active'); });
                const sec = document.getElementById(section);
                if (sec) sec.classList.add('active');

                if (section !== 'dashboard') {
                    renderTools(section);
                }
            });
        });

        // Click Dashboard to initialize
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) activeLink.click();

        fetchCyberNews().catch(function() {});
        initMatrixRain();
        startUptime();

        const closeTerminalBtn = document.getElementById('closeTerminal');
        if (closeTerminalBtn) closeTerminalBtn.addEventListener('click', closeTerminal);

        const closeToolModalBtn = document.getElementById('closeToolModal');
        if (closeToolModalBtn) closeToolModalBtn.addEventListener('click', closeToolModal);

        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) refreshBtn.addEventListener('click', fetchCyberNews);

        document.querySelectorAll('.install-tab').forEach(function(tab) {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.install-tab').forEach(function(t) { t.classList.remove('active'); });
                document.querySelectorAll('.install-pane').forEach(function(p) { p.classList.remove('active'); });
                tab.classList.add('active');
                const pane = document.getElementById('install-' + tab.dataset.os);
                if (pane) pane.classList.add('active');
            });
        });

        toolModal.addEventListener('click', function(e) {
            if (e.target === toolModal) closeToolModal();
        });
    } catch (err) {
        console.error('App initialization error:', err);
        // Fallback stats
        const toolsEl = document.getElementById('totalTools');
        const catsEl = document.getElementById('totalCategories');
        if (toolsEl) toolsEl.textContent = '20';
        if (catsEl) catsEl.textContent = '4';
    }
});

window.addEventListener('error', function(e) {
    console.error('Global JS error:', e.error);
});