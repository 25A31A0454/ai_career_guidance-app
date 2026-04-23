import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ArrowLeft, Target, TrendingUp, BookOpen, Calendar, CheckCircle2, Lightbulb, Sparkles } from "lucide-react";
import { StudentProfile, CareerPath, RoadmapStep, Skill, DailyTask } from "../types/career";
import { 
  generateCareerPaths, 
  generateRoadmap, 
  generateSkills, 
  generateDailyPlan,
  generateTips 
} from "../utils/careerEngine";

export function Results() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
  const [selectedPath, setSelectedPath] = useState<CareerPath | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [dailyPlan, setDailyPlan] = useState<DailyTask[]>([]);
  const [tips, setTips] = useState<string[]>([]);

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = localStorage.getItem("studentProfile");
    if (!savedProfile) {
      navigate("/");
      return;
    }

    const parsedProfile: StudentProfile = JSON.parse(savedProfile);
    setProfile(parsedProfile);

    // Generate career paths
    const paths = generateCareerPaths(parsedProfile);
    setCareerPaths(paths);

    // Auto-select the top matching path
    if (paths.length > 0) {
      const topPath = paths[0];
      setSelectedPath(topPath);
      setRoadmap(generateRoadmap(parsedProfile, topPath));
      setSkills(generateSkills(topPath));
      setDailyPlan(generateDailyPlan(topPath, parsedProfile));
      setTips(generateTips(topPath, parsedProfile));
    }
  }, [navigate]);

  const handleSelectPath = (path: CareerPath) => {
    setSelectedPath(path);
    if (profile) {
      setRoadmap(generateRoadmap(profile, path));
      setSkills(generateSkills(path));
      setDailyPlan(generateDailyPlan(path, profile));
      setTips(generateTips(path, profile));
    }
  };

  const handleSaveAndTrack = () => {
    if (selectedPath && profile) {
      const guidance = {
        profile,
        careerPaths,
        selectedPath,
        roadmap,
        skills,
        dailyPlan,
        tips
      };
      localStorage.setItem("careerGuidance", JSON.stringify(guidance));

      // Check if user is authenticated
      const currentUser = localStorage.getItem("currentUser");
      if (currentUser) {
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    }
  };

  if (!profile || !selectedPath) {
    return null;
  }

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
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold">Your Personalized Career Roadmap</h1>
          </div>
          <p className="text-gray-600">
            Based on your profile: {profile.currentClass} 
            {profile.stream && ` • ${profile.stream}`}
          </p>
        </div>

        {/* Career Path Selection */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Recommended Career Paths
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {careerPaths.map((path) => (
              <Card
                key={path.id}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedPath.id === path.id
                    ? "border-2 border-blue-500 bg-blue-50"
                    : "border hover:border-gray-400"
                }`}
                onClick={() => handleSelectPath(path)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{path.title}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {path.matchScore}% Match
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{path.description}</p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3 h-3" />
                    <span>{path.avgSalary}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    <span>{path.timeframe}</span>
                  </div>
                  <Badge variant={
                    path.difficulty === "Easy" ? "default" :
                    path.difficulty === "Medium" ? "secondary" : "destructive"
                  } className="text-xs">
                    {path.difficulty}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Detailed Guidance */}
        <Tabs defaultValue="roadmap" className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="roadmap">
              <BookOpen className="w-4 h-4 mr-2" />
              Roadmap
            </TabsTrigger>
            <TabsTrigger value="skills">
              <Target className="w-4 h-4 mr-2" />
              Skills
            </TabsTrigger>
            <TabsTrigger value="daily">
              <Calendar className="w-4 h-4 mr-2" />
              Daily Plan
            </TabsTrigger>
            <TabsTrigger value="tips">
              <Lightbulb className="w-4 h-4 mr-2" />
              Tips
            </TabsTrigger>
          </TabsList>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Step-by-Step Roadmap</h3>
              <div className="space-y-6">
                {roadmap.map((step, index) => (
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
              <h3 className="text-xl font-semibold mb-4">Skills Required</h3>
              <div className="space-y-4">
                {["High", "Medium", "Low"].map((priority) => {
                  const prioritySkills = skills.filter(s => s.priority === priority);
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

          {/* Daily Plan Tab */}
          <TabsContent value="daily">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Your Daily Action Plan</h3>
              <p className="text-gray-600 mb-6">
                Follow this daily routine to stay on track. Consistency is the key to success!
              </p>
              <div className="space-y-3">
                {dailyPlan.map((task) => (
                  <div key={task.id} className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <div className="w-6 h-6 rounded-full border-2 border-blue-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{task.task}</h4>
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
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                  💡 <strong>Pro Tip:</strong> Start with the high-priority tasks when you're most focused. 
                  Track your progress daily and adjust as needed!
                </p>
              </div>
            </Card>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Tips to Succeed</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {tips.map((tip, index) => (
                  <div key={index} className="flex gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Button */}
        <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to Start Your Journey?</h3>
              <p className="text-blue-50">
                Save this roadmap and track your daily progress to achieve your career goals!
              </p>
            </div>
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={handleSaveAndTrack}
            >
              Save & Track Progress
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
