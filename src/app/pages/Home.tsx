import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { GraduationCap, Target, TrendingUp, CheckCircle2, LogIn, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Target,
      title: "Personalized Career Paths",
      description: "Get career recommendations based on your interests and strengths"
    },
    {
      icon: TrendingUp,
      title: "Step-by-Step Roadmap",
      description: "Clear roadmap with subjects, skills, exams, and projects"
    },
    {
      icon: CheckCircle2,
      title: "Daily Action Plan",
      description: "Break down your goals into daily tasks and track progress"
    },
    {
      icon: GraduationCap,
      title: "Industry-Aligned Skills",
      description: "Learn skills demanded by top companies for high-salary roles"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-12">
        {/* Top Navigation */}
        <div className="flex justify-end mb-8">
          {isAuthenticated ? (
            <Button onClick={() => navigate("/dashboard")} variant="outline">
              <User className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          ) : (
            <Button onClick={() => navigate("/login")} variant="outline">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          )}
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Career Guidance Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your personal career mentor from 10th class to B.Tech final year
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2">
              <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <Card className="max-w-3xl mx-auto p-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Plan Your Future?
          </h2>
          <p className="text-lg mb-8 text-blue-50">
            Answer a few questions and get your personalized career roadmap in minutes
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6"
            onClick={() => navigate('/assessment')}
          >
            Start Your Career Journey
          </Button>
        </Card>

        {/* Info Section */}
        <div className="mt-16 text-center text-gray-600">
          <p className="text-sm">
            ✨ Free • Personalized • Industry-Aligned • Progress Tracking
          </p>
        </div>
      </div>
    </div>
  );
}
