import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress as ProgressBar } from "../components/ui/progress";
import { Checkbox } from "../components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  ArrowLeft, 
  Target, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  Trophy,
  Flame,
  BarChart3
} from "lucide-react";
import { CareerGuidance, DailyTask } from "../types/career";

export function Progress() {
  const navigate = useNavigate();
  const [guidance, setGuidance] = useState<CareerGuidance | null>(null);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // Load career guidance from localStorage
    const savedGuidance = localStorage.getItem("careerGuidance");
    if (!savedGuidance) {
      navigate("/");
      return;
    }

    const parsedGuidance: CareerGuidance = JSON.parse(savedGuidance);
    setGuidance(parsedGuidance);

    // Load or initialize daily tasks
    const savedTasks = localStorage.getItem("dailyTasks");
    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      setDailyTasks(tasks);
      setCompletedCount(tasks.filter((t: DailyTask) => t.completed).length);
    } else {
      setDailyTasks(parsedGuidance.dailyPlan);
    }

    // Load streak
    const savedStreak = localStorage.getItem("streak");
    if (savedStreak) {
      setStreak(parseInt(savedStreak));
    }
  }, [navigate]);

  const toggleTask = (taskId: string) => {
    const updatedTasks = dailyTasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    
    setDailyTasks(updatedTasks);
    setCompletedCount(updatedTasks.filter(t => t.completed).length);
    
    // Save to localStorage
    localStorage.setItem("dailyTasks", JSON.stringify(updatedTasks));

    // Update streak if all tasks completed
    if (updatedTasks.every(t => t.completed)) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem("streak", newStreak.toString());
    }
  };

  const resetDailyTasks = () => {
    if (guidance) {
      const resetTasks = guidance.dailyPlan.map(task => ({ ...task, completed: false }));
      setDailyTasks(resetTasks);
      setCompletedCount(0);
      localStorage.setItem("dailyTasks", JSON.stringify(resetTasks));
    }
  };

  if (!guidance) {
    return null;
  }

  const progressPercentage = (completedCount / dailyTasks.length) * 100;
  const selectedPath = guidance.selectedPath!;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <h1 className="text-3xl font-bold">Track Your Progress</h1>
          </div>
          <p className="text-gray-600">
            Path: {selectedPath.title} • Stay consistent and achieve your goals!
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Today's Progress</span>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold mb-2">{completedCount}/{dailyTasks.length}</div>
            <ProgressBar value={progressPercentage} className="bg-blue-400" />
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Current Streak</span>
              <Flame className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{streak} Days</div>
            <p className="text-xs opacity-90 mt-2">Keep going! 🔥</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Overall Progress</span>
              <BarChart3 className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{Math.round(progressPercentage)}%</div>
            <p className="text-xs opacity-90 mt-2">
              {progressPercentage === 100 ? "Amazing! 🎉" : "Keep pushing!"}
            </p>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="daily" className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="daily">
              <Calendar className="w-4 h-4 mr-2" />
              Daily Tasks
            </TabsTrigger>
            <TabsTrigger value="roadmap">
              <Target className="w-4 h-4 mr-2" />
              Roadmap
            </TabsTrigger>
            <TabsTrigger value="skills">
              <TrendingUp className="w-4 h-4 mr-2" />
              Skills
            </TabsTrigger>
          </TabsList>

          {/* Daily Tasks Tab */}
          <TabsContent value="daily">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-semibold">Today's Tasks</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Complete all tasks to maintain your streak!
                  </p>
                </div>
                <Button variant="outline" onClick={resetDailyTasks}>
                  Reset Tasks
                </Button>
              </div>

              <div className="space-y-3">
                {dailyTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      task.completed
                        ? "bg-green-50 border-green-300"
                        : "bg-white border-gray-200 hover:border-blue-300"
                    }`}
                    onClick={() => toggleTask(task.id)}
                  >
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => toggleTask(task.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <h4 className={`font-semibold ${task.completed ? "line-through text-gray-500" : ""}`}>
                          {task.task}
                        </h4>
                        <div className="flex gap-3 mt-2 text-sm text-gray-600">
                          <Badge variant="outline" className="text-xs">
                            {task.category}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {task.duration}
                          </span>
                        </div>
                      </div>
                      {task.completed && (
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {progressPercentage === 100 && (
                <div className="mt-6 p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-8 h-8" />
                    <div>
                      <h4 className="font-bold text-lg">Congratulations! 🎉</h4>
                      <p className="text-sm opacity-90">
                        You've completed all tasks for today. Your streak is now {streak} days!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Your Career Roadmap</h3>
              <div className="space-y-6">
                {guidance.roadmap.map((step, index) => (
                  <div key={index} className="relative pl-8 pb-6 border-l-2 border-blue-200 last:border-0">
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-lg">{step.phase}</h4>
                        <Badge variant="outline">{step.duration}</Badge>
                      </div>
                      <ul className="space-y-2 mt-3">
                        {step.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Skills to Master</h3>
              <div className="space-y-4">
                {["High", "Medium", "Low"].map((priority) => {
                  const prioritySkills = guidance.skills.filter(s => s.priority === priority);
                  if (prioritySkills.length === 0) return null;
                  
                  return (
                    <div key={priority}>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Badge variant={
                          priority === "High" ? "destructive" :
                          priority === "Medium" ? "secondary" : "outline"
                        }>
                          {priority} Priority
                        </Badge>
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {prioritySkills.map((skill, index) => (
                          <Card key={index} className="p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                              <h5 className="font-semibold">{skill.name}</h5>
                              <Badge variant="outline" className="text-xs">
                                {skill.category}
                              </Badge>
                            </div>
                            <div className="mt-2">
                              <p className="text-xs text-gray-600 mb-1">Resources:</p>
                              <div className="flex flex-wrap gap-1">
                                {skill.resources.map((resource, rIndex) => (
                                  <Badge key={rIndex} variant="secondary" className="text-xs">
                                    {resource}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Motivation Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
          <h3 className="text-2xl font-bold mb-4">Keep Going! 💪</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {guidance.tips.slice(0, 3).map((tip, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <p className="text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
