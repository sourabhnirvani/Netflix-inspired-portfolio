import { Project } from '../types';

export async function getProjects(): Promise<Project[]> {
  return [
    {
      title: "Nova - Autonomous AI Agent",
      description: "Built a local AI using MythoMax-13B and Llama.cpp with dynamic emotional states. Implemented autonomous task management, scheduling, and reminders. Integrated Docker and generative AI tools for code optimization and automation.",
      techUsed: "MythoMax-13B, Llama.cpp, Docker",
      image: { url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80" } // AI/Robot image
    },
    {
      title: "Jarvis - Multimodal AI Assistant",
      description: "Developed a conversational assistant with React, TypeScript, and Gemini API. Integrated multimodal inputs and improved accuracy by 20% during testing. Collaborated on debugging and testing flows.",
      techUsed: "React, TypeScript, Gemini API",
      image: { url: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1506&q=80" } // AI Assistant image
    },
    {
      title: "E-Commerce Web App",
      description: "Built with React and Node.js: product browsing, filters, cart, and secure checkout. Added automated test cases for key workflows. Improved UX through streamlined backend APIs.",
      techUsed: "React, Node.js",
      image: { url: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80" } // E-commerce image
    }
  ];
}
