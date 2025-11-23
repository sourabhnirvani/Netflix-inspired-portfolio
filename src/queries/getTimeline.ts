import { TimelineItem } from '../types';

export async function getTimeline(): Promise<TimelineItem[]> {
  return [
    {
      timelineType: 'education',
      name: "Presidency University, Bengaluru",
      title: "B.Tech - Computer Science (Blockchain)",
      dateRange: "Expected 2026",
      summaryPoints: [],
      techStack: ""
    },
    {
      timelineType: 'education',
      name: "Sharanabasaveshwar PU College, Kalaburagi",
      title: "Class XII",
      dateRange: "2022",
      summaryPoints: [],
      techStack: ""
    },
    {
      timelineType: 'education',
      name: "Sharanabasaveshwar Residential High School, Kalaburagi",
      title: "Class X",
      dateRange: "2020",
      summaryPoints: [],
      techStack: ""
    }
  ];
}
