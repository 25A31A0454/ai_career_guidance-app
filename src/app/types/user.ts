export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface UserProgress {
  userId: string;
  completedTasks: string[];
  currentStreak: number;
  totalPoints: number;
  skillsLearned: string[];
  projectsCompleted: string[];
  lastActiveDate: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  resources: Resource[];
  quiz?: Quiz;
  practiceExercise?: PracticeExercise;
  completed: boolean;
  points: number;
}

export interface Resource {
  type: "video" | "article" | "documentation" | "course";
  title: string;
  url: string;
  duration?: string;
}

export interface Quiz {
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface PracticeExercise {
  type: "code" | "design" | "analysis";
  prompt: string;
  starterCode?: string;
  solution?: string;
  hints: string[];
}
