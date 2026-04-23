import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";
import {
  ArrowLeft,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Download,
  Lightbulb
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function InterviewPrep() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [resumeText, setResumeText] = useState("");

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const resumeTips = [
    {
      title: "Keep it Concise",
      description: "1 page for freshers, 2 pages max for experienced. Recruiters spend 6 seconds on average.",
      icon: FileText,
      color: "blue"
    },
    {
      title: "Quantify Achievements",
      description: "Use numbers: 'Improved performance by 40%' instead of 'Improved performance'",
      icon: CheckCircle2,
      color: "green"
    },
    {
      title: "Action Verbs",
      description: "Start bullets with: Developed, Built, Implemented, Designed, Optimized, Led",
      icon: Lightbulb,
      color: "purple"
    },
    {
      title: "Tailor for Each Job",
      description: "Customize resume for each application. Match keywords from job description.",
      icon: AlertCircle,
      color: "orange"
    }
  ];

  const resumeSections = [
    {
      section: "Header",
      content: `**Name**
Phone | Email | LinkedIn | GitHub | Portfolio

Example:
John Doe
+91-9876543210 | john.doe@email.com
linkedin.com/in/johndoe | github.com/johndoe`
    },
    {
      section: "Education",
      content: `**Degree, Branch** | University Name | CGPA/Percentage | Year

Example:
B.Tech in Computer Science | XYZ College | CGPA: 8.5/10 | 2020-2024
- Relevant Coursework: Data Structures, Algorithms, DBMS, OS
- Academic Achievements: Dean's List (2021, 2022)`
    },
    {
      section: "Projects (Most Important!)",
      content: `**Project Name** | Technologies Used | GitHub Link

• Brief description of what the project does
• Impact: quantified results (users, performance improvement, etc.)
• Key technical challenges solved

Example:
**E-Commerce Platform** | React, Node.js, MongoDB, AWS | github.com/...
• Built full-stack e-commerce app with 500+ registered users
• Implemented JWT authentication and Stripe payment integration
• Optimized database queries reducing load time by 60%`
    },
    {
      section: "Skills",
      content: `**Languages:** Python, Java, C++, JavaScript
**Web Technologies:** React, Node.js, Express, MongoDB
**Tools:** Git, Docker, AWS, VS Code
**Other:** Data Structures, Algorithms, System Design

Tip: Only list skills you can confidently discuss in interview`
    },
    {
      section: "Experience/Internships",
      content: `**Role** | Company Name | Duration

• Achievement 1 with quantified impact
• Achievement 2 with technologies used
• Achievement 3 showing leadership/initiative

Example:
**Software Engineering Intern** | ABC Corp | May 2023 - Jul 2023
• Developed REST API using Node.js serving 10k+ requests/day
• Reduced API response time by 45% through caching optimization
• Collaborated with 5-member team using Git and Agile methodology`
    }
  ];

  const interviewTopics = {
    "DSA & Coding": [
      "Arrays and Strings (2-pointer, sliding window)",
      "Linked Lists (reversal, cycle detection)",
      "Trees and Graphs (DFS, BFS, binary tree traversals)",
      "Dynamic Programming (0/1 knapsack, LCS, LIS)",
      "Sorting and Searching algorithms",
      "Hashing and HashMaps",
      "Stacks and Queues",
      "Heap and Priority Queue",
      "Practice: LeetCode top 150 interview questions"
    ],
    "System Design": [
      "Design URL Shortener (like bit.ly)",
      "Design Twitter/Instagram",
      "Design WhatsApp/Chat Application",
      "Design Parking Lot System",
      "Database design and scaling",
      "Load Balancing and Caching",
      "Microservices vs Monolithic",
      "CAP Theorem basics"
    ],
    "CS Fundamentals": [
      "DBMS: Normalization, Indexing, Transactions, SQL queries",
      "Operating Systems: Processes, Threads, Deadlock, Memory Management",
      "Computer Networks: OSI Model, TCP/IP, HTTP/HTTPS",
      "OOP Concepts: Inheritance, Polymorphism, Encapsulation",
      "SOLID Principles",
      "Design Patterns (Singleton, Factory, Observer)"
    ],
    "Behavioral Questions": [
      "Tell me about yourself (2-minute pitch)",
      "Why do you want to join our company?",
      "Describe a challenging project you worked on",
      "Tell me about a time you failed",
      "Where do you see yourself in 5 years?",
      "Why should we hire you?",
      "Do you have any questions for us? (Always ask 2-3!)"
    ]
  };

  const questionsList = [
    "Tell me about a challenging bug you fixed",
    "Explain a time you had to learn a new technology quickly",
    "Describe a situation where you disagreed with a team member",
    "How do you prioritize tasks when you have multiple deadlines?",
    "What's your greatest technical achievement?"
  ];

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
            Resume & Interview Preparation
          </h1>
          <p className="text-gray-600">
            Build an impressive resume and ace your technical interviews
          </p>
        </div>

        <Tabs defaultValue="resume" className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="resume">
              <FileText className="w-4 h-4 mr-2" />
              Resume Guide
            </TabsTrigger>
            <TabsTrigger value="interview">
              <MessageSquare className="w-4 h-4 mr-2" />
              Interview Topics
            </TabsTrigger>
            <TabsTrigger value="practice">
              <Lightbulb className="w-4 h-4 mr-2" />
              Practice Questions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="resume">
            {/* Resume Tips */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {resumeTips.map((tip, index) => (
                <Card key={index} className={`p-6 border-l-4 border-${tip.color}-500`}>
                  <div className="flex items-start gap-3">
                    <div className={`p-2 bg-${tip.color}-100 rounded-lg`}>
                      <tip.icon className={`w-5 h-5 text-${tip.color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{tip.title}</h3>
                      <p className="text-sm text-gray-600">{tip.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Resume Sections */}
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Resume Sections Breakdown</h2>
              <div className="space-y-6">
                {resumeSections.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-lg font-semibold mb-2 text-blue-600">
                      {index + 1}. {item.section}
                    </h3>
                    <Card className="p-4 bg-gray-50">
                      <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                        {item.content}
                      </pre>
                    </Card>
                  </div>
                ))}
              </div>
            </Card>

            {/* Resume Builder */}
            <Card className="p-6 mt-6">
              <h2 className="text-2xl font-semibold mb-4">Quick Resume Builder</h2>
              <p className="text-gray-600 mb-4">
                Paste your resume text below for a quick review (Note: This is a basic template. Use Overleaf or Canva for professional formatting)
              </p>
              <Textarea
                placeholder="Paste your resume content here..."
                className="min-h-[200px] mb-4"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
              <div className="flex gap-2">
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://www.overleaf.com/latex/templates/tagged/cv" target="_blank" rel="noopener noreferrer">
                    Use Overleaf Templates
                  </a>
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="interview">
            <div className="space-y-6">
              {Object.entries(interviewTopics).map(([category, topics]) => (
                <Card key={category} className="p-6">
                  <h2 className="text-2xl font-semibold mb-4">{category}</h2>
                  <ul className="space-y-2">
                    {topics.map((topic, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {/* Resources */}
            <Card className="p-6 mt-6 bg-blue-50">
              <h3 className="text-lg font-semibold mb-3">Recommended Resources</h3>
              <div className="grid md:grid-cols-2 gap-3">
                <Button variant="outline" asChild>
                  <a href="https://leetcode.com/problemset/all/" target="_blank" rel="noopener noreferrer">
                    LeetCode Problem Set
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://www.youtube.com/@NeetCode" target="_blank" rel="noopener noreferrer">
                    NeetCode (DSA Solutions)
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://www.youtube.com/c/GauravSensei" target="_blank" rel="noopener noreferrer">
                    Gaurav Sen (System Design)
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/donnemartin/system-design-primer" target="_blank" rel="noopener noreferrer">
                    System Design Primer
                  </a>
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="practice">
            <Card className="p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">STAR Method for Behavioral Questions</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold mb-2">S - Situation</p>
                  <p className="text-sm text-gray-700">Set the context for your story</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="font-semibold mb-2">T - Task</p>
                  <p className="text-sm text-gray-700">Describe your responsibility</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="font-semibold mb-2">A - Action</p>
                  <p className="text-sm text-gray-700">Explain the steps you took</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="font-semibold mb-2">R - Result</p>
                  <p className="text-sm text-gray-700">Share the outcomes and what you learned</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Common Behavioral Questions to Practice</h2>
              <div className="space-y-3">
                {questionsList.map((question, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="font-semibold text-gray-700">{index + 1}. {question}</p>
                    <p className="text-sm text-gray-500 mt-2">Practice answering using STAR method</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <h3 className="text-2xl font-bold mb-2">Pro Interview Tips</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Research the company thoroughly before interview</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Prepare 3-4 good questions to ask the interviewer</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Practice mock interviews with friends or use Pramp</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Think aloud during coding - communication matters!</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Follow up with a thank you email within 24 hours</span>
                </li>
              </ul>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
