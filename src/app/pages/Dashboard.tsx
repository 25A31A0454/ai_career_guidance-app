import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import {
  GraduationCap,
  Target,
  BookOpen,
  Code,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
  LogOut,
  Home,
  Play,
  Lock,
  UserCircle2,
  FileText,
  Lightbulb,
  Briefcase,
  MessageSquare
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Task, UserProgress } from "../types/user";
import { CareerGuidance } from "../types/career";
import { generateDetailedTasks } from "../utils/taskEngine";

export function Dashboard() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [careerGuidance, setCareerGuidance] = useState<CareerGuidance | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Load career guidance
    const savedGuidance = localStorage.getItem("careerGuidance");
    if (!savedGuidance) {
      navigate("/assessment");
      return;
    }

    const guidance: CareerGuidance = JSON.parse(savedGuidance);
    setCareerGuidance(guidance);

    // Load or initialize user progress
    const progressKey = `userProgress_${user?.id}`;
    const savedProgress = localStorage.getItem(progressKey);

    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    } else {
      const newProgress: UserProgress = {
        userId: user?.id || "",
        completedTasks: [],
        currentStreak: 0,
        totalPoints: 0,
        skillsLearned: [],
        projectsCompleted: [],
        lastActiveDate: new Date().toISOString()
      };
      setUserProgress(newProgress);
      localStorage.setItem(progressKey, JSON.stringify(newProgress));
    }

    // Generate detailed tasks
    if (guidance.selectedPath) {
      const detailedTasks = generateDetailedTasks(guidance.selectedPath, guidance.profile);
      setTasks(detailedTasks);
    }
  }, [isAuthenticated, navigate, user]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleTaskComplete = (taskId: string) => {
    if (!userProgress || !user) return;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedProgress: UserProgress = {
      ...userProgress,
      completedTasks: [...userProgress.completedTasks, taskId],
      totalPoints: userProgress.totalPoints + task.points,
      lastActiveDate: new Date().toISOString()
    };

    setUserProgress(updatedProgress);
    localStorage.setItem(`userProgress_${user.id}`, JSON.stringify(updatedProgress));

    // Update task status
    setTasks(tasks.map(t =>
      t.id === taskId ? { ...t, completed: true } : t
    ));
  };

  const handleStartTask = (task: Task) => {
    setSelectedTask(task);
  };

  if (!careerGuidance || !userProgress || !user) {
    return null;
  }

  const completedTasksCount = userProgress.completedTasks.length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasksCount / totalTasks) * 100 : 0;

  const pendingTasks = tasks.filter(t => !userProgress.completedTasks.includes(t.id));
  const completedTasks = tasks.filter(t => userProgress.completedTasks.includes(t.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold">Welcome, {user.name}!</h1>
                <p className="text-sm text-gray-600">
                  {careerGuidance.selectedPath?.title || "Your Learning Dashboard"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => navigate("/")}>
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
              <Button variant="ghost" onClick={() => navigate("/profile")}>
                <UserCircle2 className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Progress</p>
                <p className="text-2xl font-bold">{Math.round(progressPercentage)}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold">{completedTasksCount}/{totalTasks}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Points</p>
                <p className="text-2xl font-bold">{userProgress.totalPoints}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Streak</p>
                <p className="text-2xl font-bold">{userProgress.currentStreak} days</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Overall Progress */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Overall Learning Progress</h2>
          <Progress value={progressPercentage} className="h-3" />
          <p className="text-sm text-gray-600 mt-2">
            {completedTasksCount} of {totalTasks} tasks completed
          </p>
        </Card>

        {/* Quick Access Features */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Access Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow hover:border-blue-500 border-2"
              onClick={() => navigate("/exam-prep")}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-blue-100 rounded-lg mb-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-1">Exam Prep</h3>
                <p className="text-xs text-gray-600">JEE, NEET, GATE, GRE</p>
              </div>
            </Card>

            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow hover:border-purple-500 border-2"
              onClick={() => navigate("/resources")}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-purple-100 rounded-lg mb-3">
                  <Lightbulb className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-1">Projects & Resources</h3>
                <p className="text-xs text-gray-600">Ideas, Colleges, Platforms</p>
              </div>
            </Card>

            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow hover:border-green-500 border-2"
              onClick={() => navigate("/careers")}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-green-100 rounded-lg mb-3">
                  <Briefcase className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-1">Careers & Internships</h3>
                <p className="text-xs text-gray-600">Job Trends, Opportunities</p>
              </div>
            </Card>

            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow hover:border-orange-500 border-2"
              onClick={() => navigate("/interview-prep")}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-orange-100 rounded-lg mb-3">
                  <MessageSquare className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-semibold mb-1">Interview Prep</h3>
                <p className="text-xs text-gray-600">Resume, DSA, Behavioral</p>
              </div>
            </Card>
          </div>
        </Card>

        {/* Tasks Section */}
        <Tabs defaultValue="pending" className="mb-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="pending">
              <Clock className="w-4 h-4 mr-2" />
              Pending Tasks ({pendingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Completed ({completedTasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingTasks.map((task, index) => {
                const isLocked = index > 0 && !userProgress.completedTasks.includes(pendingTasks[index - 1].id);

                return (
                  <Card
                    key={task.id}
                    className={`p-6 ${isLocked ? "opacity-60" : "hover:shadow-lg transition-shadow cursor-pointer"}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <Badge variant={
                        task.difficulty === "Beginner" ? "default" :
                        task.difficulty === "Intermediate" ? "secondary" : "destructive"
                      }>
                        {task.difficulty}
                      </Badge>
                      <Badge variant="outline">{task.points} pts</Badge>
                    </div>

                    <h3 className="font-semibold mb-2 flex items-start gap-2">
                      {isLocked && <Lock className="w-4 h-4 mt-1 flex-shrink-0" />}
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{task.description}</p>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.estimatedTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {task.resources.length} resources
                      </span>
                    </div>

                    <Button
                      className="w-full"
                      onClick={() => handleStartTask(task)}
                      disabled={isLocked}
                    >
                      {isLocked ? (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          Locked
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Start Task
                        </>
                      )}
                    </Button>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {completedTasks.map((task) => (
                <Card key={task.id} className="p-6 bg-green-50 border-green-200">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="default" className="bg-green-600">
                      Completed
                    </Badge>
                    <Badge variant="outline">+{task.points} pts</Badge>
                  </div>

                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-600">{task.description}</p>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Task Detail Modal */}
        {selectedTask && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedTask.title}</h2>
                  <div className="flex gap-2">
                    <Badge variant={
                      selectedTask.difficulty === "Beginner" ? "default" :
                      selectedTask.difficulty === "Intermediate" ? "secondary" : "destructive"
                    }>
                      {selectedTask.difficulty}
                    </Badge>
                    <Badge variant="outline">{selectedTask.estimatedTime}</Badge>
                    <Badge variant="outline">{selectedTask.points} points</Badge>
                  </div>
                </div>
                <Button variant="ghost" onClick={() => setSelectedTask(null)}>
                  Close
                </Button>
              </div>

              <p className="text-gray-600 mb-6">{selectedTask.description}</p>

              {/* Resources */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Learning Resources
                </h3>
                <div className="space-y-3">
                  {selectedTask.resources.map((resource, index) => (
                    <Card key={index} className="p-4 hover:bg-blue-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{resource.title}</p>
                          <p className="text-sm text-gray-600">
                            {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                            {resource.duration && ` • ${resource.duration}`}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={resource.url} target="_blank" rel="noopener noreferrer">
                            Open
                          </a>
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Practice Exercise */}
              {selectedTask.practiceExercise && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5 text-purple-600" />
                    Practice Exercise
                  </h3>
                  <Card className="p-4 bg-gray-50">
                    <p className="mb-4">{selectedTask.practiceExercise.prompt}</p>
                    {selectedTask.practiceExercise.starterCode && (
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                        <code>{selectedTask.practiceExercise.starterCode}</code>
                      </pre>
                    )}
                  </Card>
                </div>
              )}

              {/* Complete Task Button */}
              <div className="flex gap-3">
                <Button
                  className="flex-1"
                  onClick={() => {
                    handleTaskComplete(selectedTask.id);
                    setSelectedTask(null);
                  }}
                  disabled={userProgress.completedTasks.includes(selectedTask.id)}
                >
                  {userProgress.completedTasks.includes(selectedTask.id) ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Completed
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Mark as Complete
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={() => setSelectedTask(null)}>
                  Close
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
