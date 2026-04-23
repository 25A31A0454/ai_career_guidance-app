import { StudentProfile, CareerPath, RoadmapStep, Skill, DailyTask } from "../types/career";

// Helper function to check if text contains any keywords
function containsAny(text: string, keywords: string[]): boolean {
  const lowerText = text.toLowerCase();
  return keywords.some(keyword => lowerText.includes(keyword));
}

// Calculate match score based on interests and strengths alignment
function calculateMatchScore(
  baseScore: number,
  profile: StudentProfile,
  requiredInterests: string[],
  requiredStrengths: string[] = []
): number {
  let score = baseScore;

  // Boost score for matching interests
  const matchingInterests = profile.interests.filter(interest =>
    containsAny(interest, requiredInterests)
  ).length;
  score += matchingInterests * 5;

  // Boost score for matching strengths
  const matchingStrengths = profile.strengths.filter(strength =>
    containsAny(strength, requiredStrengths)
  ).length;
  score += matchingStrengths * 3;

  // Cap at 99
  return Math.min(score, 99);
}

// Generate career paths based on student profile
export function generateCareerPaths(profile: StudentProfile): CareerPath[] {
  const paths: CareerPath[] = [];

  // Track if we have any tech interest
  const hasTechInterest = profile.interests.some(i =>
    containsAny(i, ["technology", "coding", "computer", "programming"])
  );

  const hasMathInterest = profile.interests.some(i =>
    containsAny(i, ["math", "mathematics"])
  );

  const hasScienceInterest = profile.interests.some(i =>
    containsAny(i, ["science", "research"])
  );

  const hasBusinessInterest = profile.interests.some(i =>
    containsAny(i, ["business", "finance", "commerce"])
  );

  const hasMedicalInterest = profile.interests.some(i =>
    containsAny(i, ["medicine", "healthcare", "health", "biology"])
  );

  const hasDesignInterest = profile.interests.some(i =>
    containsAny(i, ["design", "creative", "art"])
  );

  const hasTeachingInterest = profile.interests.some(i =>
    containsAny(i, ["teaching", "education"])
  );

  const hasSportsInterest = profile.interests.some(i =>
    containsAny(i, ["sports", "fitness", "athletic"])
  );

  // Engineering/Tech paths
  if (profile.stream === "MPC" || hasTechInterest || hasMathInterest) {
    paths.push({
      id: "software-engineer",
      title: "Software Engineer",
      description: "Design and develop software applications for companies like Google, Microsoft, Amazon",
      avgSalary: "₹8-25 LPA (Freshers) • ₹25-80 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "4-5 years (B.Tech + Skills)",
      matchScore: calculateMatchScore(
        profile.stream === "MPC" ? 85 : 70,
        profile,
        ["technology", "coding", "computer"],
        ["problem solving", "analytical", "technical"]
      )
    });

    if (hasMathInterest || hasScienceInterest || hasTechInterest) {
      paths.push({
        id: "data-scientist",
        title: "Data Scientist",
        description: "Analyze data to help companies make better decisions using AI and ML",
        avgSalary: "₹10-30 LPA (Freshers) • ₹30-100 LPA (Experienced)",
        difficulty: "Hard",
        timeframe: "4-6 years (B.Tech + Advanced Skills)",
        matchScore: calculateMatchScore(
          75,
          profile,
          ["math", "science", "technology", "research"],
          ["analytical", "problem solving", "technical"]
        )
      });
    }

    paths.push({
      id: "cloud-architect",
      title: "Cloud Architect",
      description: "Design and manage cloud infrastructure for enterprises (AWS, Azure, GCP)",
      avgSalary: "₹12-35 LPA (Freshers) • ₹35-90 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "4-6 years (B.Tech + Cloud Certifications)",
      matchScore: calculateMatchScore(
        70,
        profile,
        ["technology", "computer"],
        ["technical", "problem solving"]
      )
    });
  }

  // Medical paths
  if (profile.stream === "BiPC" || hasMedicalInterest) {
    paths.push({
      id: "doctor",
      title: "Doctor (MBBS)",
      description: "Diagnose and treat patients, work in hospitals or start own practice",
      avgSalary: "₹6-15 LPA (Junior) • ₹20-50+ LPA (Senior/Specialist)",
      difficulty: "Hard",
      timeframe: "5.5-10 years (MBBS + Specialization)",
      matchScore: calculateMatchScore(
        profile.stream === "BiPC" ? 90 : 75,
        profile,
        ["medicine", "healthcare", "biology"],
        ["analytical", "communication"]
      )
    });

    paths.push({
      id: "pharmacist",
      title: "Pharmacist",
      description: "Work with medicines in hospitals, pharma companies, or research",
      avgSalary: "₹3-8 LPA (Freshers) • ₹8-20 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "4 years (B.Pharmacy)",
      matchScore: calculateMatchScore(
        70,
        profile,
        ["medicine", "healthcare", "science"],
        ["analytical", "communication"]
      )
    });
  }

  // Commerce/Business paths
  if (profile.stream === "MEC" || profile.stream === "CEC" || hasBusinessInterest) {
    paths.push({
      id: "chartered-accountant",
      title: "Chartered Accountant (CA)",
      description: "Manage finances, auditing, and taxation for companies",
      avgSalary: "₹7-15 LPA (Freshers) • ₹20-60+ LPA (Experienced)",
      difficulty: "Hard",
      timeframe: "4-5 years (CA Course)",
      matchScore: calculateMatchScore(
        profile.stream === "MEC" || profile.stream === "CEC" ? 88 : 72,
        profile,
        ["business", "finance", "commerce", "math"],
        ["analytical", "problem solving", "time management"]
      )
    });

    paths.push({
      id: "business-analyst",
      title: "Business Analyst",
      description: "Help companies improve processes and make data-driven decisions",
      avgSalary: "₹6-12 LPA (Freshers) • ₹15-40 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "3-4 years (BBA/B.Com + Skills)",
      matchScore: calculateMatchScore(
        75,
        profile,
        ["business", "finance", "technology"],
        ["analytical", "communication", "problem solving"]
      )
    });
  }

  // Creative/Design paths
  if (hasDesignInterest) {
    paths.push({
      id: "uiux-designer",
      title: "UI/UX Designer",
      description: "Design beautiful and user-friendly apps and websites",
      avgSalary: "₹4-10 LPA (Freshers) • ₹12-35 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "2-4 years (Design Course + Portfolio)",
      matchScore: calculateMatchScore(
        80,
        profile,
        ["design", "creative", "art"],
        ["creativity", "problem solving", "communication"]
      )
    });

    paths.push({
      id: "graphic-designer",
      title: "Graphic Designer",
      description: "Create visual content for brands, marketing, and media",
      avgSalary: "₹3-8 LPA (Freshers) • ₹10-25 LPA (Experienced)",
      difficulty: "Easy",
      timeframe: "1-3 years (Design Course + Portfolio)",
      matchScore: calculateMatchScore(
        75,
        profile,
        ["design", "creative", "art"],
        ["creativity"]
      )
    });
  }

  // Teaching/Education paths
  if (hasTeachingInterest) {
    paths.push({
      id: "teacher",
      title: "Teacher/Professor",
      description: "Educate and mentor students in schools, colleges, or coaching centers",
      avgSalary: "₹4-10 LPA (School) • ₹8-25 LPA (College Professor)",
      difficulty: "Medium",
      timeframe: "4-6 years (Degree + B.Ed/M.Ed)",
      matchScore: calculateMatchScore(
        78,
        profile,
        ["teaching", "education"],
        ["communication", "leadership"]
      )
    });
  }

  // Sports/Fitness paths
  if (hasSportsInterest) {
    paths.push({
      id: "sports-professional",
      title: "Sports Professional/Coach",
      description: "Professional athlete, sports coach, or fitness trainer",
      avgSalary: "₹3-12 LPA (Trainer) • ₹15-100+ LPA (Professional)",
      difficulty: "Medium",
      timeframe: "2-6 years (Training + Certifications)",
      matchScore: calculateMatchScore(
        75,
        profile,
        ["sports", "fitness"],
        ["leadership", "teamwork", "time management"]
      )
    });
  }

  // Default fallback paths (if no matches found)
  if (paths.length === 0) {
    paths.push({
      id: "software-engineer",
      title: "Software Engineer",
      description: "Design and develop software applications for companies like Google, Microsoft, Amazon",
      avgSalary: "₹8-25 LPA (Freshers) • ₹25-80 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "4-5 years (B.Tech + Skills)",
      matchScore: 60
    });

    paths.push({
      id: "business-analyst",
      title: "Business Analyst",
      description: "Help companies improve processes and make data-driven decisions",
      avgSalary: "₹6-12 LPA (Freshers) • ₹15-40 LPA (Experienced)",
      difficulty: "Medium",
      timeframe: "3-4 years (Degree + Skills)",
      matchScore: 55
    });
  }

  return paths.sort((a, b) => b.matchScore - a.matchScore).slice(0, 6);
}

