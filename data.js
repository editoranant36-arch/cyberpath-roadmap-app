window.ROADMAP_DATA = [
  {
    id: "week-1",
    title: "Week 1: Computer fundamentals",
    level: "Beginner",
    hours: "8–10 hrs",
    summary: "Build a rock-solid mental model of how hardware, operating systems, memory, and virtualization work.",
    subtopics: [
      "CPU, RAM, Storage & Bus architecture",
      "Binary, Hexadecimal & ASCII encoding",
      "OS Kernel vs User Space & Processes",
      "File systems (NTFS, ext4, FAT32) & Boot flow",
      "Virtualization basics (VirtualBox / VMware / VMs)"
    ]
  },
  {
    id: "week-2",
    title: "Week 2: Networking",
    level: "Beginner",
    hours: "10–12 hrs",
    summary: "Understand how packets travel across networks, how IPs/subnets work, and what core protocols do.",
    subtopics: [
      "OSI 7-Layer & TCP/IP models",
      "IPv4, Subnetting (CIDR) & NAT",
      "TCP 3-way handshake vs UDP",
      "DNS, DHCP, HTTP/HTTPS, SSH & ARP",
      "Common ports & firewall rules"
    ]
  },
  {
    id: "week-3",
    title: "Week 3: Linux",
    level: "Beginner",
    hours: "10–12 hrs",
    summary: "Become comfortable in the Linux terminal—the daily driver for security engineers and analysts.",
    subtopics: [
      "Filesystem hierarchy (/etc, /var/log, /bin, /home)",
      "Users, groups, sudo & chmod/chown permissions",
      "Process & service management (ps, top, systemctl)",
      "Text processing (grep, awk, sed, pipes & redirection)",
      "Bash scripting basics for automation"
    ]
  },
  {
    id: "week-4",
    title: "Week 4: Python and Git",
    level: "Intermediate",
    hours: "12–14 hrs",
    summary: "Automate repetitive security tasks with Python and manage code cleanly with Git.",
    subtopics: [
      "Python data types, loops, functions & error handling",
      "Parsing logs, JSON & regex in Python",
      "HTTP requests & interacting with APIs",
      "Git workflow: init, status, commit, branch, merge",
      "Pushing repos & writing clean READMEs on GitHub"
    ]
  },
  {
    id: "week-5",
    title: "Week 5: Cybersecurity fundamentals",
    level: "Intermediate",
    hours: "10–12 hrs",
    summary: "Master core security principles, cryptography, identity, and common web/network vulnerabilities.",
    subtopics: [
      "CIA Triad, Risk, Threats & Vulnerabilities",
      "Hashing (SHA-256) vs Encryption (AES, RSA) & TLS",
      "IAM, MFA, RBAC & Least Privilege",
      "OWASP Top 10 (XSS, SQLi, IDOR, Broken Auth)",
      "Phishing, Malware types & Social Engineering"
    ]
  },
  {
    id: "week-6",
    title: "Week 6: Security tools",
    level: "Intermediate",
    hours: "12–15 hrs",
    summary: "Get hands-on with the industry-standard tools used for scanning, traffic inspection, and web testing.",
    subtopics: [
      "Nmap host discovery, port & service scanning",
      "Wireshark packet capture & display filters",
      "Burp Suite proxy, Repeater & HTTP interception",
      "Vulnerability scanning concepts (Nessus / OpenVAS)",
      "Metasploit & safe lab exploitation basics"
    ]
  },
  {
    id: "week-7",
    title: "Week 7: SOC Analyst",
    level: "Advanced",
    hours: "14–16 hrs",
    summary: "Think like a Blue Team defender: correlate alerts, triage incidents, and hunt threats.",
    subtopics: [
      "SIEM fundamentals & log correlation (Splunk / ELK)",
      "Incident Response lifecycle (PICERL)",
      "Phishing email & attachment triage",
      "Windows Event Logs & Sysmon telemetry",
      "MITRE ATT&CK framework & IOC analysis"
    ]
  },
  {
    id: "week-8",
    title: "Week 8: Projects and portfolio",
    level: "Advanced",
    hours: "15+ hrs",
    summary: "Turn your knowledge into tangible proof-of-work that hiring managers can inspect.",
    subtopics: [
      "Home SOC lab (SIEM + attacker/victim VMs)",
      "Build & publish a Python security tool on GitHub",
      "Document 3+ CTF or Blue Team lab writeups",
      "Detection rule or Splunk dashboard project",
      "Clean portfolio site / GitHub profile README"
    ]
  },
  {
    id: "final-days",
    title: "Final days: Job preparation",
    level: "Career",
    hours: "10–12 hrs",
    summary: "Package your skills, sharpen interview answers, and map out your target roles and certifications.",
    subtopics: [
      "Tailor resume for SOC Tier 1 / Junior SecOps",
      "Technical interview drills (ports, logs, OWASP, IR)",
      "Scenario-based troubleshooting practice",
      "LinkedIn optimization & targeted networking",
      "Certification plan (Security+, BTL1, PNPT)"
    ]
  }
];

