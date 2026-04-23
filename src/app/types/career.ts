export interface StudentProfile {
  currentClass: string;
  stream?: string;
  interests: string[];
  strengths: string[];
  subjects: string[];
  careerGoal?: string;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  avgSalary: string;
  difficulty: "Easy" | "Medium" | "Hard";
  timeframe: string;
  matchScore: number;
}

export interface RoadmapStep {
  phase: string;
  duration: string;
  tasks: string[];
}

export interface Skill {
  name: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  resources: string[];
}

export interface DailyTask {
  id: string;
  task: string;
  duration: string;
  completed: boolean;
  category: string;
}

export interface CareerGuidance {
  profile: StudentProfile;
  careerPaths: CareerPath[];
  selectedPath?: CareerPath;
  roadmap: RoadmapStep[];
  skills: Skill[];
  dailyPlan: DailyTask[];
  tips: string[];
}
