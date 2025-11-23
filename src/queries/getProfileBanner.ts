import { ProfileBanner } from '../types';

export async function getProfileBanner(): Promise<ProfileBanner> {
  return {
    backgroundImage: { url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" }, // Coding background
    headline: "Sourabh Nirvani",
    resumeLink: {
      url: "/resume"
    },
    linkedinLink: "https://www.linkedin.com/in/sourabh-nirwane-25219025b",
    profileSummary: "B.Tech CSE (Blockchain) - AI & Web Engineer Computer Science Engineering student at Presidency University specializing in Blockchain, Artificial Intelligence, and Software Testing. Experienced in building AI systems, automation tools, and scalable applications. Proficient in Python, Docker, Git, and modern ML frameworks with growing expertise in test automation, debugging, and leveraging generative AI tools to improve productivity."
  };
}
