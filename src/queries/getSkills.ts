import { Skill } from '../types';

export async function getSkills(): Promise<Skill[]> {
  return [
    { name: "Python", category: "Languages", description: "OOP, scripting", icon: "FaPython" },
    { name: "Data Structures & Algorithms", category: "Core Concepts", description: "Problem Solving", icon: "FaCode" },
    { name: "Docker", category: "Tools & Platforms", description: "Containerization", icon: "FaDocker" },
    { name: "Git", category: "Tools & Platforms", description: "Version Control", icon: "FaGitAlt" },
    { name: "Software Testing", category: "Testing", description: "Manual + Automation basics", icon: "FaBug" },
    { name: "API Testing", category: "Testing", description: "Postman", icon: "SiPostman" },
    { name: "Linux", category: "Operating Systems", description: "Kali WSL", icon: "FaLinux" },
    { name: "Generative AI Tools", category: "AI/ML", description: "AI Agent Development", icon: "FaBrain" },
    { name: "Problem Solving", category: "Soft Skills", description: "Debugging", icon: "FaLightbulb" },
    { name: "Communication", category: "Soft Skills", description: "Teamwork", icon: "FaUsers" }
  ];
}
