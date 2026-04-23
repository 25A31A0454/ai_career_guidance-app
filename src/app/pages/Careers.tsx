import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  ArrowLeft,
  Briefcase,
  TrendingUp,
  MapPin,
  Clock,
  DollarSign,
  ExternalLink,
  Building2,
  Target
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { CareerGuidance } from "../types/career";
import { getJobTrendsByCareerPath, getInternshipListings } from "../utils/jobTrends";

export function Careers() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [careerGuidance, setCareerGuidance] = useState<CareerGuidance | null>(null);
  const [jobTrends, setJobTrends] = useState<any[]>([]);
  const [internships, setInternships] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const savedGuidance = localStorage.getItem("careerGuidance");
    if (savedGuidance) {
      const guidance: CareerGuidance = JSON.parse(savedGuidance);
      setCareerGuidance(guidance);

      if (guidance.selectedPath) {
        const trends = getJobTrendsByCareerPath(guidance.selectedPath.id);
        setJobTrends(trends);

        const internshipList = getInternshipListings(guidance.selectedPath.id);
        setInternships(internshipList);
      }
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Careers & Opportunities
          </h1>
          <p className="text-gray-600">
            Live job trends and internship opportunities for {careerGuidance?.selectedPath?.title}
          </p>
        </div>

        <Tabs defaultValue="trends" className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="trends">
              <TrendingUp className="w-4 h-4 mr-2" />
              Job Market Trends
            </TabsTrigger>
            <TabsTrigger value="internships">
              <Briefcase className="w-4 h-4 mr-2" />
              Internship Opportunities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trends">
            <div className="space-y-6">
              {jobTrends.map((trend, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{trend.role}</h3>
                      <p className="text-gray-600">{trend.description}</p>
                    </div>
                    <Badge className={`
                      ${trend.demand === "High" ? "bg-green-100 text-green-800" : ""}
                      ${trend.demand === "Medium" ? "bg-yellow-100 text-yellow-800" : ""}
                      ${trend.demand === "Low" ? "bg-gray-100 text-gray-800" : ""}
                    `}>
                      {trend.demand} Demand
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-600">Average Salary</span>
                      </div>
                      <p className="font-semibold text-blue-600">{trend.avgSalary}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <span className="text-sm text-gray-600">Market Growth</span>
                      </div>
                      <p className="font-semibold text-green-600">{trend.growth} YoY</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Top Skills Required:</p>
                    <div className="flex flex-wrap gap-2">
                      {trend.topSkills.map((skill: string, idx: number) => (
                        <Badge key={idx} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Hiring Companies:</p>
                    <div className="flex flex-wrap gap-2">
                      {trend.topCompanies.map((company: string, idx: number) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          <Building2 className="w-3 h-3 mr-1" />
                          {company}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Top Locations:</p>
                    <div className="flex flex-wrap gap-2">
                      {trend.locations.map((loc: string, idx: number) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {loc}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {jobTrends.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-gray-600">No job trends data available for this career path yet.</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="internships">
            <div className="space-y-4">
              {internships.map((internship) => (
                <Card key={internship.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{internship.role}</h3>
                      <p className="text-lg text-blue-600 font-semibold">{internship.company}</p>
                    </div>
                    <Badge variant={
                      internship.type === "Remote" ? "default" :
                      internship.type === "Hybrid" ? "secondary" : "outline"
                    }>
                      {internship.type}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{internship.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">{internship.stipend}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Required Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {internship.skills.map((skill: string, idx: number) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild>
                    <a href={internship.applyLink} target="_blank" rel="noopener noreferrer">
                      Apply Now
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>

            {internships.length === 0 && (
              <Card className="p-8 text-center">
                <Briefcase className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-4">No internship listings available for this career path yet.</p>
                <p className="text-sm text-gray-500">Check platforms like:</p>
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://internshala.com" target="_blank" rel="noopener noreferrer">Internshala</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://www.linkedin.com/jobs/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://www.naukri.com/" target="_blank" rel="noopener noreferrer">Naukri</a>
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
