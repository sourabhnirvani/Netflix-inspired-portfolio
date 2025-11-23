import { Certification } from '../types';

export async function getCertifications(): Promise<Certification[]> {
  return [
    {
      title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
      issuer: "Oracle",
      issuedDate: "2025",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=EFCA0F1F16606F6EB996FC06556A8539BBEE4C2AC6454027C20A122030D9C107",
      iconName: "oracle"
    },
    {
      title: "Data Analyst",
      issuer: "OneRoadmap",
      issuedDate: "2025",
      link: "https://oneroadmap.io/skills/da/certificate/CERT-D49A8DF0",
      iconName: "university"
    },
    {
      title: "AI Engineer",
      issuer: "OneRoadmap",
      issuedDate: "2025",
      link: "https://oneroadmap.io/skills/ai/certificate/CERT-F9C1EE0A",
      iconName: "university"
    },
    {
      title: "Software Engineer Role Certification",
      issuer: "HackerRank",
      issuedDate: "2025",
      link: "https://www.hackerrank.com/certificates/iframe/aaecbba7ad74",
      iconName: "hackerrank"
    },
    {
      title: "Real Life 5 Machine Learning & Data Science Projects",
      issuer: "Udemy",
      issuedDate: "2024",
      link: "https://ude.my/UC-ac612cab-b20d-4351-bc92-b2776c182ce3",
      iconName: "udemy"
    },
    {
      title: "The Complete 2024 Web Development Bootcamp",
      issuer: "Udemy",
      issuedDate: "2024",
      link: "https://www.udemy.com/certificate/UC-47acb3e4-6718-4267-a146-ce9e97e34cc0/",
      iconName: "udemy"
    }
  ];
}