// Generate roadmap based on career path and current education level
export function generateRoadmap(profile: StudentProfile, careerPath: CareerPath): RoadmapStep[] {
  const roadmap: RoadmapStep[] = [];
  const currentClass = profile.currentClass;

  // SOFTWARE ENGINEER PATH
  if (careerPath.id === "software-engineer") {
    if (currentClass === "10th") {
      roadmap.push({
        phase: "Class 10th (Current)",
        duration: "6 months",
        tasks: [
          "Focus on Math and Science - aim for 85%+",
          "Start learning basic computer skills (typing, MS Office)",
          "Explore free coding tutorials (Scratch, Code.org)",
          "Watch tech videos on YouTube to understand programming",
          "Decide on MPC stream for intermediate"
        ]
      });
    }

    if (currentClass === "10th" || currentClass === "Intermediate") {
      roadmap.push({
        phase: "Intermediate (11th & 12th)",
        duration: "2 years",
        tasks: [
          "Choose MPC stream with Computer Science if available",
          "Build strong foundation in Math, Physics, Chemistry",
          "Learn Python programming basics (2-3 months)",
          "Start competitive programming on HackerRank, CodeChef",
          "Prepare for JEE Main/Advanced or State Engineering entrance exams",
          "Build 1-2 simple projects (calculator, basic game)",
          "Target 90%+ in boards for good college admission"
        ]
      });
    }

    if (currentClass === "10th" || currentClass === "Intermediate" || currentClass === "B.Tech") {
      roadmap.push({
        phase: currentClass === "B.Tech" ? "B.Tech 1st Year (Current/Completed)" : "B.Tech 1st Year",
        duration: "1 year",
        tasks: [
          "Master C programming and basic Data Structures",
          "Learn Git and GitHub for version control",
          "Build 2-3 small projects (calculator, to-do app, simple game)",
          "Join coding clubs and attend tech workshops in college",
          "Maintain 8+ CGPA for better placement opportunities",
          "Start exploring web development basics (HTML, CSS)"
        ]
      });

      roadmap.push({
        phase: "B.Tech 2nd Year",
        duration: "1 year",
        tasks: [
          "Master Java/Python and Object-Oriented Programming (OOP)",
          "Learn Web Development (HTML, CSS, JavaScript, React/Angular)",
          "Study Database Management Systems (SQL, MySQL)",
          "Complete 3-4 medium projects (portfolio website, blog, e-commerce clone)",
          "Start solving LeetCode problems (aim for 100+ easy/medium)",
          "Apply for summer internships at startups or companies"
        ]
      });

      roadmap.push({
        phase: "B.Tech 3rd Year",
        duration: "1 year",
        tasks: [
          "Master Data Structures & Algorithms (DSA) - critical for placements",
          "Learn System Design basics and design patterns",
          "Build 2 full-stack projects using MERN/MEAN stack",
          "Complete 200+ LeetCode problems (mix of easy/medium/hard)",
          "Secure an internship at a good startup or product company",
          "Start preparing for placement interviews (DSA + CS fundamentals)",
          "Build strong LinkedIn profile and GitHub portfolio"
        ]
      });

      roadmap.push({
        phase: "B.Tech 4th Year & Placements",
        duration: "1 year",
        tasks: [
          "Revise DSA, System Design, and CS fundamentals thoroughly",
          "Complete 300-500 LeetCode problems (including hard problems)",
          "Build impressive GitHub profile with 5+ quality projects",
          "Practice mock interviews with peers and online platforms",
          "Apply to product companies (Google, Microsoft, Amazon, Flipkart)",
          "Participate in hackathons to showcase skills",
          "Target ₹15+ LPA package for fresher roles"
        ]
      });
    } else if (currentClass === "Other") {
      roadmap.push({
        phase: "Current Phase - Skill Building",
        duration: "6-12 months",
        tasks: [
          "Learn programming fundamentals (Python/JavaScript)",
          "Master Data Structures & Algorithms",
          "Build 5+ projects to create portfolio",
          "Complete online courses and certifications",
          "Practice coding on LeetCode, HackerRank (300+ problems)"
        ]
      });

      roadmap.push({
        phase: "Job Ready Phase",
        duration: "6 months",
        tasks: [
          "Specialize in web development (MERN) or mobile development",
          "Build 2-3 production-ready full-stack applications",
          "Contribute to open-source projects",
          "Create strong GitHub and LinkedIn profiles",
          "Apply for developer jobs and internships",
          "Prepare for technical interviews"
        ]
      });
    }
  }

  // DATA SCIENTIST PATH
  else if (careerPath.id === "data-scientist") {
    if (currentClass === "10th" || currentClass === "Intermediate") {
      roadmap.push({
        phase: currentClass === "10th" ? "Class 10th to Intermediate" : "Intermediate (Current)",
        duration: "2 years",
        tasks: [
          "Excel in Mathematics (especially Statistics, Algebra)",
          "Build strong foundation in Physics and Chemistry",
          "Learn basic Python programming",
          "Understand basic statistics and probability concepts",
          "Prepare for JEE/Engineering entrance or BSc programs",
          "Target 90%+ in boards"
        ]
      });
    }

    roadmap.push({
      phase: "Foundation Phase (College 1st-2nd Year)",
      duration: "1-2 years",
      tasks: [
        "Strong foundation in Math: Statistics, Probability, Linear Algebra, Calculus",
        "Learn Python programming (master the basics)",
        "Study data structures and algorithms basics",
        "Learn Pandas, NumPy, Matplotlib libraries",
        "Complete Andrew Ng's Machine Learning course on Coursera",
        "Build 2-3 data analysis projects using real datasets"
      ]
    });

    roadmap.push({
      phase: "Skill Building (College 2nd-3rd Year)",
      duration: "1-2 years",
      tasks: [
        "Learn Machine Learning algorithms (supervised, unsupervised, reinforcement)",
        "Master data visualization tools (Matplotlib, Seaborn, Tableau, Power BI)",
        "Learn SQL and database management (MySQL, PostgreSQL)",
        "Study feature engineering and data preprocessing techniques",
        "Complete 5-10 Kaggle competitions (start with beginner-friendly ones)",
        "Build 5+ ML projects: price prediction, classification, recommendation systems"
      ]
    });

    roadmap.push({
      phase: "Advanced & Specialization (College 3rd-4th Year)",
      duration: "1-2 years",
      tasks: [
        "Deep Learning with TensorFlow and PyTorch",
        "Natural Language Processing (NLP) and Computer Vision",
        "Learn Big Data tools: Spark, Hadoop",
        "Master cloud platforms: AWS SageMaker, Azure ML, GCP AI",
        "Secure internship at analytics/data science company",
        "Build strong portfolio with 8-10 advanced projects",
        "Create technical blog or YouTube channel to showcase expertise"
      ]
    });
  }

  // DOCTOR (MBBS) PATH
  else if (careerPath.id === "doctor") {
    if (currentClass === "10th") {
      roadmap.push({
        phase: "Class 10th (Current)",
        duration: "6 months",
        tasks: [
          "Focus on Science (Biology basics) and score 90%+",
          "Research about BiPC stream and medical career",
          "Watch educational videos about medical profession",
          "Decide on BiPC stream for intermediate"
        ]
      });
    }

    if (currentClass === "10th" || currentClass === "Intermediate") {
      roadmap.push({
        phase: "NEET Preparation (11th & 12th)",
        duration: "2 years",
        tasks: [
          "Choose BiPC stream and join reputed NEET coaching",
          "Focus intensely on Biology, Physics, and Chemistry",
          "Study NCERT textbooks thoroughly (most important)",
          "Solve previous 10 years NEET question papers",
          "Take weekly mock tests and analyze mistakes",
          "Maintain consistency: study 8-10 hours daily",
          "Target 600+ score out of 720 in NEET",
          "Score 90%+ in intermediate boards (important for some colleges)"
        ]
      });
    }

    roadmap.push({
      phase: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
      duration: "5.5 years (4.5 years course + 1 year internship)",
      tasks: [
        "Clear all professional exams (1st, 2nd, 3rd year) with good marks",
        "Develop strong clinical knowledge and practical skills",
        "Participate in medical camps and health awareness programs",
        "Gain hands-on experience during clinical rotations in hospitals",
        "Complete 1-year compulsory rotating internship",
        "Decide whether to practice or pursue specialization (MD/MS)",
        "Register with State Medical Council and get license to practice"
      ]
    });

    roadmap.push({
      phase: "Post-MBBS Options",
      duration: "Varies",
      tasks: [
        "Option 1: Start medical practice (clinic or hospital job)",
        "Option 2: Prepare for NEET PG for specialization (MD/MS)",
        "Option 3: Work as Medical Officer in government hospitals",
        "If pursuing specialization: Choose field (Cardiology, Ortho, Pediatrics, etc.)",
        "If PG: Complete 3-year MD/MS residency program",
        "Gain 5-10 years experience to become senior specialist",
        "Consider starting own clinic/hospital after gaining experience"
      ]
    });
  }

  // CHARTERED ACCOUNTANT PATH
  else if (careerPath.id === "chartered-accountant") {
    if (currentClass === "10th") {
      roadmap.push({
        phase: "Class 10th (Current)",
        duration: "6 months",
        tasks: [
          "Score well in Mathematics (80%+)",
          "Understand basics of commerce and accounting",
          "Research about CA career path and requirements",
          "Decide on Commerce/MEC stream for intermediate"
        ]
      });
    }

    if (currentClass === "10th" || currentClass === "Intermediate") {
      roadmap.push({
        phase: "Intermediate & CA Foundation",
        duration: "2 years",
        tasks: [
          "Choose MEC/CEC commerce stream",
          "Register for CA Foundation course after 10th or during intermediate",
          "Study Accounts, Business Laws, Economics, Mathematics",
          "Clear CA Foundation exam (4 papers)",
          "Score 60%+ in intermediate boards",
          "Join CA coaching classes for structured preparation"
        ]
      });
    }

    roadmap.push({
      phase: "CA Intermediate",
      duration: "1.5-2 years",
      tasks: [
        "Register for CA Intermediate after passing Foundation",
        "Study 8 subjects across 2 groups",
        "Complete 4 weeks Integrated Course on IT and Soft Skills (ICITSS)",
        "Clear both groups of CA Intermediate (attempt twice per year)",
        "Simultaneously pursue B.Com degree (for backup)",
        "Join article-ship training (3 years) after clearing Intermediate"
      ]
    });

    roadmap.push({
      phase: "CA Final & Article-ship",
      duration: "2.5-3 years",
      tasks: [
        "Complete 3 years of article-ship (practical training) under CA firm",
        "Gain experience in auditing, taxation, accounting",
        "Register for CA Final course (8 papers across 2 groups)",
        "Complete Advanced ICITSS and 4 weeks Management training",
        "Clear CA Final exam (very challenging - requires dedicated preparation)",
        "After clearing Final, apply for CA membership with ICAI",
        "Start career at Big 4 firms (Deloitte, EY, KPMG, PwC) or start practice"
      ]
    });
  }

  // BUSINESS ANALYST PATH
  else if (careerPath.id === "business-analyst") {
    roadmap.push({
      phase: "Education Foundation",
      duration: "3-4 years",
      tasks: [
        "Complete BBA, B.Com, or B.Tech degree",
        "Study Business, Economics, Statistics, and Management",
        "Learn Excel (advanced formulas, pivot tables, macros)",
        "Understand basics of databases and SQL",
        "Maintain good academic record (70%+ or 7+ CGPA)"
      ]
    });

    roadmap.push({
      phase: "Skill Development",
      duration: "1-2 years",
      tasks: [
        "Master SQL for data querying and analysis",
        "Learn data visualization tools: Tableau, Power BI, Excel dashboards",
        "Understand business processes and requirement gathering",
        "Learn basic Python for data analysis",
        "Study Agile/Scrum methodologies",
        "Complete online courses: Business Analysis, Data Analytics",
        "Build 3-5 analysis projects for portfolio"
      ]
    });

    roadmap.push({
      phase: "Getting Job Ready",
      duration: "6 months - 1 year",
      tasks: [
        "Create strong resume highlighting analytical skills and projects",
        "Build LinkedIn profile and network with BAs and recruiters",
        "Apply for Business Analyst internships",
        "Learn about specific domains: finance, e-commerce, healthcare",
        "Practice case studies and business problem-solving",
        "Prepare for BA interviews (SQL, Excel, case studies)",
        "Target entry-level BA roles at startups or consulting firms"
      ]
    });
  }

  // UI/UX DESIGNER PATH
  else if (careerPath.id === "uiux-designer") {
    roadmap.push({
      phase: "Foundation & Tools",
      duration: "6-12 months",
      tasks: [
        "Learn design fundamentals: color theory, typography, layout",
        "Master Figma (industry-standard tool for UI/UX)",
        "Learn Adobe XD, Photoshop, Illustrator",
        "Study UI design principles and best practices",
        "Understand user psychology and behavior",
        "Complete free courses: Google UX Design, Interaction Design Foundation"
      ]
    });

    roadmap.push({
      phase: "UX Research & Process",
      duration: "6 months",
      tasks: [
        "Learn user research methods (interviews, surveys, usability testing)",
        "Master wireframing and prototyping techniques",
        "Study information architecture and user flows",
        "Learn design thinking process",
        "Practice creating user personas and journey maps",
        "Build 5-8 design case studies for portfolio"
      ]
    });

    roadmap.push({
      phase: "Portfolio & Career",
      duration: "6-12 months",
      tasks: [
        "Build impressive portfolio website showcasing 8-10 projects",
        "Work on redesigning existing apps/websites (case studies)",
        "Learn basic HTML/CSS to understand developer constraints",
        "Create Dribbble and Behance profiles",
        "Apply for freelance projects on Upwork, Fiverr",
        "Network with designers on LinkedIn and Twitter",
        "Apply for UI/UX internships and junior designer roles",
        "Keep learning: follow design blogs, podcasts, YouTube channels"
      ]
    });
  }

  // GENERIC ROADMAP FOR OTHER PATHS
  else {
    roadmap.push({
      phase: "Education & Foundation",
      duration: "Varies",
      tasks: [
        "Complete relevant degree/certification for chosen field",
        "Build strong foundational knowledge",
        "Gain practical skills through projects and internships",
        "Network with professionals in the field"
      ]
    });

    roadmap.push({
      phase: "Skill Development",
      duration: "Varies",
      tasks: [
        "Master core skills required for the role",
        "Complete relevant online courses and certifications",
        "Build portfolio/resume showcasing your abilities",
        "Stay updated with industry trends"
      ]
    });

    roadmap.push({
      phase: "Career Launch",
      duration: "Varies",
      tasks: [
        "Apply for entry-level positions or internships",
        "Prepare well for interviews",
        "Continue learning and upgrading skills",
        "Build professional network"
      ]
    });
  }

  return roadmap;
}

