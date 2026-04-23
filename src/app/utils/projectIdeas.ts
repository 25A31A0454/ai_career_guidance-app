export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  technologies: string[];
  features: string[];
  learningOutcomes: string[];
  resources: string[];
  category: string;
}

export function generateProjectIdeas(careerPathId: string, skillLevel: string = "Beginner"): ProjectIdea[] {
  const projects: ProjectIdea[] = [];

  if (careerPathId === "software-engineer" || careerPathId === "data-scientist" || careerPathId === "cloud-architect") {
    projects.push(
      {
        id: "todo-app",
        title: "To-Do List Application",
        description: "Build a full-featured task management app with CRUD operations, filters, and localStorage",
        difficulty: "Beginner",
        duration: "1-2 weeks",
        technologies: ["React", "JavaScript", "CSS", "LocalStorage"],
        features: [
          "Add, edit, delete tasks",
          "Mark tasks as complete/incomplete",
          "Filter tasks (All, Active, Completed)",
          "Search functionality",
          "Data persistence with localStorage"
        ],
        learningOutcomes: [
          "React state management",
          "Event handling",
          "localStorage API",
          "CRUD operations"
        ],
        resources: [
          "React Documentation",
          "freeCodeCamp React Tutorial",
          "JavaScript30 course"
        ],
        category: "Web Development"
      },
      {
        id: "weather-app",
        title: "Weather Dashboard",
        description: "Real-time weather application using OpenWeatherMap API with search and location features",
        difficulty: "Beginner",
        duration: "1 week",
        technologies: ["React", "APIs", "Axios", "CSS"],
        features: [
          "Search weather by city",
          "Display current weather conditions",
          "5-day forecast",
          "Temperature unit conversion (C/F)",
          "Weather icons and animations"
        ],
        learningOutcomes: [
          "API integration",
          "Async/await and Promises",
          "Error handling",
          "Responsive design"
        ],
        resources: [
          "OpenWeatherMap API Docs",
          "Axios Documentation",
          "YouTube: API tutorial"
        ],
        category: "Web Development"
      },
      {
        id: "ecommerce",
        title: "E-Commerce Platform",
        description: "Full-stack online shopping website with cart, checkout, and payment integration",
        difficulty: "Advanced",
        duration: "4-6 weeks",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
        features: [
          "Product listing and details",
          "Shopping cart functionality",
          "User authentication (JWT)",
          "Payment gateway integration",
          "Order history",
          "Admin panel for product management"
        ],
        learningOutcomes: [
          "Full-stack development",
          "Database design",
          "Authentication & Authorization",
          "Payment integration",
          "RESTful API design"
        ],
        resources: [
          "MERN Stack Tutorial - freeCodeCamp",
          "Stripe Documentation",
          "MongoDB University"
        ],
        category: "Full-Stack Development"
      },
      {
        id: "blog-platform",
        title: "Blogging Platform",
        description: "Medium-like blogging platform with rich text editor, comments, and user profiles",
        difficulty: "Intermediate",
        duration: "3-4 weeks",
        technologies: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
        features: [
          "Rich text editor for creating posts",
          "User authentication and profiles",
          "Comments system",
          "Like/bookmark posts",
          "Search and filter posts",
          "Follow other users"
        ],
        learningOutcomes: [
          "Rich text editing (Draft.js or TinyMCE)",
          "Relational database design",
          "User authentication",
          "Social features implementation"
        ],
        resources: [
          "Draft.js Documentation",
          "PostgreSQL Tutorial",
          "JWT Authentication Tutorial"
        ],
        category: "Full-Stack Development"
      },
      {
        id: "chat-app",
        title: "Real-Time Chat Application",
        description: "WhatsApp-like chat app with real-time messaging, group chats, and media sharing",
        difficulty: "Advanced",
        duration: "5-6 weeks",
        technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
        features: [
          "One-on-one messaging",
          "Group chats",
          "Real-time message updates",
          "Online/offline status",
          "Image and file sharing",
          "Message read receipts"
        ],
        learningOutcomes: [
          "WebSocket and Socket.io",
          "Real-time communication",
          "File upload handling",
          "Scalable chat architecture"
        ],
        resources: [
          "Socket.io Documentation",
          "Real-time Apps Tutorial",
          "WebSocket Guide"
        ],
        category: "Real-Time Applications"
      },
      {
        id: "ml-image-classifier",
        title: "Image Classification App",
        description: "Machine learning app that classifies images using a pre-trained model",
        difficulty: "Intermediate",
        duration: "2-3 weeks",
        technologies: ["Python", "TensorFlow", "Flask", "React"],
        features: [
          "Upload image for classification",
          "Use pre-trained CNN model (MobileNet/ResNet)",
          "Display top-5 predictions with confidence",
          "REST API for predictions",
          "Image preprocessing"
        ],
        learningOutcomes: [
          "Deep learning model deployment",
          "Flask API development",
          "Image preprocessing",
          "Frontend-backend integration"
        ],
        resources: [
          "TensorFlow Tutorial",
          "Flask Documentation",
          "ImageNet Pre-trained Models"
        ],
        category: "Machine Learning"
      },
      {
        id: "portfolio-website",
        title: "Personal Portfolio Website",
        description: "Responsive portfolio website showcasing projects, skills, and contact information",
        difficulty: "Beginner",
        duration: "1 week",
        technologies: ["HTML", "CSS", "JavaScript", "React (optional)"],
        features: [
          "About me section",
          "Projects showcase with images",
          "Skills section with icons",
          "Contact form",
          "Responsive design",
          "Smooth scrolling and animations"
        ],
        learningOutcomes: [
          "Responsive web design",
          "CSS Grid and Flexbox",
          "Animations and transitions",
          "Form handling"
        ],
        resources: [
          "CSS Grid Tutorial",
          "Flexbox Guide",
          "JavaScript Animations"
        ],
        category: "Web Development"
      },
      {
        id: "expense-tracker",
        title: "Expense Tracker",
        description: "Personal finance app to track income, expenses, and visualize spending patterns",
        difficulty: "Intermediate",
        duration: "2-3 weeks",
        technologies: ["React", "Chart.js", "Node.js", "MongoDB"],
        features: [
          "Add/edit/delete transactions",
          "Categorize expenses",
          "Visual charts for spending analysis",
          "Monthly/yearly reports",
          "Budget setting and alerts",
          "Export data to CSV"
        ],
        learningOutcomes: [
          "Data visualization with Chart.js",
          "CRUD operations",
          "Date handling",
          "CSV export functionality"
        ],
        resources: [
          "Chart.js Documentation",
          "React Chart Tutorial",
          "MongoDB CRUD Operations"
        ],
        category: "Full-Stack Development"
      },
      {
        id: "video-streaming",
        title: "Video Streaming Platform",
        description: "YouTube-like platform for uploading, streaming, and managing videos",
        difficulty: "Advanced",
        duration: "6-8 weeks",
        technologies: ["React", "Node.js", "AWS S3", "MongoDB", "FFmpeg"],
        features: [
          "Video upload and processing",
          "Video streaming with adaptive bitrate",
          "Comments and likes",
          "Playlists",
          "Search functionality",
          "User subscriptions"
        ],
        learningOutcomes: [
          "Video processing with FFmpeg",
          "Cloud storage (AWS S3)",
          "Video streaming optimization",
          "Large file handling"
        ],
        resources: [
          "FFmpeg Documentation",
          "AWS S3 Tutorial",
          "Video Streaming Guide"
        ],
        category: "Full-Stack Development"
      },
      {
        id: "ai-chatbot",
        title: "AI-Powered Chatbot",
        description: "Intelligent chatbot using NLP for customer support or information retrieval",
        difficulty: "Advanced",
        duration: "4-5 weeks",
        technologies: ["Python", "NLTK/spaCy", "Flask", "React", "OpenAI API"],
        features: [
          "Natural language understanding",
          "Intent classification",
          "Context-aware responses",
          "Integration with knowledge base",
          "Sentiment analysis",
          "Multi-turn conversations"
        ],
        learningOutcomes: [
          "Natural Language Processing",
          "Intent recognition",
          "Dialogue management",
          "API integration (OpenAI/Dialogflow)"
        ],
        resources: [
          "NLTK Documentation",
          "spaCy Tutorial",
          "OpenAI API Guide",
          "Chatbot Architecture"
        ],
        category: "AI/Machine Learning"
      }
    );
  } else if (careerPathId === "uiux-designer") {
    projects.push(
      {
        id: "mobile-app-redesign",
        title: "Mobile App Redesign",
        description: "Redesign a popular mobile app focusing on better UX and modern UI trends",
        difficulty: "Intermediate",
        duration: "2-3 weeks",
        technologies: ["Figma", "Adobe XD", "Prototyping"],
        features: [
          "User research and personas",
          "Wireframes (low and high fidelity)",
          "Interactive prototype",
          "Design system creation",
          "Usability testing plan"
        ],
        learningOutcomes: [
          "UX research methodologies",
          "Wireframing techniques",
          "Prototyping",
          "Design systems"
        ],
        resources: [
          "Figma Tutorial",
          "UX Research Guide",
          "Nielsen Norman Group Articles"
        ],
        category: "UX/UI Design"
      },
      {
        id: "landing-page-design",
        title: "SaaS Landing Page Design",
        description: "Design a conversion-optimized landing page for a SaaS product",
        difficulty: "Beginner",
        duration: "1 week",
        technologies: ["Figma", "Design Principles"],
        features: [
          "Hero section with CTA",
          "Features showcase",
          "Pricing table",
          "Testimonials section",
          "Responsive design (desktop, tablet, mobile)"
        ],
        learningOutcomes: [
          "Conversion-focused design",
          "Typography and color theory",
          "Visual hierarchy",
          "Responsive design principles"
        ],
        resources: [
          "Landing Page Design Best Practices",
          "Conversion Optimization Guide"
        ],
        category: "UX/UI Design"
      }
    );
  } else if (careerPathId === "business-analyst") {
    projects.push(
      {
        id: "sales-dashboard",
        title: "Sales Analytics Dashboard",
        description: "Create an interactive dashboard analyzing sales data with KPIs and trends",
        difficulty: "Intermediate",
        duration: "2 weeks",
        technologies: ["Tableau", "Power BI", "Excel", "SQL"],
        features: [
          "Sales KPIs (revenue, growth, conversion)",
          "Regional performance analysis",
          "Product category breakdown",
          "Time-series trends",
          "Interactive filters and drill-downs"
        ],
        learningOutcomes: [
          "Data visualization best practices",
          "KPI definition",
          "Dashboard design",
          "SQL data extraction"
        ],
        resources: [
          "Tableau Tutorial",
          "Power BI Documentation",
          "Dashboard Design Guide"
        ],
        category: "Data Analytics"
      },
      {
        id: "customer-segmentation",
        title: "Customer Segmentation Analysis",
        description: "Segment customers based on behavior and demographics for targeted marketing",
        difficulty: "Advanced",
        duration: "3-4 weeks",
        technologies: ["Python", "Pandas", "Scikit-learn", "Tableau"],
        features: [
          "Data cleaning and preprocessing",
          "RFM analysis",
          "Clustering algorithms (K-means)",
          "Segment profiling",
          "Visualization and recommendations"
        ],
        learningOutcomes: [
          "Clustering techniques",
          "RFM analysis",
          "Customer analytics",
          "Business insights generation"
        ],
        resources: [
          "Scikit-learn Clustering",
          "Customer Segmentation Tutorial",
          "RFM Analysis Guide"
        ],
        category: "Data Analytics"
      }
    );
  }

  // Filter by skill level if needed
  if (skillLevel !== "All") {
    return projects.filter(p => p.difficulty === skillLevel);
  }

  return projects;
}
