import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import {
  User,
  Mail,
  Calendar,
  GraduationCap,
  Target,
  TrendingUp,
  Award,
  ArrowLeft,
  Edit2,
  Save,
  X
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { CareerGuidance } from "../types/career";
import { UserProgress } from "../types/user";

export function Profile() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [careerGuidance, setCareerGuidance] = useState<CareerGuidance | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Load career guidance
    const savedGuidance = localStorage.getItem("careerGuidance");
    if (savedGuidance) {
      setCareerGuidance(JSON.parse(savedGuidance));
    }

    // Load user progress
    if (user) {
      const progressKey = `userProgress_${user.id}`;
      const savedProgress = localStorage.getItem(progressKey);
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
      setEditedName(user.name);
    }
  }, [isAuthenticated, navigate, user]);

  const handleSaveProfile = () => {
    if (!user) return;

    // Update user info in localStorage
    const updatedUser = { ...user, name: editedName };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // Update in users list
    const usersData = localStorage.getItem("users");
    if (usersData) {
      const users = JSON.parse(usersData);
      const updatedUsers = users.map((u: any) =>
        u.id === user.id ? { ...u, name: editedName } : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }

    setIsEditing(false);
    window.location.reload(); // Reload to update user context
  };

  if (!user) {
    return null;
  }

  const completedTasksCount = userProgress?.completedTasks.length || 0;
  const totalPoints = userProgress?.totalPoints || 0;
  const currentStreak = userProgress?.currentStreak || 0;

  // Calculate account age
  const accountCreatedDate = new Date(user.createdAt);
  const now = new Date();
  const daysSinceCreation = Math.floor((now.getTime() - accountCreatedDate.getTime()) / (1000 * 60 * 60 * 24));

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

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Header Card */}
        <Card className="p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                {isEditing ? (
                  <div className="space-y-2">
                    <Input
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="text-2xl font-bold"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleSaveProfile}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setIsEditing(false);
                          setEditedName(user.name);
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
                    <p className="text-gray-600 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </p>
                  </>
                )}
              </div>
            </div>
            {!isEditing && (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <Calendar className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="font-semibold">
                  {accountCreatedDate.toLocaleDateString()} ({daysSinceCreation} days)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
              <GraduationCap className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Education Level</p>
                <p className="font-semibold">
                  {careerGuidance?.profile.currentClass || "Not specified"}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Career Information */}
        {careerGuidance?.selectedPath && (
          <Card className="p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Career Path
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {careerGuidance.selectedPath.title}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {careerGuidance.selectedPath.description}
                  </p>
                </div>
                <Badge variant="secondary" className="text-lg">
                  {careerGuidance.selectedPath.matchScore}% Match
                </Badge>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Expected Salary</p>
                    <p className="font-semibold">{careerGuidance.selectedPath.avgSalary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Timeframe</p>
                    <p className="font-semibold">{careerGuidance.selectedPath.timeframe}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Learning Statistics */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Learning Statistics
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {completedTasksCount}
              </div>
              <p className="text-sm text-gray-600">Tasks Completed</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {totalPoints}
              </div>
              <p className="text-sm text-gray-600">Total Points</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {currentStreak}
              </div>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </Card>

        {/* Interests & Strengths */}
        {careerGuidance?.profile && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Your Profile</h2>

            <div className="mb-6">
              <Label className="text-base mb-2 block">Interests</Label>
              <div className="flex flex-wrap gap-2">
                {careerGuidance.profile.interests.map((interest, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <Label className="text-base mb-2 block">Strengths</Label>
              <div className="flex flex-wrap gap-2">
                {careerGuidance.profile.strengths.map((strength, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {strength}
                  </Badge>
                ))}
              </div>
            </div>

            {careerGuidance.profile.stream && (
              <div className="mb-6">
                <Label className="text-base mb-2 block">Stream</Label>
                <Badge variant="default">{careerGuidance.profile.stream}</Badge>
              </div>
            )}

            {careerGuidance.profile.careerGoal && (
              <div>
                <Label className="text-base mb-2 block">Career Goal</Label>
                <p className="text-gray-700 capitalize">
                  {careerGuidance.profile.careerGoal.replace(/-/g, ' ')}
                </p>
              </div>
            )}
          </Card>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3">
          <Button onClick={() => navigate("/dashboard")} className="flex-1">
            Continue Learning
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/assessment")}
          >
            Retake Assessment
          </Button>
        </div>
      </div>
    </div>
  );
}