// Generate skills based on career path
export function generateSkills(careerPath: CareerPath): Skill[] {
  const skills: Skill[] = [];

  if (careerPath.id === "software-engineer") {
    skills.push(
      {
        name: "Data Structures & Algorithms",
        category: "Core Programming",
        priority: "High",
        resources: ["LeetCode", "GeeksforGeeks", "Striver's DSA Sheet"]
      },
      {
        name: "Web Development (React, Node.js)",
        category: "Development",
        priority: "High",
        resources: ["freeCodeCamp", "The Odin Project", "Full Stack Open"]
      },
      {
        name: "Git & GitHub",
        category: "Tools",
        priority: "High",
        resources: ["GitHub Docs", "Git Tutorial - Atlassian"]
      },
      {
        name: "System Design",
        category: "Architecture",
        priority: "Medium",
        resources: ["System Design Primer", "Gaurav Sen YouTube"]
      },
      {
        name: "Database (SQL, MongoDB)",
        category: "Backend",
        priority: "Medium",
        resources: ["SQLBolt", "MongoDB University"]
      },
      {
        name: "Cloud (AWS/Azure/GCP)",
        category: "DevOps",
        priority: "Low",
        resources: ["AWS Free Tier", "Microsoft Learn"]
      }
    );
  } else if (careerPath.id === "data-scientist") {
    skills.push(
      {
        name: "Python Programming",
        category: "Programming",
        priority: "High",
        resources: ["Python.org", "Automate the Boring Stuff"]
      },
      {
        name: "Statistics & Mathematics",
        category: "Foundation",
        priority: "High",
        resources: ["Khan Academy", "StatQuest YouTube"]
      },
      {
        name: "Machine Learning",
        category: "Core ML",
        priority: "High",
        resources: ["Andrew Ng Course", "Fast.ai"]
      },
      {
        name: "Data Analysis (Pandas, NumPy)",
        category: "Tools",
        priority: "High",
        resources: ["Pandas Documentation", "Kaggle Learn"]
      },
      {
        name: "Deep Learning (TensorFlow/PyTorch)",
        category: "Advanced ML",
        priority: "Medium",
        resources: ["TensorFlow Tutorial", "PyTorch Tutorials"]
      },
      {
        name: "SQL & Big Data",
        category: "Data Engineering",
        priority: "Medium",
        resources: ["Mode SQL Tutorial", "Big Data Fundamentals"]
      }
    );
  } else if (careerPath.id === "cloud-architect") {
    skills.push(
      {
        name: "AWS/Azure/GCP Cloud Platforms",
        category: "Cloud Computing",
        priority: "High",
        resources: ["AWS Training", "Azure Learn", "GCP Training"]
      },
      {
        name: "Networking & Security",
        category: "Infrastructure",
        priority: "High",
        resources: ["Cloud Security Alliance", "AWS Security"]
      },
      {
        name: "Infrastructure as Code (Terraform)",
        category: "DevOps",
        priority: "Medium",
        resources: ["Terraform Docs", "HashiCorp Learn"]
      },
      {
        name: "Docker & Kubernetes",
        category: "Containerization",
        priority: "Medium",
        resources: ["Docker Docs", "Kubernetes.io"]
      }
    );
  } else if (careerPath.id === "doctor") {
    skills.push(
      {
        name: "Medical Knowledge (Anatomy, Physiology)",
        category: "Core Medical",
        priority: "High",
        resources: ["NCERT Biology", "Gray's Anatomy"]
      },
      {
        name: "Clinical Skills & Diagnosis",
        category: "Practical",
        priority: "High",
        resources: ["Clinical Practice", "Hospital Rotations"]
      },
      {
        name: "Patient Communication",
        category: "Soft Skills",
        priority: "Medium",
        resources: ["Medical Ethics", "Communication Workshops"]
      }
    );
  } else if (careerPath.id === "pharmacist") {
    skills.push(
      {
        name: "Pharmaceutical Chemistry",
        category: "Core Pharma",
        priority: "High",
        resources: ["Pharmacy Textbooks", "Drug Database"]
      },
      {
        name: "Pharmacology & Drug Interactions",
        category: "Core Pharma",
        priority: "High",
        resources: ["Pharmacology Books", "Drug.com"]
      }
    );
  } else if (careerPath.id === "chartered-accountant") {
    skills.push(
      {
        name: "Accounting & Financial Reporting",
        category: "Core CA",
        priority: "High",
        resources: ["ICAI Study Materials", "CA Coaching"]
      },
      {
        name: "Taxation (Income Tax, GST)",
        category: "Taxation",
        priority: "High",
        resources: ["Income Tax Act", "GST Portal"]
      },
      {
        name: "Auditing & Assurance",
        category: "Audit",
        priority: "High",
        resources: ["Standards on Auditing", "ICAI Resources"]
      },
      {
        name: "Business Laws & Ethics",
        category: "Legal",
        priority: "Medium",
        resources: ["Companies Act", "Business Law Books"]
      },
      {
        name: "Excel & Accounting Software (Tally)",
        category: "Tools",
        priority: "Medium",
        resources: ["Excel Tutorials", "Tally Course"]
      }
    );
  } else if (careerPath.id === "business-analyst") {
    skills.push(
      {
        name: "SQL & Data Querying",
        category: "Data Analysis",
        priority: "High",
        resources: ["SQLBolt", "Mode SQL Tutorial"]
      },
      {
        name: "Excel (Advanced)",
        category: "Tools",
        priority: "High",
        resources: ["Excel Formulas", "Pivot Tables Tutorial"]
      },
      {
        name: "Data Visualization (Tableau, Power BI)",
        category: "Analytics",
        priority: "High",
        resources: ["Tableau Public", "Power BI Tutorial"]
      },
      {
        name: "Business Process Analysis",
        category: "Business",
        priority: "Medium",
        resources: ["BABOK Guide", "Business Analysis Courses"]
      },
      {
        name: "Agile & Scrum Methodologies",
        category: "Project Management",
        priority: "Medium",
        resources: ["Scrum.org", "Agile Alliance"]
      },
      {
        name: "Python for Data Analysis",
        category: "Programming",
        priority: "Low",
        resources: ["Python Pandas", "Data Analysis with Python"]
      }
    );
  } else if (careerPath.id === "uiux-designer") {
    skills.push(
      {
        name: "Figma/Adobe XD",
        category: "Design Tools",
        priority: "High",
        resources: ["Figma Tutorial", "Adobe XD Basics"]
      },
      {
        name: "User Research",
        category: "UX",
        priority: "High",
        resources: ["Nielsen Norman Group", "UX Research Basics"]
      },
      {
        name: "Wireframing & Prototyping",
        category: "Design Process",
        priority: "High",
        resources: ["Wireframe.cc", "InVision Learn"]
      },
      {
        name: "UI Design Principles",
        category: "Visual Design",
        priority: "Medium",
        resources: ["Refactoring UI", "Material Design"]
      },
      {
        name: "HTML/CSS Basics",
        category: "Frontend",
        priority: "Low",
        resources: ["MDN Web Docs", "CSS-Tricks"]
      }
    );
  } else if (careerPath.id === "graphic-designer") {
    skills.push(
      {
        name: "Adobe Creative Suite (Photoshop, Illustrator)",
        category: "Design Tools",
        priority: "High",
        resources: ["Adobe Tutorials", "YouTube Design Channels"]
      },
      {
        name: "Typography & Color Theory",
        category: "Design Fundamentals",
        priority: "High",
        resources: ["Canva Design School", "Typography.com"]
      },
      {
        name: "Branding & Logo Design",
        category: "Branding",
        priority: "Medium",
        resources: ["Logo Design Love", "Brand Identity Basics"]
      }
    );
  } else if (careerPath.id === "teacher") {
    skills.push(
      {
        name: "Subject Matter Expertise",
        category: "Academic",
        priority: "High",
        resources: ["Subject Textbooks", "NCERT Resources"]
      },
      {
        name: "Teaching Methodologies",
        category: "Pedagogy",
        priority: "High",
        resources: ["B.Ed Curriculum", "Teaching Workshops"]
      },
      {
        name: "Classroom Management",
        category: "Management",
        priority: "Medium",
        resources: ["Teaching Guides", "Education Blogs"]
      }
    );
  } else if (careerPath.id === "sports-professional") {
    skills.push(
      {
        name: "Sport-Specific Training",
        category: "Athletic Skills",
        priority: "High",
        resources: ["Professional Coach", "Training Programs"]
      },
      {
        name: "Fitness & Nutrition",
        category: "Health",
        priority: "High",
        resources: ["Sports Nutrition", "Fitness Certification"]
      },
      {
        name: "Coaching & Leadership",
        category: "Coaching",
        priority: "Medium",
        resources: ["Coaching Certifications", "Leadership Courses"]
      }
    );
  }

  // Default skills if no specific path matches
  if (skills.length === 0) {
    skills.push(
      {
        name: "Core Subject Knowledge",
        category: "Foundation",
        priority: "High",
        resources: ["Relevant Textbooks", "Online Courses"]
      },
      {
        name: "Communication Skills",
        category: "Soft Skills",
        priority: "Medium",
        resources: ["Communication Workshops", "Public Speaking"]
      },
      {
        name: "Time Management",
        category: "Soft Skills",
        priority: "Medium",
        resources: ["Productivity Books", "Time Management Apps"]
      }
    );
  }

  return skills;
}