window.QUIZ_QUESTIONS = [
  {
    id: "w1-q1",
    weekId: "week-1",
    difficulty: "Beginner",
    question: "Which memory type is volatile and loses its contents when power is turned off?",
    options: ["SSD", "RAM", "ROM", "NVMe Flash"],
    answer: 1,
    explanation: "RAM (Random Access Memory) is volatile memory used for active processes and data; SSD, ROM, and NVMe persist data without power."
  },
  {
    id: "w1-q2",
    weekId: "week-1",
    difficulty: "Beginner",
    question: "What is the hexadecimal representation of the decimal number 255?",
    options: ["0xFE", "0xFF", "0x100", "0xAF"],
    answer: 1,
    explanation: "255 = 15×16 + 15, and 15 in hex is F, so 255 is 0xFF (also 11111111 in binary)."
  },
  {
    id: "w1-q3",
    weekId: "week-1",
    difficulty: "Intermediate",
    question: "Why do operating systems separate Kernel Space from User Space?",
    options: [
      "To make UI animations render faster",
      "To prevent untrusted user applications from directly accessing hardware or other processes' memory",
      "To allow programs to bypass CPU scheduling",
      "To store BIOS settings permanently"
    ],
    answer: 1,
    explanation: "Privilege separation protects system stability and security—user-mode apps must use controlled system calls to request kernel services."
  },
  {
    id: "w1-q4",
    weekId: "week-1",
    difficulty: "Intermediate",
    question: "When testing potentially malicious files in a VM, which hypervisor feature lets you quickly revert the VM to a clean state?",
    options: ["Port forwarding", "Snapshots", "Bridged networking", "Swap partition"],
    answer: 1,
    explanation: "Snapshots capture the exact disk and memory state of a VM so you can roll back cleanly after an experiment."
  },
  {
    id: "w1-q5",
    weekId: "week-1",
    difficulty: "Beginner",
    question: "Which file system is the default for most modern Linux distributions?",
    options: ["NTFS", "FAT32", "ext4", "HFS+"],
    answer: 2,
    explanation: "ext4 is the standard journaling file system for most Linux distributions, while NTFS is standard for Windows."
  },
  {
    id: "w2-q1",
    weekId: "week-2",
    difficulty: "Beginner",
    question: "At which OSI layer do routers forward packets based on IP addresses?",
    options: ["Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)"],
    answer: 1,
    explanation: "Routers operate at Layer 3 (Network), using IP addresses for logical addressing and routing."
  },
  {
    id: "w2-q2",
    weekId: "week-2",
    difficulty: "Beginner",
    question: "What is the correct sequence of the TCP 3-way handshake?",
    options: ["SYN → ACK → FIN", "SYN → SYN-ACK → ACK", "ACK → SYN → SYN-ACK", "HELLO → SYN → ACK"],
    answer: 1,
    explanation: "TCP establishes a connection via SYN from client, SYN-ACK from server, and ACK from client."
  },
  {
    id: "w2-q3",
    weekId: "week-2",
    difficulty: "Intermediate",
    question: "How many usable host IP addresses are in a /26 IPv4 subnet?",
    options: ["30", "62", "64", "126"],
    answer: 1,
    explanation: "A /26 leaves 6 host bits (2^6 = 64 total addresses). Subtracting network and broadcast addresses leaves 62 usable host IPs."
  },
  {
    id: "w2-q4",
    weekId: "week-2",
    difficulty: "Beginner",
    question: "Which default port does HTTPS use?",
    options: ["22", "53", "80", "443"],
    answer: 3,
    explanation: "HTTPS uses TCP port 443 (HTTP uses 80, SSH uses 22, DNS uses 53)."
  },
  {
    id: "w2-q5",
    weekId: "week-2",
    difficulty: "Intermediate",
    question: "Which protocol resolves an IPv4 address to a local MAC address on a LAN?",
    options: ["DNS", "DHCP", "ARP", "ICMP"],
    answer: 2,
    explanation: "ARP (Address Resolution Protocol) maps a known local IPv4 address to its corresponding Layer 2 MAC address."
  },
  {
    id: "w3-q1",
    weekId: "week-3",
    difficulty: "Beginner",
    question: "In Linux, which directory typically stores system and application log files?",
    options: ["/etc", "/var/log", "/usr/bin", "/tmp"],
    answer: 1,
    explanation: "/var/log holds variable log files such as auth.log, syslog, and service logs."
  },
  {
    id: "w3-q2",
    weekId: "week-3",
    difficulty: "Beginner",
    question: "What permissions does `chmod 750 script.sh` set?",
    options: [
      "rwxr-x--- (owner: rwx, group: r-x, others: none)",
      "rwxrwxr-x (owner: rwx, group: rwx, others: r-x)",
      "rw-r--r-- (owner: rw-, group: r--, others: r--)",
      "r-xr-x--- (owner: r-x, group: r-x, others: none)"
    ],
    answer: 0,
    explanation: "7 = 4+2+1 (rwx), 5 = 4+0+1 (r-x), 0 = ---."
  },
  {
    id: "w3-q3",
    weekId: "week-3",
    difficulty: "Intermediate",
    question: "Which command searches `/var/log/auth.log` case-insensitively for the word 'failed'?",
    options: [
      "find /var/log/auth.log failed",
      "grep -i 'failed' /var/log/auth.log",
      "cat -i failed /var/log/auth.log",
      "awk -f failed /var/log/auth.log"
    ],
    answer: 1,
    explanation: "`grep -i` performs a case-insensitive pattern search in the target file."
  },
  {
    id: "w3-q4",
    weekId: "week-3",
    difficulty: "Intermediate",
    question: "Which command checks the status of the SSH daemon on a systemd-based Linux distro?",
    options: ["systemctl status ssh", "ps -kill sshd", "chmod +x ssh", "ls -la /etc/ssh"],
    answer: 0,
    explanation: "`systemctl status ssh` (or `sshd` depending on distro) displays whether the systemd service is active and recent log lines."
  },
  {
    id: "w3-q5",
    weekId: "week-3",
    difficulty: "Intermediate",
    question: "In Bash, what does the `|` (pipe) operator do?",
    options: [
      "Runs two commands in parallel",
      "Sends stdout of the left command into stdin of the right command",
      "Appends output to a file",
      "Executes the right command only if the left fails"
    ],
    answer: 1,
    explanation: "Piping (`|`) chains commands by connecting standard output of one command to standard input of the next."
  },
  {
    id: "w4-q1",
    weekId: "week-4",
    difficulty: "Beginner",
    question: "Which Python data structure stores unique items with O(1) average membership lookup?",
    options: ["list", "tuple", "set", "string"],
    answer: 2,
    explanation: "A `set` automatically deduplicates elements and uses hashing for fast `in` membership checks—great for IOC/IP blocklists."
  },
  {
    id: "w4-q2",
    weekId: "week-4",
    difficulty: "Intermediate",
    question: "Which Python module from the standard library is best for parsing JSON API responses?",
    options: ["csv", "json", "pickle", "sqlite3"],
    answer: 1,
    explanation: "The built-in `json` module (`json.loads` / `json.load`) safely parses JSON into Python dicts and lists."
  },
  {
    id: "w4-q3",
    weekId: "week-4",
    difficulty: "Beginner",
    question: "Which Git command creates and switches to a new branch named `feature/scanner`?",
    options: [
      "git branch -d feature/scanner",
      "git checkout -b feature/scanner",
      "git commit -m feature/scanner",
      "git merge feature/scanner"
    ],
    answer: 1,
    explanation: "`git checkout -b <branch>` (or `git switch -c <branch>`) creates a new branch and switches to it."
  },
  {
    id: "w4-q4",
    weekId: "week-4",
    difficulty: "Intermediate",
    question: "Why should you NEVER commit `.env` files or API keys to a Git repository?",
    options: [
      "Git cannot track hidden files starting with a dot",
      "Even if deleted in a later commit, secrets remain in Git history and can be leaked",
      "They slow down `git status`",
      "Python cannot read `.env` files if tracked by Git"
    ],
    answer: 1,
    explanation: "Git preserves every historical commit; anyone cloning the repo can extract secrets from older commits unless history is rewritten and keys are rotated."
  },
  {
    id: "w4-q5",
    weekId: "week-4",
    difficulty: "Intermediate",
    question: "When writing a Python log-parser, why is `with open('auth.log') as f:` preferred over `f = open('auth.log')`?",
    options: [
      "It runs the file read on multiple CPU cores",
      "The context manager automatically closes the file handle even if an exception occurs",
      "It converts binary files to UTF-8 automatically",
      "It bypasses file permissions"
    ],
    answer: 1,
    explanation: "A `with` context manager guarantees proper cleanup and prevents leaked file descriptors."
  },
  {
    id: "w5-q1",
    weekId: "week-5",
    difficulty: "Beginner",
    question: "In the CIA Triad, what does 'Integrity' ensure?",
    options: [
      "Systems are always online for authorized users",
      "Data has not been altered or tampered with in an unauthorized way",
      "Data is encrypted so no one can read it",
      "Users can log in without a password"
    ],
    answer: 1,
    explanation: "Confidentiality protects secrecy, Integrity guarantees accuracy/non-tampering, and Availability ensures reliable access."
  },
  {
    id: "w5-q2",
    weekId: "week-5",
    difficulty: "Intermediate",
    question: "How does hashing differ from symmetric encryption?",
    options: [
      "Hashing is one-way; symmetric encryption is reversible with the secret key",
      "Hashing requires two keys; encryption requires none",
      "Symmetric encryption cannot be used on files",
      "Hashing is only used for network routing"
    ],
    answer: 0,
    explanation: "Cryptographic hashes (like SHA-256) are one-way digests used for integrity/password verification, whereas encryption is meant to be decrypted."
  },
  {
    id: "w5-q3",
    weekId: "week-5",
    difficulty: "Intermediate",
    question: "An attacker changes `?user_id=104` to `?user_id=105` in a URL and views another user's private invoice. Which vulnerability is this?",
    options: ["Cross-Site Scripting (XSS)", "IDOR / Broken Access Control", "DNS Spoofing", "Buffer Overflow"],
    answer: 1,
    explanation: "Insecure Direct Object Reference (IDOR) is a Broken Access Control flaw where the server fails to verify that the logged-in user owns the requested object."
  },
  {
    id: "w5-q4",
    weekId: "week-5",
    difficulty: "Beginner",
    question: "What does the Principle of Least Privilege state?",
    options: [
      "Every user should be an administrator for convenience",
      "Users and services should only have the minimum permissions needed to perform their job",
      "Passwords should be at least 6 characters",
      "Firewalls should allow all outbound traffic"
    ],
    answer: 1,
    explanation: "Least Privilege limits the blast radius if an account or service is compromised."
  },
  {
    id: "w5-q5",
    weekId: "week-5",
    difficulty: "Advanced",
    question: "During a TLS handshake, why does the server send an X.509 certificate?",
    options: [
      "To share its private key with the browser",
      "To prove its identity (signed by a trusted CA) and provide its public key",
      "To compress HTTP headers",
      "To bypass DNS resolution"
    ],
    answer: 1,
    explanation: "The certificate binds the domain name to the server's public key and is verified against trusted Certificate Authorities."
  },
  {
    id: "w6-q1",
    weekId: "week-6",
    difficulty: "Beginner",
    question: "Which Nmap flag enables service/version detection on open ports?",
    options: ["-sV", "-sn", "-Pn", "-oN"],
    answer: 0,
    explanation: "`-sV` probes open ports to determine service and version info; `-sn` is ping scan, `-Pn` skips host discovery."
  },
  {
    id: "w6-q2",
    weekId: "week-6",
    difficulty: "Intermediate",
    question: "In Wireshark, which display filter shows only HTTP traffic to or from IP 192.168.1.50?",
    options: [
      "ip == 192.168.1.50 and http",
      "ip.addr == 192.168.1.50 && http",
      "src.ip = 192.168.1.50 | http",
      "host 192.168.1.50 port http"
    ],
    answer: 1,
    explanation: "Wireshark display filters use `ip.addr == ... && http` (note `host ...` is capture-filter BPF syntax)."
  },
  {
    id: "w6-q3",
    weekId: "week-6",
    difficulty: "Intermediate",
    question: "Which Burp Suite tab lets you manually modify and resend a captured HTTP request multiple times?",
    options: ["Decoder", "Repeater", "Comparer", "Logger"],
    answer: 1,
    explanation: "Burp Repeater is used to tweak headers, parameters, or payloads and inspect each server response."
  },
  {
    id: "w6-q4",
    weekId: "week-6",
    difficulty: "Advanced",
    question: "Why does an Nmap SYN scan (`-sS`) often run faster and quieter than a TCP connect scan (`-sT`)?",
    options: [
      "It encrypts all packets with TLS",
      "It sends SYN, waits for SYN-ACK, and sends RST without completing the full 3-way handshake",
      "It only scans UDP ports",
      "It runs inside the target's kernel"
    ],
    answer: 1,
    explanation: "Because `-sS` (half-open scan) resets the connection before completing the handshake, it avoids full socket setup overhead."
  },
  {
    id: "w6-q5",
    weekId: "week-6",
    difficulty: "Intermediate",
    question: "What is the key difference between a vulnerability scanner (like Nessus) and a penetration test?",
    options: [
      "Vulnerability scanners automatically exploit every flaw they find",
      "Scanners identify potential known weaknesses; pen testers validate, chain, and assess real-world exploitability",
      "Penetration tests never use tools",
      "There is no difference"
    ],
    answer: 1,
    explanation: "Automated scanners flag potential CVEs/misconfigurations (including false positives), while human testers verify business impact and attack paths."
  },
  {
    id: "w7-q1",
    weekId: "week-7",
    difficulty: "Intermediate",
    question: "In the PICERL Incident Response lifecycle, what is the correct order of phases?",
    options: [
      "Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned",
      "Prevention, Investigation, Cleanup, Reporting, Logging",
      "Preparation, Containment, Identification, Recovery, Eradication, Logging",
      "Identification, Preparation, Eradication, Containment, Recovery, Lessons Learned"
    ],
    answer: 0,
    explanation: "PICERL stands for Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned."
  },
  {
    id: "w7-q2",
    weekId: "week-7",
    difficulty: "Advanced",
    question: "In Windows Security Event Logs, what does Event ID 4625 indicate?",
    options: [
      "A new service was installed",
      "An account failed to log on",
      "The audit log was cleared",
      "A scheduled task was created"
    ],
    answer: 1,
    explanation: "4625 is a failed logon (4624 is successful logon; 1102 is audit log cleared; 4698 is scheduled task created)."
  },
  {
    id: "w7-q3",
    weekId: "week-7",
    difficulty: "Advanced",
    question: "When triaging a suspicious email, you notice `From: ceo@company.com` but `Return-Path: attacker@evil-domain.xyz` and SPF fails. What is this?",
    options: [
      "A valid forwarded newsletter",
      "Email spoofing / phishing attempt",
      "A DNSSEC key rollover",
      "Normal TLS renegotiation"
    ],
    answer: 1,
    explanation: "A mismatched Return-Path combined with an SPF failure is a classic indicator of sender spoofing."
  },
  {
    id: "w7-q4",
    weekId: "week-7",
    difficulty: "Intermediate",
    question: "What is MITRE ATT&CK primarily used for in a SOC?",
    options: [
      "Encrypting SIEM backups",
      "Mapping adversary Tactics, Techniques, and Procedures (TTPs) to improve detection and response",
      "Generating random passwords",
      "Configuring BGP routing"
    ],
    answer: 1,
    explanation: "MITRE ATT&CK provides a shared taxonomy of real-world attacker behaviors so SOC teams can spot detection gaps."
  },
  {
    id: "w7-q5",
    weekId: "week-7",
    difficulty: "Advanced",
    question: "You see 400 failed SSH logins from one external IP followed by 1 successful login. What should your first containment thought be?",
    options: [
      "Ignore it because only 1 succeeded",
      "Verify the session, isolate/block the source IP, and disable/reset the compromised account",
      "Delete `/var/log/auth.log`",
      "Reboot the SIEM server"
    ],
    answer: 1,
    explanation: "That pattern is classic brute-force compromise: confirm whether the login was legitimate, contain the host/account, and preserve logs."
  },
  {
    id: "w8-q1",
    weekId: "week-8",
    difficulty: "Intermediate",
    question: "What makes a cybersecurity GitHub project stand out most to hiring managers?",
    options: [
      "Uploading 500 unedited tutorial files",
      "A clear README explaining the problem, architecture, screenshots/logs, and how to run it",
      "Hiding the source code in a private zip",
      "Using as many buzzwords as possible without code"
    ],
    answer: 1,
    explanation: "Hiring managers spend 1–2 minutes scanning a repo; clear documentation, architecture diagrams, and reproducible results show real engineering maturity."
  },
  {
    id: "w8-q2",
    weekId: "week-8",
    difficulty: "Advanced",
    question: "In a home SOC lab, why should you isolate your vulnerable/malware-analysis VMs on a Host-Only or Internal virtual network?",
    options: [
      "To speed up Windows Updates",
      "To prevent simulated attacks or malware from spreading to your home LAN or the internet",
      "Because VirtualBox doesn't support NAT",
      "To disable CPU virtualization"
    ],
    answer: 1,
    explanation: "Network segmentation in your lab protects your personal devices and prevents accidental outbound traffic."
  },
  {
    id: "w8-q3",
    weekId: "week-8",
    difficulty: "Intermediate",
    question: "When writing a CTF or Blue Team lab writeup, what should you include besides the final flag?",
    options: [
      "Only the flag string",
      "Your methodology, dead-ends, commands/queries used, and how to remediate/detect the issue",
      "Screenshots of your desktop wallpaper",
      "A copy of the entire VM disk image"
    ],
    answer: 1,
    explanation: "Employers care about how you think, troubleshoot, and communicate remediation—not just the final answer."
  },
  {
    id: "w8-q4",
    weekId: "week-8",
    difficulty: "Advanced",
    question: "Which project best demonstrates SOC Analyst readiness?",
    options: [
      "A static HTML resume page",
      "Ingesting Sysmon + Zeek logs into Splunk/ELK, triggering a simulated attack, and writing a detection rule + incident report",
      "Installing Kali Linux",
      "Changing your terminal color scheme"
    ],
    answer: 1,
    explanation: "End-to-end telemetry ingestion, attack simulation, detection engineering, and reporting directly mirror Tier 1/2 SOC workflows."
  },
  {
    id: "w8-q5",
    weekId: "week-8",
    difficulty: "Intermediate",
    question: "Why is it important to redact real IPs, hostnames, or credentials from public portfolio screenshots?",
    options: [
      "To make images smaller",
      "To practice good OPSEC and avoid exposing sensitive environment details",
      "GitHub blocks PNG files with text",
      "It is required by the OSI model"
    ],
    answer: 1,
    explanation: "Good operational security (OPSEC) in your public writeups signals professionalism."
  },
  {
    id: "final-q1",
    weekId: "final-days",
    difficulty: "Beginner",
    question: "When tailoring a resume for a Junior SOC Analyst role, what should be emphasized most?",
    options: [
      "Every unrelated retail job in detail",
      "Hands-on labs, SIEM/log analysis projects, core networking/OS skills, and measurable outcomes",
      "A list of 50 tools you only opened once",
      "Your high school GPA"
    ],
    answer: 1,
    explanation: "Recruiters look for relevant hands-on proof—labs, detection projects, and clear fundamentals."
  },
  {
    id: "final-q2",
    weekId: "final-days",
    difficulty: "Intermediate",
    question: "In a technical interview, you're asked: 'A user reports a slow PC and weird popups. Walk me through your steps.' What is the strongest approach?",
    options: [
      "Immediately reimage the machine without collecting evidence",
      "Ask clarifying questions, check network connections/processes/autoruns, collect volatile data/logs, contain if malicious, and document",
      "Tell the user to buy a new laptop",
      "Disable the firewall to see if it speeds up"
    ],
    answer: 1,
    explanation: "Structured triage—scoping, evidence preservation, containment, and communication—is what interviewers evaluate."
  },
  {
    id: "final-q3",
    weekId: "final-days",
    difficulty: "Intermediate",
    question: "If you don't know the answer to a deep technical question in an interview, what is the best response?",
    options: [
      "Make up a plausible-sounding answer",
      "Be honest about what you don't know, explain your closest related knowledge, and describe how you'd look it up/verify it",
      "End the interview",
      "Blame the question"
    ],
    answer: 1,
    explanation: "In security, guessing or bluffing is risky; honesty + structured troubleshooting is respected."
  },
  {
    id: "final-q4",
    weekId: "final-days",
    difficulty: "Beginner",
    question: "Which certification is widely recognized as a strong vendor-neutral baseline for entry-level cybersecurity roles?",
    options: ["CompTIA Security+", "CISSP", "CCIE", "AWS Solutions Architect Professional"],
    answer: 0,
    explanation: "CompTIA Security+ is a standard entry-level baseline; CISSP requires 5 years of paid experience."
  },
  {
    id: "final-q5",
    weekId: "final-days",
    difficulty: "Advanced",
    question: "How can you turn a 'no prior SOC job experience' gap into a strength during interviews?",
    options: [
      "Walk through your home lab architecture, real alerts you investigated, and Python/SIEM projects as concrete experience",
      "Avoid talking about technical work",
      "Claim you worked at a Fortune 500 SOC without proof",
      "Only apply to Senior Architect roles"
    ],
    answer: 0,
    explanation: "Being able to speak fluently about labs you built, logs you parsed, and incidents you simulated bridges the experience gap."
  }
];
