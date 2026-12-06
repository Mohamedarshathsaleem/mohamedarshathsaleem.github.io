# Mohamed Arshath

**Software Engineer Intern @ Deloitte Malaysia · Final-year Software Engineering, Universiti Teknologi Malaysia**

[Portfolio](https://mohamedarshathsaleemgithubio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/m-arshath) · [GitHub](https://github.com/Mohamedarshathsaleem) · [Email](mailto:mohamedarshathsaleem@gmail.com) · [Resume](Mohamed-Arshath-Resume.pdf)

---

## About

I'm a full-stack software engineer based in Kuala Lumpur, finishing a Bachelor of Computer Science (Software Engineering) with Honours at UTM (CGPA 3.89 / 4.00, graduating March 2027).

I currently lead a team of six interns at Deloitte Malaysia, building production systems across the full SDLC. My work spans full-stack development, legacy modernisation, application security and RAG-based AI tools, mainly with Java, Spring Boot, React and Node.js.

I'm open to **graduate software engineering roles from 2027**.

## Experience

**Software Engineer Intern**, Deloitte Malaysia, Technology & Transformation
*Aug 2026 – Feb 2027 · Kuala Lumpur*
- Leading 6 interns to build a MERN-stack Shift Monitoring System for 10 engineers on a 24/7 rotation
- Deployed it on AWS EC2 with Docker and GitHub Actions, with CloudWatch monitoring and automated daily MongoDB backups to S3
- Modernising a legacy JSP system for a telecommunications client into React and Spring Boot
- Remediated penetration-test findings including SQL and XPath injection
- Built a self-initiated RAG assistant (Python, Ollama, ChromaDB, Streamlit) that cut documentation lookup time by 30%

**Part-Time Full Stack Developer**, Optimal Systems Engineering Sdn. Bhd.
*Jun 2025 – Jun 2026 · Skudai, Johor*
- Owned the full SDLC of a Laravel-based ISO 50001 Energy Management System, from requirements to UAT and deployment
- Implemented RESTful APIs, middleware RBAC and PHPUnit tests in an Agile Scrum team

**Part-Time Assistant Consultant**, UTSB Management Sdn. Bhd.
*Dec 2024 – Dec 2025 · Skudai, Johor*
- Gathered and documented system requirements for the Ministry of Higher Education (KPT) Data Center feasibility study
- Conducted literature reviews on data center methodologies that informed key architectural decisions

## Featured Projects

**Energy Management System (EnMS), Final Year Project** · *Laravel, Blade, MySQL, JavaScript*
Digitised the ISO 50001 PDCA Plan phase with Significant Energy Use detection and Energy Performance Index dashboards. Delivered RBAC for 5 user roles and passed integration and UAT testing with zero production defects. Built during my part-time role at Optimal Systems and submitted as my final-year project. [Source](https://github.com/Mohamedarshathsaleem/FYP_Optimise)

**Shift Monitoring System, Deloitte Malaysia (internal)** · *React, TypeScript, Node.js, MongoDB, AWS, Docker*
MERN-stack system used by 10 engineers on a 24/7 support rotation. I lead the team of 6 interns building it.

**Documentation RAG Assistant, Deloitte Malaysia (internal)** · *Python, Ollama, ChromaDB, Streamlit*
Self-initiated assistant that answers questions across project documentation, cutting lookup time by 30%.

**UTMSport, team course project (2025)** · *Flutter, Dart, Firebase, Stripe*
Facility booking and sports event app for UTM students, organisers and admins, delivered over a 4-sprint Agile Scrum cycle. [Source](https://github.com/Mohamedarshathsaleem/utmsport)

**Student Academic Outcomes Prediction (2024)** · *Python, scikit-learn, pandas*
MLP classifier predicting Dropout / Enrolled / Graduate on the UCI dataset of 4,424 students. [Notebook](https://github.com/Mohamedarshathsaleem/Student-Dropout-Prediction)

## Skills

| | |
|---|---|
| **Languages** | Java, JavaScript, TypeScript, Python, PHP, SQL, Dart, C++ |
| **Frameworks** | Spring Boot, Laravel, React, Node.js, Express.js, Angular, Vue.js, Flutter, JSP |
| **AI & Security** | LLMs, RAG, Ollama, vector databases, application security |
| **Databases** | PostgreSQL, MySQL, MongoDB, ChromaDB |
| **Cloud & DevOps** | AWS (EC2, S3, CloudWatch), Docker, GitHub Actions, Azure DevOps, Linux, Bash |
| **Testing** | JUnit, Jest, Vitest, PHPUnit, Playwright, Postman |
| **Tools** | Git, Maven, Swagger, IntelliJ IDEA, DBeaver, Jira, Figma |
| **Practices** | RESTful APIs, JWT & RBAC, microservices, MVC, OOP, CI/CD, Agile Scrum, Waterfall |

**Certifications & training:** Claude Certified Architect, Professional (CCAR-P), Anthropic (Dec 2026) · Claude Certified Developer, Foundational (CCDV-F), Anthropic (Nov 2026) · Skills2Work Data Center Foundation Training, UTM × The Asia Foundation × Microsoft (Nov 2025) · Data Analytics for Organization, UTM Professional Skills Certificate (Jun 2025)

**Courses:** Spring Framework Master Class, Udemy (Nov 2026) · The Ultimate DevOps Bootcamp, Udemy (Nov 2026) · React, NodeJS, Express & MongoDB: The MERN Fullstack Guide, Udemy (Oct 2026) · GitHub Copilot, Claude Code, MCP, Skills: Dev Bootcamp 2026, Udemy (Aug 2026)

## Repository structure

A static site with no build step: HTML, CSS and vanilla JavaScript, deployed on Vercel.

```
├── index.html                  # the portfolio (single page)
├── 404.html                    # not-found page
├── Mohamed-Arshath-Resume.pdf  # resume (kept at the root so its public URL never changes)
├── favicon.svg
├── robots.txt, sitemap.xml     # SEO
├── vercel.json                 # security headers, caching, redirects
└── assets/
    ├── css/                    # loaded in this order; the cascade depends on it
    │   ├── base.css            # design tokens, reset, utilities
    │   ├── layout.css          # backdrop, scroll progress, navigation, mobile menu
    │   ├── components.css      # buttons, tags, cards, section headers
    │   ├── sections.css        # one block per page section
    │   └── overrides.css       # responsive, reduced motion, print
    ├── js/main.js              # interactions (deferred; the page works without it)
    ├── images/                 # profile photo (JPG) and project screenshots (WebP)
    └── media/                  # short muted demo clip and its poster frame
```

Run it locally with any static server, for example `python -m http.server 8765`, then open http://localhost:8765.

---

<sub>This repository hosts my personal portfolio site, built with HTML, CSS and JavaScript and deployed on Vercel.</sub>