// Generate daily plan based on career path and education level
export function generateDailyPlan(careerPath: CareerPath, profile: StudentProfile): DailyTask[] {
  const tasks: DailyTask[] = [];
  const currentClass = profile.currentClass;

  if (careerPath.id === "software-engineer") {
    if (currentClass === "10th") {
      tasks.push(
        {
          id: "academics",
          task: "Complete school homework and revise today's lessons",
          duration: "2 hours",
          completed: false,
          category: "Academics"
        },
        {
          id: "math-science",
          task: "Practice Math and Science problems (focus on weak areas)",
          duration: "1 hour",
          completed: false,
          category: "Academics"
        },
        {
          id: "coding-basics",
          task: "Learn basic coding concepts on Code.org or Scratch",
          duration: "30 minutes",
          completed: false,
          category: "Coding"
        },
        {
          id: "typing-practice",
          task: "Practice typing to improve speed (typing.com)",
          duration: "15 minutes",
          completed: false,
          category: "Computer Skills"
        }
      );
    } else if (currentClass === "Intermediate") {
      tasks.push(
        {
          id: "academics",
          task: "Study and complete assignments for Physics, Chemistry, Math",
          duration: "2-3 hours",
          completed: false,
          category: "Academics"
        },
        {
          id: "python-practice",
          task: "Learn Python basics - practice variables, loops, functions",
          duration: "1 hour",
          completed: false,
          category: "Coding"
        },
        {
          id: "dsa-easy",
          task: "Solve 1-2 easy coding problems on HackerRank",
          duration: "45 minutes",
          completed: false,
          category: "Problem Solving"
        },
        {
          id: "jee-prep",
          task: "Solve JEE practice questions (if preparing for engineering)",
          duration: "1 hour",
          completed: false,
          category: "Entrance Exam"
        }
      );
    } else if (currentClass === "B.Tech") {
      tasks.push(
        {
          id: "dsa-practice",
          task: "Solve 2-3 DSA problems (mix of easy, medium, hard)",
          duration: "1.5-2 hours",
          completed: false,
          category: "Coding"
        },
        {
          id: "theory-study",
          task: "Study one CS concept (OOP, System Design, Databases, etc.)",
          duration: "45 minutes",
          completed: false,
          category: "Learning"
        },
        {
          id: "project-work",
          task: "Work on current project - add feature or fix bugs",
          duration: "1-1.5 hours",
          completed: false,
          category: "Project"
        },
        {
          id: "revision",
          task: "Revise previous coding topics and review notes",
          duration: "30 minutes",
          completed: false,
          category: "Revision"
        },
        {
          id: "git-commit",
          task: "Push today's code to GitHub with proper commit message",
          duration: "10 minutes",
          completed: false,
          category: "Version Control"
        }
      );
    } else {
      tasks.push(
        {
          id: "dsa-practice",
          task: "Solve 3-4 DSA problems daily",
          duration: "2 hours",
          completed: false,
          category: "Coding"
        },
        {
          id: "project-work",
          task: "Build/improve projects for portfolio",
          duration: "2 hours",
          completed: false,
          category: "Project"
        },
        {
          id: "learning",
          task: "Learn new technology or framework",
          duration: "1 hour",
          completed: false,
          category: "Learning"
        }
      );
    }
  } else if (careerPath.id === "data-scientist") {
    if (currentClass === "10th" || currentClass === "Intermediate") {
      tasks.push(
        {
          id: "math-foundation",
          task: "Study Mathematics - Statistics, Algebra, Probability",
          duration: "1.5 hours",
          completed: false,
          category: "Foundation"
        },
        {
          id: "academics",
          task: "Complete school/college assignments and study",
          duration: "2 hours",
          completed: false,
          category: "Academics"
        },
        {
          id: "python-basics",
          task: "Learn Python basics - practice coding exercises",
          duration: "45 minutes",
          completed: false,
          category: "Coding"
        }
      );
    } else {
      tasks.push(
        {
          id: "math-stats",
          task: "Study Statistics/Math concepts - one topic per day",
          duration: "1 hour",
          completed: false,
          category: "Foundation"
        },
        {
          id: "python-ml",
          task: "Practice Python/ML coding - implement algorithms",
          duration: "1.5 hours",
          completed: false,
          category: "Coding"
        },
        {
          id: "kaggle",
          task: "Work on Kaggle competition or analyze dataset",
          duration: "1 hour",
          completed: false,
          category: "Practice"
        },
        {
          id: "reading",
          task: "Read ML research paper, article, or documentation",
          duration: "30 minutes",
          completed: false,
          category: "Learning"
        },
        {
          id: "project-work",
          task: "Work on ML project - data cleaning, feature engineering, modeling",
          duration: "1 hour",
          completed: false,
          category: "Project"
        }
      );
    }
  } else if (careerPath.id === "doctor") {
    if (currentClass === "10th" || currentClass === "Intermediate") {
      tasks.push(
        {
          id: "neet-prep",
          task: "Study NEET syllabus - Biology (2 hours), Physics (1 hour), Chemistry (1 hour)",
          duration: "4 hours",
          completed: false,
          category: "NEET Preparation"
        },
        {
          id: "ncert",
          task: "Read and make notes from NCERT textbooks",
          duration: "1.5 hours",
          completed: false,
          category: "Foundation"
        },
        {
          id: "mock-test",
          task: "Solve previous year NEET questions or take mock test",
          duration: "1 hour",
          completed: false,
          category: "Practice"
        },
        {
          id: "revision",
          task: "Revise concepts learned in the past week",
          duration: "45 minutes",
          completed: false,
          category: "Revision"
        }
      );
    } else {
      tasks.push(
        {
          id: "medical-study",
          task: "Study medical subjects - Anatomy, Physiology, Pathology",
          duration: "3-4 hours",
          completed: false,
          category: "Medical Studies"
        },
        {
          id: "clinical-practice",
          task: "Attend clinical rounds and practice patient interaction",
          duration: "2-3 hours",
          completed: false,
          category: "Clinical"
        },
        {
          id: "revision",
          task: "Revise diagrams, notes, and case studies",
          duration: "1 hour",
          completed: false,
          category: "Revision"
        }
      );
    }
  } else if (careerPath.id === "chartered-accountant") {
    tasks.push(
      {
        id: "ca-study",
        task: "Study CA subjects - Accounts, Taxation, Audit, Law (focus on weak areas)",
        duration: "3-4 hours",
        completed: false,
        category: "CA Studies"
      },
      {
        id: "practice-problems",
        task: "Solve CA practice problems and previous year questions",
        duration: "2 hours",
        completed: false,
        category: "Practice"
      },
      {
        id: "revision",
        task: "Revise important concepts and formulas",
        duration: "1 hour",
        completed: false,
        category: "Revision"
      },
      {
        id: "practical",
        task: "Work on article-ship tasks (if enrolled) or Tally practice",
        duration: "1-2 hours",
        completed: false,
        category: "Practical"
      }
    );
  } else if (careerPath.id === "business-analyst") {
    tasks.push(
      {
        id: "sql-practice",
        task: "Practice SQL queries - joins, subqueries, window functions",
        duration: "1 hour",
        completed: false,
        category: "Data Skills"
      },
      {
        id: "excel-tableau",
        task: "Learn Excel/Tableau features or create data visualizations",
        duration: "1 hour",
        completed: false,
        category: "Tools"
      },
      {
        id: "case-study",
        task: "Work on business case study or analysis project",
        duration: "1.5 hours",
        completed: false,
        category: "Practice"
      },
      {
        id: "learning",
        task: "Learn about business processes, domain knowledge",
        duration: "45 minutes",
        completed: false,
        category: "Learning"
      }
    );
  } else if (careerPath.id === "uiux-designer") {
    tasks.push(
      {
        id: "design-practice",
        task: "Practice UI design on Figma - create screens or components",
        duration: "2 hours",
        completed: false,
        category: "Design"
      },
      {
        id: "case-study",
        task: "Work on design case study project - research, wireframe, prototype",
        duration: "1.5 hours",
        completed: false,
        category: "Project"
      },
      {
        id: "learning",
        task: "Study design principles, watch UI/UX tutorials",
        duration: "45 minutes",
        completed: false,
        category: "Learning"
      },
      {
        id: "inspiration",
        task: "Browse Dribbble/Behance for design inspiration, analyze good designs",
        duration: "30 minutes",
        completed: false,
        category: "Research"
      }
    );
  } else {
    // Generic daily tasks
    tasks.push(
      {
        id: "skill-practice",
        task: "Practice core skills relevant to your career path",
        duration: "2 hours",
        completed: false,
        category: "Practice"
      },
      {
        id: "learning",
        task: "Learn new concepts through courses or tutorials",
        duration: "1 hour",
        completed: false,
        category: "Learning"
      },
      {
        id: "project-work",
        task: "Work on personal projects or portfolio",
        duration: "1 hour",
        completed: false,
        category: "Project"
      },
      {
        id: "revision",
        task: "Revise and strengthen existing knowledge",
        duration: "30 minutes",
        completed: false,
        category: "Revision"
      }
    );
  }

  return tasks;
}

