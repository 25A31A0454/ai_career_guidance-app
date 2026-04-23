import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  ArrowLeft,
  Lightbulb,
  GraduationCap,
  Globe,
  Code,
  Clock,
  Star,
  ExternalLink,
  MapPin,
  TrendingUp,
  Briefcase
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { CareerGuidance } from "../types/career";
import { generateProjectIdeas, ProjectIdea } from "../utils/projectIdeas";
import { getCollegesByCareerPath, getOnlineLearningPlatforms, College } from "../utils/collegeData";

export function Resources() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [careerGuidance, setCareerGuidance] = useState<CareerGuidance | null>(null);
  const [projects, setProjects] = useState<ProjectIdea[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Load career guidance
    const savedGuidance = localStorage.getItem("careerGuidance");
    if (savedGuidance) {
      const guidance: CareerGuidance = JSON.parse(savedGuidance);
      setCareerGuidance(guidance);

      // Get projects and colleges for this career path
      if (guidance.selectedPath) {
        const projectIdeas = generateProjectIdeas(guidance.selectedPath.id);
        setProjects(projectIdeas);

        const collegeList = getCollegesByCareerPath(guidance.selectedPath.id);
        setColleges(collegeList);
      }
    }
  }, [isAuthenticated, navigate]);

  const filteredProjects = selectedDifficulty === "All"
    ? projects
    : projects.filter(p => p.difficulty === selectedDifficulty);

  const platforms = getOnlineLearningPlatforms();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Resources & Guidance
          </h1>
          <p className="text-gray-600">
            Projects, colleges, and learning platforms for {careerGuidance?.selectedPath?.title}
          </p>
        </div>

        <Tabs defaultValue="projects" className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="projects">
              <Lightbulb className="w-4 h-4 mr-2" />
              Project Ideas
            </TabsTrigger>
            <TabsTrigger value="colleges">
              <GraduationCap className="w-4 h-4 mr-2" />
              Top Colleges
            </TabsTrigger>
            <TabsTrigger value="platforms">
              <Globe className="w-4 h-4 mr-2" />
              Learning Platforms
            </TabsTrigger>
          </TabsList>

          {/* Project Ideas Tab */}
          <TabsContent value="projects">
            <div className="mb-6">
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={selectedDifficulty === "All" ? "default" : "outline"}
                  onClick={() => setSelectedDifficulty("All")}
                  size="sm"
                >
                  All Projects
                </Button>
                <Button
                  variant={selectedDifficulty === "Beginner" ? "default" : "outline"}
                  onClick={() => setSelectedDifficulty("Beginner")}
                  size="sm"
                >
                  Beginner
                </Button>
                <Button
                  variant={selectedDifficulty === "Intermediate" ? "default" : "outline"}
                  onClick={() => setSelectedDifficulty("Intermediate")}
                  size="sm"
                >
                  Intermediate
                </Button>
                <Button
                  variant={selectedDifficulty === "Advanced" ? "default" : "outline"}
                  onClick={() => setSelectedDifficulty("Advanced")}
                  size="sm"
                >
                  Advanced
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-600 text-sm">{project.description}</p>
                    </div>
                    <Badge variant={
                      project.difficulty === "Beginner" ? "default" :
                      project.difficulty === "Intermediate" ? "secondary" : "destructive"
                    }>
                      {project.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {project.duration}
                    </span>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <details className="mb-4">
                    <summary className="cursor-pointer text-sm font-semibold text-blue-600 mb-2">
                      View Features
                    </summary>
                    <ul className="space-y-1 mt-2">
                      {project.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <Code className="w-3 h-3 mt-1 flex-shrink-0 text-blue-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <details className="mb-4">
                    <summary className="cursor-pointer text-sm font-semibold text-green-600 mb-2">
                      What You'll Learn
                    </summary>
                    <ul className="space-y-1 mt-2">
                      {project.learningOutcomes.map((outcome, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <Star className="w-3 h-3 mt-1 flex-shrink-0 text-green-600" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <details>
                    <summary className="cursor-pointer text-sm font-semibold text-purple-600 mb-2">
                      Resources
                    </summary>
                    <ul className="space-y-1 mt-2">
                      {project.resources.map((resource, index) => (
                        <li key={index} className="text-sm text-gray-700">
                          • {resource}
                        </li>
                      ))}
                    </ul>
                  </details>
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-gray-600">No projects found for this difficulty level.</p>
              </Card>
            )}
          </TabsContent>

          {/* Top Colleges Tab */}
          <TabsContent value="colleges">
            <div className="space-y-6">
              {colleges.map((college) => (
                <Card key={college.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{college.name}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>{college.location}</span>
                        <Badge variant="outline">{college.type}</Badge>
                      </div>
                    </div>
                    {college.ranking.nirf && (
                      <Badge className="bg-yellow-100 text-yellow-800">
                        NIRF Rank: #{college.ranking.nirf}
                      </Badge>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Average Package</p>
                      <p className="font-semibold text-blue-600">{college.avgPackage}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Highest Package</p>
                      <p className="font-semibold text-green-600">{college.highestPackage}</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Admission Process</p>
                      <p className="font-semibold text-purple-600">{college.admissionProcess}</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Fees</p>
                      <p className="font-semibold text-orange-600">{college.fees}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Programs Offered:</p>
                    <div className="flex flex-wrap gap-2">
                      {college.programs.map((program, index) => (
                        <Badge key={index} variant="secondary">
                          {program}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Top Recruiters:</p>
                    <div className="flex flex-wrap gap-2">
                      {college.topRecruiters.map((recruiter, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {recruiter}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Highlights:</p>
                    <ul className="space-y-1">
                      {college.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="outline" asChild>
                    <a href={college.website} target="_blank" rel="noopener noreferrer">
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>

            {colleges.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-gray-600">
                  No specific college data available for this career path yet.
                </p>
              </Card>
            )}
          </TabsContent>

          {/* Learning Platforms Tab */}
          <TabsContent value="platforms">
            <div className="grid md:grid-cols-2 gap-6">
              {platforms.map((platform, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bold mb-2">{platform.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{platform.description}</p>
                  <div className="mb-4">
                    <Badge variant="secondary">{platform.bestFor}</Badge>
                  </div>
                  <Button variant="outline" asChild>
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      Visit Platform
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
