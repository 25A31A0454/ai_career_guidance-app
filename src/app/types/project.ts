export interface TrackedProject {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: "Planning" | "In Progress" | "Completed" | "On Hold";
  progress: number; // 0-100
  startDate: string;
  targetEndDate: string;
  actualEndDate?: string;
  technologies: string[];
  features: {
    name: string;
    completed: boolean;
  }[];
  githubRepo?: string;
  liveUrl?: string;
  learnings: string[];
  challenges: string[];
  createdAt: string;
  updatedAt: string;
}