// Generate tips based on career path and student profile
export function generateTips(careerPath: CareerPath, profile: StudentProfile): string[] {
  const tips: string[] = [];

  // Common tips for all paths
  const commonTips = [
    "🎯 Consistency is key - dedicate time daily for skill development",
    "📚 Focus on understanding concepts deeply, not just memorizing",
    "⏰ Time management: Balance academics with skill-building effectively",
    "📈 Track your progress regularly and celebrate small wins",
    "💡 Learn from failures - they are stepping stones to success"
  ];

  if (careerPath.id === "software-engineer") {
    tips.push(
      "👨‍💻 Aim to solve 500+ LeetCode problems before placements - start early!",
      "🏗️ Build at least 5-7 full-stack projects to showcase in interviews",
      "🎓 Contribute to open-source projects to strengthen your GitHub profile",
      "💼 Start building LinkedIn presence from 2nd year - post your learnings",
      "🚀 Don't just watch tutorials - code along and build projects",
      "🔥 Master one tech stack completely rather than learning everything superficially",
      "🤝 Network with seniors, attend tech meetups, join coding communities",
      "📝 Write technical blogs about what you learn - it helps retention and builds brand",
      "⚡ Focus on DSA in 3rd year - this is what gets you placed in top companies",
      "🎯 Quality over quantity in projects - 3 great projects > 10 mediocre ones"
    );
  } else if (careerPath.id === "data-scientist") {
    tips.push(
      "📊 Participate actively in Kaggle competitions - aim for at least 5 competitions",
      "📖 Read 2-3 ML research papers per month to stay updated with latest techniques",
      "🧮 Strong math foundation is crucial - spend extra time on statistics and linear algebra",
      "💻 Build a portfolio of 8-10 diverse projects (classification, regression, NLP, CV)",
      "📝 Document your projects well - explain your thought process and approach",
      "🎓 Complete Andrew Ng's ML course first - it's the best foundation",
      "🔍 Learn to tell stories with data - visualization and communication skills matter",
      "🌐 Deploy your ML models using Flask/FastAPI - practical deployment experience counts",
      "📚 Follow ML researchers on Twitter/LinkedIn to stay updated with industry trends"
    );
  } else if (careerPath.id === "cloud-architect") {
    tips.push(
      "☁️ Get hands-on with AWS/Azure/GCP free tier - practical experience is crucial",
      "🎓 Complete cloud certifications (AWS Solutions Architect, Azure Administrator)",
      "🔒 Learn security best practices from day one - security is paramount in cloud",
      "💰 Understand cloud cost optimization - companies value this skill highly",
      "🏗️ Build real projects and deploy them on cloud platforms",
      "📚 Stay updated with new cloud services - cloud platforms evolve rapidly"
    );
  } else if (careerPath.id === "doctor") {
    tips.push(
      "📖 NCERT textbooks are your bible for NEET - read them multiple times thoroughly",
      "🎯 Consistency in preparation is more important than long study hours occasionally",
      "✅ Solve at least 10 years of NEET previous papers - pattern recognition is key",
      "🧪 Focus heavily on Biology - it carries the most weightage (50%) in NEET",
      "📝 Make short notes for quick revision before exam - you can't re-read everything",
      "🤝 Join a good coaching institute - structured preparation makes a huge difference",
      "💪 Stay physically and mentally healthy - NEET prep is a marathon, not a sprint",
      "🎓 Target 600+ in NEET to get into good government medical colleges",
      "⚡ Master NCERT first, then move to reference books - don't skip basics",
      "🔄 Regular revision is crucial - revise what you studied every week"
    );
  } else if (careerPath.id === "chartered-accountant") {
    tips.push(
      "📚 CA is a tough journey - mental strength and persistence are your biggest assets",
      "✍️ Practice writing answers in exam format - presentation matters in CA exams",
      "📖 ICAI study material is sufficient - don't buy too many reference books",
      "⏰ Start preparation early for each attempt - last minute prep doesn't work",
      "🎯 Don't skip article-ship work - practical experience helps in exams too",
      "💡 Join a reputed CA firm for article-ship - learning quality matters",
      "🤝 Form study groups with serious CA students - peer learning is effective",
      "📊 Master Tally and Excel during article-ship - these skills are highly valued",
      "🔄 Don't give up after failure - many successful CAs cleared in 2nd or 3rd attempt",
      "💰 CA qualification opens doors to ₹20+ LPA jobs and unlimited practice income"
    );
  } else if (careerPath.id === "business-analyst") {
    tips.push(
      "📊 Master SQL deeply - it's the most important skill for Business Analysts",
      "📈 Learn to create impactful visualizations - data storytelling is crucial",
      "💼 Understand business processes in different domains (finance, retail, healthcare)",
      "🎯 Practice solving case studies - BA interviews are heavy on case-based questions",
      "🔍 Develop analytical thinking - always question 'why' behind data patterns",
      "🤝 Improve communication skills - you'll bridge business and tech teams",
      "📚 Learn basics of Python for data analysis - it's becoming increasingly important",
      "🏢 Target internships at consulting firms or product companies for best learning"
    );
  } else if (careerPath.id === "uiux-designer") {
    tips.push(
      "🎨 Build a strong portfolio - it matters more than your degree in design",
      "👥 Always design for users, not for yourself - empathy is key",
      "📱 Study apps you use daily - analyze what makes their UX good or bad",
      "🖼️ Follow top designers on Dribbble, Behance - learn from the best",
      "✏️ Practice daily design challenges (Daily UI) - consistency builds skill",
      "🧠 Learn design thinking process - it's how professionals approach problems",
      "💬 Learn to accept feedback gracefully - iteration makes designs better",
      "🔍 Study color theory, typography, layout principles - fundamentals matter",
      "💻 Learn basic HTML/CSS - understanding developer constraints helps",
      "📝 Document your design process in case studies - employers want to see your thinking"
    );
  } else if (careerPath.id === "teacher") {
    tips.push(
      "📚 Master your subject deeply - students can tell if you lack confidence",
      "💡 Make learning fun and interactive - boring lectures don't work anymore",
      "🤝 Build rapport with students - they learn better when they respect you",
      "📝 Pursue B.Ed degree - it's mandatory for teaching in most schools",
      "🎓 Consider specializing in a subject - subject experts earn more",
      "💻 Learn digital teaching tools - online education is the future"
    );
  } else if (careerPath.id === "sports-professional") {
    tips.push(
      "💪 Dedicate yourself fully - sports requires extreme discipline and sacrifice",
      "🏃 Train consistently - champions are made in daily practice, not just competitions",
      "🥗 Nutrition is 50% of success - take it as seriously as training",
      "🎯 Set specific, measurable goals - track your progress regularly",
      "🏆 Participate in maximum competitions - exposure builds experience",
      "🤕 Take injuries seriously - don't compromise long-term health for short-term gains",
      "📚 Have a backup plan - get a degree or certification alongside sports"
    );
  }

  // Add common tips
  tips.push(...commonTips);

  // Education level specific tips
  if (profile.currentClass === "10th") {
    tips.push(
      "📘 10th boards are important - aim for 85%+ for good stream options",
      "🔮 Research career options thoroughly before choosing stream",
      "⏰ Start early - small daily efforts compound over years"
    );
  } else if (profile.currentClass === "Intermediate") {
    tips.push(
      "📖 Intermediate marks matter for college admissions - target 90%+",
      "🎯 Focus on entrance exam preparation (JEE/NEET/etc.) if applicable",
      "💡 Use these 2 years to build foundational skills for your career"
    );
  } else if (profile.currentClass === "B.Tech") {
    tips.push(
      "🎓 CGPA matters - don't let it drop below 7.5 for good placement opportunities",
      "🏢 Start applying for internships from 2nd year itself",
      "📱 Build strong LinkedIn profile - many opportunities come from networking",
      "💼 Placements happen in 4th year - start preparing from 3rd year itself"
    );
  }

  // Career goal specific tips
  if (profile.careerGoal === "high-salary") {
    tips.push(
      "💰 Target product-based companies - they pay the highest salaries",
      "🏆 Build skills that are in high demand - AI/ML, Cloud, Full-Stack Development",
      "📈 Don't job-hop too frequently - 2-3 years in a good company builds strong foundation"
    );
  } else if (profile.careerGoal === "entrepreneurship") {
    tips.push(
      "🚀 Start building projects and products early - entrepreneurship needs practice",
      "💡 Solve real problems - talk to people and understand their pain points",
      "🤝 Network extensively - your network is your net worth in business",
      "💼 Gain work experience first (2-3 years) - it helps in running business better"
    );
  } else if (profile.careerGoal === "research") {
    tips.push(
      "📚 Focus on fundamentals and theory - research requires deep understanding",
      "🎓 Plan for higher studies (MS/PhD) - research careers need advanced degrees",
      "📝 Start reading research papers early - understand how research is done",
      "🔬 Try to publish papers during undergrad - builds strong research profile"
    );
  }

  return tips;
}
