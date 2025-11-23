import React from 'react';
import './Resume.css';

const Resume: React.FC = () => {
    return (
        <div className="resume-wrapper">
            <div className="resume-container">
                <header>
                    <h1>Sourabh Nirvani</h1>
                    <div className="sub">B.Tech CSE (Blockchain) · AI & Web Engineer · Presidency University (Expected 2026)</div>
                    <div className="contacts">
                        📍 Bengaluru · ✉️ <a href="mailto:sourabnirwane944@gmail.com">sourabnirwane944@gmail.com</a> ·
                        🔗 <a href="https://github.com/sourabhnirvani" target="_blank" rel="noopener noreferrer">GitHub</a> ·
                        🔗 <a href="https://www.linkedin.com/in/sourabh-nirwane-25219025b" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·
                        🌐 <a href="https://sourabhnirwani.netlify.app" target="_blank" rel="noopener noreferrer">Portfolio</a>
                    </div>
                </header>

                <hr className="section" />

                <section>
                    <h2>Professional Summary</h2>
                    <div className="content">
                        <p>Computer Science Engineering student at Presidency University specializing in Blockchain, Artificial Intelligence, and Software Testing. Experienced in building AI systems, automation tools, and scalable applications. Proficient in Python, Docker, Git, and modern ML frameworks with growing expertise in test automation, debugging, and leveraging generative AI tools to improve productivity.</p>
                    </div>
                </section>

                <hr className="section" />

                <section>
                    <h2>Career Objective</h2>
                    <div className="content">
                        <p>Seeking a Software Development Engineer in Test (SDET) internship/full-time role to apply skills in programming, software testing, automation frameworks, and AI-driven productivity tools, while contributing to high-quality product development and innovation.</p>
                    </div>
                </section>

                <hr className="section" />

                <section>
                    <h2>Education</h2>
                    <div className="content small">
                        <p><strong>B.Tech — Computer Science (Blockchain)</strong>, Presidency University, Bengaluru — <em>Expected 2026</em></p>
                        <p><strong>Class XII</strong>, Sharanabasaveshwar PU College, Kalaburagi — 2022</p>
                        <p><strong>Class X</strong>, Sharanabasaveshwar Residential High School, Kalaburagi — 2020</p>
                    </div>
                </section>

                <hr className="section" />

                <section>
                    <h2>Technical Skills</h2>
                    <div className="skills">
                        <span className="skill">Python (OOP, scripting)</span>
                        <span className="skill">Data Structures & Algorithms</span>
                        <span className="skill">Software Testing (Manual + Automation basics)</span>
                        <span className="skill">API Testing (Postman)</span>
                        <span className="skill">Docker & Containerization</span>
                        <span className="skill">Linux (Kali WSL)</span>
                        <span className="skill">Git & Version Control</span>
                        <span className="skill">Problem Solving & Debugging</span>
                        <span className="skill">Generative AI Tools</span>
                    </div>
                </section>

                <hr className="section" />

                <section>
                    <h2>Projects</h2>
                    <ul className="projects small">
                        <li><strong>Nova — Autonomous AI Agent</strong> — Built a local AI using MythoMax-13B and Llama.cpp with dynamic emotional states. Implemented autonomous task management, scheduling, and reminders, while integrating Docker and generative AI tools for code optimization and automation.</li>
                        <li><strong>Jarvis — Multimodal AI Assistant</strong> — Developed a conversational assistant with React, TypeScript, and Gemini API. Integrated multimodal inputs and improved accuracy by 20% during testing; collaborated on debugging and testing flows.</li>
                        <li><strong>E-Commerce Web App</strong> — Built with React and Node.js: product browsing, filters, cart, and secure checkout. Added automated test cases for key workflows and improved UX through streamlined backend APIs.</li>
                    </ul>
                </section>

                <hr className="section" />

                <section>
                    <h2>Certifications</h2>
                    <ul className="small cert">
                        <li>Oracle Cloud Infrastructure 2025 AI Foundations Associate — Oracle (2025) — 🔗 <a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=EFCA0F1F16606F6EB996FC06556A8539BBEE4C2AC6454027C20A122030D9C107" target="_blank" rel="noopener noreferrer">Verify</a></li>
                        <li>AI Engineer — OneRoadmap (2025) — 🔗 <a href="https://oneroadmap.io/skills/ai/certificate/CERT-F9C1EE0A" target="_blank" rel="noopener noreferrer">Verify</a></li>
                        <li>Data Analyst — OneRoadmap (2025) — 🔗 <a href="https://oneroadmap.io/skills/da/certificate/CERT-D49A8DF0" target="_blank" rel="noopener noreferrer">Verify</a></li>
                        <li>Software Engineer Role Certification — HackerRank (2025) — 🔗 <a href="https://www.hackerrank.com/certificates/iframe/aaecbba7ad74" target="_blank" rel="noopener noreferrer">Verify</a></li>
                        <li>Real Life 5 Machine Learning & Data Science Projects — Udemy (2024) — 🔗 <a href="https://ude.my/UC-ac612cab-b20d-4351-bc92-b2776c182ce3" target="_blank" rel="noopener noreferrer">Verify</a></li>
                        <li>The Complete 2024 Web Development Bootcamp — Udemy (2024) — 🔗 <a href="https://www.udemy.com/certificate/UC-47acb3e4-6718-4267-a146-ce9e97e34cc0/" target="_blank" rel="noopener noreferrer">Verify</a></li>
                    </ul>
                </section>

                <hr className="section" />

                <section>
                    <h2>Core Strengths</h2>
                    <div className="content small">
                        <p>Communication · Adaptability · Teamwork · Debugging · Self-Learning · AI Agent Development · Prompt Engineering</p>
                    </div>
                </section>

                <hr className="section" />

                <section>
                    <h2>Languages</h2>
                    <div className="content small">
                        <p>English (Fluent) · Hindi (Fluent) · Kannada (Native)</p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Resume;
