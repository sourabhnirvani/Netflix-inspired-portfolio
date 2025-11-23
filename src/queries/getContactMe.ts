import { ContactMe } from '../types';

export async function getContactMe(): Promise<ContactMe> {
  return {
    profilePicture: { url: "https://avatars.githubusercontent.com/u/12345678?v=4" }, // Placeholder or GitHub avatar if available
    name: "Sourabh Nirvani",
    title: "B.Tech CSE (Blockchain) - AI & Web Engineer",
    summary: "Seeking a Software Development Engineer in Test (SDET) internship/full-time role to apply skills in programming, software testing, automation frameworks, and AI-driven productivity tools, while contributing to high-quality product development and innovation.",
    companyUniversity: "Presidency University, Bengaluru",
    linkedinLink: "https://www.linkedin.com/in/sourabh-nirwane-25219025b",
    email: "sourabnirwane944@gmail.com",
    phoneNumber: "", // Not provided in resume
  };
}
