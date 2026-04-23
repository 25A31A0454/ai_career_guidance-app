import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  TrendingUp,
  FileText,
  Target
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { CareerGuidance } from "../types/career";
import { examDatabase, getExamsByCareerPath, ExamInfo } from "../utils/examData";

export function ExamPrep() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [careerGuidance, setCareerGuidance] = useState<CareerGuidance | null>(null);
  const [relevantExams, setRelevantExams] = useState<ExamInfo[]>([]);
  const [selectedExam, setSelectedExam] = useState<ExamInfo | null>(null);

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

      // Get relevant exams for this career path
      if (guidance.selectedPath) {
        const examIds = getExamsByCareerPath(guidance.selectedPath.id);
        const exams = examIds.map(id => examDatabase[id]).filter(Boolean);
        setRelevantExams(exams);
        if (exams.length > 0) {
          setSelectedExam(exams[0]);
        }
      }
    }
  }, [isAuthenticated, navigate]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Hard": return "bg-orange-100 text-orange-800";
      case "Very Hard": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (!selectedExam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8">
        <div className="container mx-auto max-w-4xl">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <Card className="p-8 mt-4 text-center">
            <h2 className="text-xl font-semibold">No Exam Data Available</h2>
            <p className="text-gray-600 mt-2">Please complete the career assessment first.</p>
          </Card>
        </div>
      </div>
    );
  }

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

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Exam Preparation Guide
          </h1>
          <p className="text-gray-600">
            Comprehensive preparation resources for {careerGuidance?.selectedPath?.title}
          </p>
        </div>

        {/* Exam Selector */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {relevantExams.map((exam) => (
            <Card
              key={exam.id}
              className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                selectedExam.id === exam.id
                  ? "border-2 border-blue-500 bg-blue-50"
                  : "hover:border-gray-400"
              }`}
              onClick={() => setSelectedExam(exam)}
            >
              <h3 className="font-bold text-lg mb-1">{exam.name}</h3>
              <p className="text-xs text-gray-600 mb-2">{exam.fullName}</p>
              <Badge className={getDifficultyColor(exam.difficulty)}>
                {exam.difficulty}
              </Badge>
            </Card>
          ))}
        </div>

        {/* Exam Details */}
        <Card className="p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">{selectedExam.name}</h2>
              <p className="text-gray-600 text-lg mb-4">{selectedExam.fullName}</p>
              <p className="text-gray-700">{selectedExam.description}</p>
            </div>
            <Badge className={`${getDifficultyColor(selectedExam.difficulty)} text-base px-4 py-2`}>
              {selectedExam.difficulty}
            </Badge>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-600">Total Marks</span>
              </div>
              <p className="font-semibold">{selectedExam.examPattern.totalMarks}</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-sm text-gray-600">Duration</span>
              </div>
              <p className="font-semibold">{selectedExam.examPattern.duration}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Exam Type</span>
              </div>
              <p className="font-semibold">{selectedExam.examPattern.type}</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-gray-600">Cutoffs</span>
              </div>
              <p className="font-semibold text-xs">{selectedExam.cutoffs.substring(0, 30)}...</p>
            </div>
          </div>
        </Card>

        {/* Detailed Tabs */}
        <Tabs defaultValue="syllabus" className="mb-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
            <TabsTrigger value="pattern">Exam Pattern</TabsTrigger>
            <TabsTrigger value="tips">Prep Tips</TabsTrigger>
            <TabsTrigger value="books">Books</TabsTrigger>
            <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
          </TabsList>

          {/* Syllabus Tab */}
          <TabsContent value="syllabus">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600" />
                Complete Syllabus
              </h3>
              <div className="space-y-6">
                {selectedExam.syllabus.map((subject, index) => (
                  <div key={index}>
                    <h4 className="font-bold text-lg mb-3 text-blue-600">
                      {subject.subject}
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {subject.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Exam Pattern Tab */}
          <TabsContent value="pattern">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Exam Pattern Details</h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Sections</p>
                  <ul className="space-y-2">
                    {selectedExam.examPattern.sections.map((section, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold">{section}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Total Marks</p>
                    <p className="text-xl font-bold text-purple-600">
                      {selectedExam.examPattern.totalMarks}
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Duration</p>
                    <p className="text-xl font-bold text-green-600">
                      {selectedExam.examPattern.duration}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Expected Cutoffs</p>
                  <p className="font-semibold">{selectedExam.cutoffs}</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Preparation Tips Tab */}
          <TabsContent value="tips">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Expert Preparation Tips
              </h3>
              <div className="space-y-3">
                {selectedExam.preparationTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 pt-1">{tip}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-800">Important Dates</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      {selectedExam.importantDates}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Recommended Books Tab */}
          <TabsContent value="books">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-purple-600" />
                Recommended Study Material
              </h3>
              <div className="space-y-6">
                {selectedExam.recommendedBooks.map((category, index) => (
                  <div key={index}>
                    <h4 className="font-bold text-lg mb-3 text-purple-600">
                      {category.subject}
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {category.books.map((book, bookIndex) => (
                        <div key={bookIndex} className="flex items-start gap-2 p-3 bg-purple-50 rounded-lg">
                          <BookOpen className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{book}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Eligibility Tab */}
          <TabsContent value="eligibility">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Eligibility Criteria</h3>
              <div className="space-y-3">
                {selectedExam.eligibility.map((criteria, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700">{criteria}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <h3 className="text-2xl font-bold mb-2">Ready to Start Preparation?</h3>
          <p className="mb-4">
            Follow the tips, study from recommended books, and practice regularly to ace {selectedExam.name}!
          </p>
          <Button
            className="bg-white text-blue-600 hover:bg-gray-100"
            onClick={() => navigate("/dashboard")}
          >
            Go to Learning Dashboard
          </Button>
        </Card>
      </div>
    </div>
  );
}
