// Englische Texte. Deutsch steht direkt in index.html (Standard).
// Schlüssel = data-i18n-Attribut im HTML. HTML-Tags (<strong>, <br>) sind erlaubt.
const translations = {
  en: {
    // Meta (per JS gesetzt, kein data-i18n)
    'meta.title': 'CV - Saidfiasal Khawarin',
    'meta.imgAlt': 'Profile picture Saidfiasal',

    // Header
    'header.subtitle': 'Student of Mobile Software Development (FH JOANNEUM) | Dual from October 2027',
    'header.summary':
      '<strong>I am looking for a partner company for my dual degree:</strong> Wednesday to Friday from October 2027, ' +
      'gladly earlier as a part-time job or internship. I develop in Java and Python and privately run more than ' +
      '20 Docker containers. I also bring a Matura, the Austrian apprenticeship exam in IT systems engineering ' +
      '(taken in a school pilot programme) and IT support experience.',

    // Sections
    'section.experience': 'Professional Experience',
    'section.education': 'Education',
    'section.projects': 'Projects &amp; Portfolio',
    'section.skills': 'Certificates &amp; Skills',
    'section.languages': 'Languages &amp; Mobility',
    'section.interests': 'Interests',

    // Experience
    'job.mcw.title': 'IT Support (Office &amp; Field Service)',
    'job.mcw.meta': 'MCW Vienna | 04/2025',
    'job.mcw.li1': 'First-level phone support, ticketing and remote maintenance',
    'job.mcw.li2': 'On-site service: PC setup, replacement and troubleshooting',

    'job.bundesheer.title': 'Compulsory Military Service (Role: Clerk)',
    'job.bundesheer.meta': 'Austrian Armed Forces | 09/2024 – 03/2025',
    'job.bundesheer.li1': 'Administration and data management for the platoon command',

    'job.amazon.title': 'Logistics Associate',
    'job.amazon.li1': 'On-time delivery of shipments',

    // Education
    'edu.fhj.title': 'Mobile Software Development (BSc, Dual Degree)',
    'edu.fhj.meta': 'FH JOANNEUM | since 09/2026, dual from 10/2027',
    'edu.fhj.li1': 'Curriculum: native apps (Android &amp; iOS), mobile UX, software design, CI/CD, REST APIs &amp; backend',

    'edu.technikum.title': 'Business Informatics (2 semesters / 60 ECTS completed)',
    'edu.technikum.li1': 'Java (object-oriented), UML, database design &amp; SQL',
    'edu.technikum.li2': 'Computer networks, IT project management, business &amp; accounting',

    'edu.lap.title': 'Apprenticeship Exam, IT Systems Engineering (school pilot)',
    'edu.lap.meta': 'Austrian Economic Chamber (WKO) Styria | Completed: 02/2024',

    'edu.matura.title': 'Matura (School Leaving Certificate, IT / Networking)',
    'edu.matura.vwa': 'Thesis: "Cryptocurrencies - Money in the Digital World"',

    // Projects
    'proj.economy':
      '<strong>Economy Simulation Game (Java, learning project)</strong><br>' +
      'Tick-based economy and logistics simulation: production chains, supply routing via Dijkstra\'s ' +
      'algorithm, automated exports and company solvency checks. Built with Java 21 and Maven, using ' +
      'object-oriented design (incl. the Strategy pattern) and unit tests.',
    'proj.homelab':
      '<strong>Self-Hosted Homelab (Raspberry Pi &amp; PC)</strong><br>' +
      'A Raspberry Pi 3B+ handles 24/7 monitoring (Uptime Kuma, touchscreen dashboard with Wake-on-LAN), while ' +
      'a PC (Windows 11 with WSL2) runs more than 20 Docker containers, including Paperless-ngx, Immich, Ollama ' +
      'and n8n. Remote access only via VPN (Tailscale).',
    'proj.password':
      '<strong>Password Manager (C# / .NET 10, learning project)</strong><br>' +
      'Console app with a master password and AES-256 encrypted storage.',
    'proj.more':
      '<strong>More:</strong> <a href="https://github.com/Failexius/discord-bot-valorant" target="_blank" rel="noopener">Discord bot</a> ' +
      '(Python, async, REST API), this web CV (HTML, CSS, JavaScript)',

    // Skills
    'skills.certs': 'Certificates:',
    'skills.dev': 'Development &amp; Databases:',
    'skills.dev.sql': 'SQL (MySQL, MariaDB) &amp; relational design',
    'skills.devops': 'DevOps &amp; Systems:',
    'skills.devops.linux': 'Linux / WSL, System Administration &amp; Networking',
    'skills.devops.hardware': 'PC Building &amp; Hardware Repair',
    'skills.methods': 'Methods &amp; Tools:',
    'skills.methods.agile': 'Scrum &amp; Requirements Engineering',
    'skills.methods.ai': 'AI-Assisted Development (Antigravity, Claude)',

    // Languages & Mobility
    'lang.de': '<strong>German:</strong> Native speaker',
    'lang.en': '<strong>English:</strong> Fluent (technical English)',
    'lang.ka': '<strong>Georgian:</strong> Conversational (B1 spoken / family language)',
    'lang.fr': '<strong>French:</strong> Basic knowledge (A2 / everyday use)',
    'lang.license': '<strong>Driving licences:</strong> Class B (since 2021) &amp; A2 (since 2025) – own car available',

    // Interests
    'interest.gaming': '<strong>Simulation &amp; Gaming:</strong> Cities: Skylines II (city building &amp; traffic planning), story games',
    'interest.food': '<strong>Cooking:</strong> Georgian cuisine (Khinkali, Khachapuri)',
    'interest.sport': '<strong>Leisure &amp; Sports:</strong> Motorcycling (Class A2), strength training',

    // Footer
    'footer.legal': 'Legal Notice &amp; Privacy',
  },
};
