import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI Career Assistant. I can help you with career guidance, study tips, exam preparation advice, and answer questions about your learning journey. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Career guidance responses
    if (lowerMessage.includes("career") || lowerMessage.includes("job")) {
      return "Great question about careers! Based on your interests and skills, I recommend: \n\n1. Start by mastering core skills in your chosen field\n2. Build 3-5 strong projects for your portfolio\n3. Network with professionals on LinkedIn\n4. Prepare for technical interviews with LeetCode\n5. Apply to internships early\n\nWould you like specific advice about any career path?";
    }

    // Study tips
    if (lowerMessage.includes("study") || lowerMessage.includes("learn") || lowerMessage.includes("tips")) {
      return "Here are my top study tips:\n\n1. **Consistency is key**: Study 2-3 hours daily rather than cramming\n2. **Active learning**: Practice coding/problems, don't just watch tutorials\n3. **Pomodoro technique**: 25 min focus + 5 min break\n4. **Teach others**: Best way to solidify understanding\n5. **Track progress**: Use the dashboard to monitor completion\n\nWhat subject do you want to focus on?";
    }

    // Exam preparation
    if (lowerMessage.includes("jee") || lowerMessage.includes("neet") || lowerMessage.includes("exam")) {
      return "For competitive exam preparation:\n\n**JEE/NEET:**\n- NCERT is crucial - read 3-4 times\n- Solve 10 years previous papers\n- Take 100+ mock tests\n- Focus on weak areas daily\n- Join test series for regular practice\n\n**GATE/CAT:**\n- Standard books + previous papers\n- Daily practice is mandatory\n- Join coaching test series\n\nCheck the 'Exam Prep' section for detailed syllabus and tips!";
    }

    // Projects
    if (lowerMessage.includes("project") || lowerMessage.includes("build")) {
      return "Project ideas based on your level:\n\n**Beginner:**\n- To-Do List App\n- Weather Dashboard\n- Portfolio Website\n\n**Intermediate:**\n- Blog Platform\n- E-commerce Website\n- Chat Application\n\n**Advanced:**\n- Video Streaming Platform\n- ML-powered Application\n\nVisit the 'Resources' tab to see detailed project ideas with tech stack and features!";
    }

    // Resume/Interview
    if (lowerMessage.includes("resume") || lowerMessage.includes("cv") || lowerMessage.includes("interview")) {
      return "Resume and Interview Tips:\n\n**Resume:**\n- Keep it 1 page for freshers\n- List projects with impact (quantify results)\n- Add GitHub/portfolio links\n- Use action verbs (Built, Developed, Improved)\n\n**Interviews:**\n- Practice 300+ DSA problems on LeetCode\n- Prepare STAR stories for behavioral questions\n- Research the company thoroughly\n- Ask intelligent questions\n\nCheck the 'Interview Prep' section for detailed guidance!";
    }

    // Salary/Package
    if (lowerMessage.includes("salary") || lowerMessage.includes("package") || lowerMessage.includes("ctc")) {
      return "Salary expectations (India, 2024-25):\n\n**Software Engineering:**\n- Service companies: ₹3-7 LPA\n- Product companies: ₹8-20 LPA\n- Top tech (Google/Microsoft): ₹40-80 LPA\n\n**Data Science:**\n- Freshers: ₹8-15 LPA\n- 3 years exp: ₹20-40 LPA\n\n**Tip:** Your salary depends on skills, not just degree. Focus on building strong projects and DSA skills!";
    }

    // Internships
    if (lowerMessage.includes("internship") || lowerMessage.includes("intern")) {
      return "Internship opportunities:\n\n**Top Companies:**\n- Amazon, Microsoft, Google: ₹80k-1L/month\n- Flipkart, Razorpay: ₹50-70k/month\n- Startups: ₹20-40k/month\n\n**How to get:**\n1. Strong DSA skills (solve 200+ problems)\n2. 2-3 good projects on GitHub\n3. Apply early (6 months before)\n4. Network on LinkedIn\n\nCheck 'Careers' tab for current internship listings!";
    }

    // Motivation
    if (lowerMessage.includes("motivat") || lowerMessage.includes("give up") || lowerMessage.includes("difficult")) {
      return "I understand it feels challenging! Remember:\n\n💪 **\"Success is not final, failure is not fatal: it is the courage to continue that counts.\"**\n\n- Every expert was once a beginner\n- Small daily progress compounds into mastery\n- Struggling means you're learning\n- Your future self will thank you for not giving up\n\nTake a break, then come back stronger! You've got this! 🚀";
    }

    // Default response
    return `I can help you with:\n\n📚 Study tips and learning strategies\n💼 Career guidance and job trends\n📝 Exam preparation (JEE, NEET, GATE, GRE, CAT)\n💻 Project ideas and guidance\n📄 Resume and interview preparation\n🎯 Internship opportunities\n\nWhat would you like to know more about?`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseContent = generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-50 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          onClick={() => setIsOpen(true)}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">AI Career Assistant</h3>
                <p className="text-xs text-blue-100">Always here to help!</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-blue-600" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
