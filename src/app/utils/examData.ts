export interface ExamInfo {
  id: string;
  name: string;
  fullName: string;
  description: string;
  eligibility: string[];
  examPattern: {
    totalMarks: string;
    duration: string;
    sections: string[];
    type: string;
  };
  syllabus: {
    subject: string;
    topics: string[];
  }[];
  preparationTips: string[];
  importantDates: string;
  recommendedBooks: {
    subject: string;
    books: string[];
  }[];
  cutoffs: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Very Hard";
}

export const examDatabase: Record<string, ExamInfo> = {
  "jee-main": {
    id: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination - Main",
    description: "National level entrance exam for admission to NITs, IIITs, CFTIs and engineering programs",
    eligibility: [
      "12th pass or appearing with Physics, Chemistry, Mathematics",
      "No age limit (removed from 2021)",
      "Maximum 2 attempts per year allowed"
    ],
    examPattern: {
      totalMarks: "300 (100 each for Physics, Chemistry, Maths)",
      duration: "3 hours",
      sections: ["Physics (20+5 questions)", "Chemistry (20+5 questions)", "Mathematics (20+5 questions)"],
      type: "Online CBT (Computer Based Test)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: [
          "Mechanics - Laws of Motion, Work Energy Power, Rotational Motion",
          "Electrostatics and Current Electricity",
          "Magnetism and Electromagnetic Induction",
          "Optics - Ray and Wave Optics",
          "Modern Physics - Atoms, Nuclei, Semiconductors",
          "Thermodynamics and Kinetic Theory",
          "Waves and Sound",
          "Units and Measurements, Kinematics"
        ]
      },
      {
        subject: "Chemistry",
        topics: [
          "Physical Chemistry - Mole Concept, Atomic Structure, Chemical Bonding",
          "Thermodynamics, Chemical Equilibrium, Ionic Equilibrium",
          "Electrochemistry, Chemical Kinetics",
          "Organic Chemistry - GOC, Isomerism, Hydrocarbons",
          "Alcohols, Phenols, Ethers, Aldehydes, Ketones",
          "Carboxylic Acids and Derivatives",
          "Inorganic Chemistry - Periodic Table, Chemical Bonding",
          "p-block, d-block, f-block elements, Coordination Compounds"
        ]
      },
      {
        subject: "Mathematics",
        topics: [
          "Algebra - Complex Numbers, Quadratic Equations, Sequences and Series",
          "Matrices and Determinants, Permutations and Combinations",
          "Binomial Theorem, Probability",
          "Coordinate Geometry - Straight Lines, Circles, Parabola, Ellipse, Hyperbola",
          "Calculus - Limits, Continuity, Differentiation, Applications of Derivatives",
          "Integration and Applications, Differential Equations",
          "Vector Algebra and 3D Geometry",
          "Trigonometry and Inverse Trigonometric Functions"
        ]
      }
    ],
    preparationTips: [
      "Start with NCERT textbooks - 80% questions come from NCERT concepts",
      "Practice previous 10 years JEE Main papers minimum",
      "Focus on weak areas - identify and work on them daily",
      "Take at least 50 mock tests before the actual exam",
      "Time management is crucial - solve questions within time limit",
      "Mathematics requires maximum practice - solve 20+ problems daily",
      "Physical Chemistry needs numerical practice like Physics",
      "Revise important formulas and reactions daily",
      "Don't skip NCERT examples and exercise problems",
      "Join test series for regular assessment"
    ],
    importantDates: "Usually held in January and April every year. Registration starts 2 months before exam.",
    recommendedBooks: [
      {
        subject: "Physics",
        books: [
          "NCERT Physics Class 11 & 12 (Must)",
          "Concepts of Physics by H.C. Verma (Vol 1 & 2)",
          "Problems in Physics by DC Pandey",
          "Understanding Physics by DC Pandey"
        ]
      },
      {
        subject: "Chemistry",
        books: [
          "NCERT Chemistry Class 11 & 12 (Must)",
          "Physical Chemistry by OP Tandon",
          "Organic Chemistry by Morrison & Boyd",
          "Concise Inorganic Chemistry by JD Lee"
        ]
      },
      {
        subject: "Mathematics",
        books: [
          "NCERT Mathematics Class 11 & 12 (Must)",
          "Cengage Mathematics Series",
          "Objective Mathematics by RD Sharma",
          "Problems in Calculus by IA Maron"
        ]
      }
    ],
    cutoffs: "General category: 89-90 percentile for NITs, 95+ for top NITs, 99.5+ for IIITs",
    difficulty: "Very Hard"
  },
  "jee-advanced": {
    id: "jee-advanced",
    name: "JEE Advanced",
    fullName: "Joint Entrance Examination - Advanced",
    description: "National level entrance exam for admission to IITs (23 IITs across India)",
    eligibility: [
      "Must qualify JEE Main with top 2.5 lakh ranks",
      "Maximum 2 consecutive attempts allowed",
      "Must have 75% in 12th boards (65% for reserved categories)"
    ],
    examPattern: {
      totalMarks: "360 (2 papers of 180 marks each)",
      duration: "3 hours per paper (Total 6 hours)",
      sections: ["Paper 1: Physics, Chemistry, Mathematics", "Paper 2: Physics, Chemistry, Mathematics"],
      type: "Online CBT (Computer Based Test)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: [
          "Advanced Mechanics - Rotational Dynamics, SHM",
          "Thermodynamics and Statistical Mechanics",
          "Electrodynamics - Advanced EM Theory",
          "Optics - Wave Nature, Interference, Diffraction",
          "Modern Physics - Quantum Mechanics Basics, Nuclear Physics"
        ]
      },
      {
        subject: "Chemistry",
        topics: [
          "Advanced Physical Chemistry - Thermodynamics, Equilibrium",
          "Advanced Organic - Reaction Mechanisms, Spectroscopy",
          "Inorganic - Coordination Chemistry, Metallurgy"
        ]
      },
      {
        subject: "Mathematics",
        topics: [
          "Advanced Calculus - Limits, Derivatives, Integration",
          "Coordinate Geometry - Conic Sections",
          "Algebra - Complex Numbers, Matrices",
          "Vector and 3D Geometry"
        ]
      }
    ],
    preparationTips: [
      "JEE Advanced is much tougher than JEE Main - needs conceptual clarity",
      "Practice multi-concept problems that combine 2-3 topics",
      "Solve previous 15 years IIT-JEE and JEE Advanced papers",
      "Take at least 30 full-length mock tests",
      "Focus on speed and accuracy - negative marking is heavy",
      "Master problem-solving techniques, not just formulas",
      "Join coaching test series specifically for JEE Advanced",
      "Study from standard books, don't rely only on NCERT"
    ],
    importantDates: "Usually held in May, after JEE Main results. Counseling starts in June.",
    recommendedBooks: [
      {
        subject: "All Subjects",
        books: [
          "Previous 15 years JEE Advanced papers",
          "Coaching module materials (Allen, Resonance, FIITJEE)",
          "Problems in Physics by I.E. Irodov",
          "Advanced Problems in Organic Chemistry by MS Chauhan"
        ]
      }
    ],
    cutoffs: "Varies by category - General: 10-15%, OBC: 7-10%, SC/ST: 3-5% of total marks",
    difficulty: "Very Hard"
  },
  "neet": {
    id: "neet",
    name: "NEET UG",
    fullName: "National Eligibility cum Entrance Test (Undergraduate)",
    description: "National level entrance exam for MBBS, BDS, AYUSH and other medical programs in India",
    eligibility: [
      "12th pass or appearing with Physics, Chemistry, Biology",
      "Minimum 50% in PCB (40% for reserved categories)",
      "Minimum age: 17 years, No upper age limit"
    ],
    examPattern: {
      totalMarks: "720 (180 questions x 4 marks each)",
      duration: "3 hours 20 minutes",
      sections: ["Physics (50 questions)", "Chemistry (50 questions)", "Biology (100 questions - 50 Botany + 50 Zoology)"],
      type: "Offline Pen-Paper based (OMR)"
    },
    syllabus: [
      {
        subject: "Physics",
        topics: [
          "Mechanics - Kinematics, Laws of Motion, Work-Energy-Power",
          "Electrostatics and Current Electricity",
          "Magnetism and Electromagnetic Induction",
          "Optics and Wave Optics",
          "Modern Physics - Atoms, Nuclei",
          "Thermodynamics",
          "Oscillations and Waves"
        ]
      },
      {
        subject: "Chemistry",
        topics: [
          "Physical Chemistry - Mole Concept, Atomic Structure, States of Matter",
          "Chemical Bonding, Thermodynamics, Equilibrium",
          "Electrochemistry, Chemical Kinetics, Surface Chemistry",
          "Organic Chemistry - Basic Principles, Hydrocarbons",
          "Compounds containing Oxygen, Nitrogen",
          "Biomolecules, Polymers, Chemistry in Everyday Life",
          "Inorganic Chemistry - Periodic Table, p-block, d-block, f-block",
          "Coordination Compounds, Metallurgy"
        ]
      },
      {
        subject: "Biology",
        topics: [
          "Botany: Diversity of Living Organisms, Plant Physiology",
          "Cell Biology, Genetics and Evolution",
          "Reproduction, Ecology and Environment",
          "Zoology: Human Physiology - Digestion, Breathing, Circulation",
          "Excretion, Locomotion, Neural Control",
          "Chemical Coordination, Reproduction",
          "Human Health and Disease, Biotechnology"
        ]
      }
    ],
    preparationTips: [
      "NCERT is the BIBLE for NEET - read line by line, including examples",
      "Biology carries 50% weightage - master it thoroughly",
      "Practice diagrams - many questions come from NCERT diagrams",
      "Solve previous 10 years NEET papers (AIPMT + NEET)",
      "Take at least 100 mock tests before exam",
      "Biology needs memorization - revise 3 times minimum",
      "Physics and Chemistry need numerical practice",
      "Time management is crucial - 45 seconds per question",
      "Don't attempt if not 100% sure - negative marking is -1",
      "Focus on high-weightage topics first"
    ],
    importantDates: "Usually held in May every year. Registration starts in December-January.",
    recommendedBooks: [
      {
        subject: "Biology",
        books: [
          "NCERT Biology Class 11 & 12 (Read 3-4 times minimum)",
          "Trueman's Biology Vol 1 & 2",
          "Objective Biology by Dinesh",
          "GRB Bathla's Publication for practice"
        ]
      },
      {
        subject: "Physics",
        books: [
          "NCERT Physics Class 11 & 12",
          "DC Pandey Objective Physics",
          "NEET Physics by MTG"
        ]
      },
      {
        subject: "Chemistry",
        books: [
          "NCERT Chemistry Class 11 & 12",
          "Physical Chemistry by OP Tandon",
          "Objective Chemistry by Dinesh",
          "MTG NEET Chemistry"
        ]
      }
    ],
    cutoffs: "600+ for government medical colleges (General), 550+ for private colleges. Top AIIMS needs 680+",
    difficulty: "Very Hard"
  },
  "gate": {
    id: "gate",
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering",
    description: "National level exam for admission to ME/MTech programs and PSU recruitment",
    eligibility: [
      "BTech final year students or graduates",
      "No age limit",
      "Valid for 3 years"
    ],
    examPattern: {
      totalMarks: "100 marks",
      duration: "3 hours",
      sections: ["General Aptitude (15 marks)", "Technical Subject (85 marks)"],
      type: "Online CBT"
    },
    syllabus: [
      {
        subject: "Computer Science",
        topics: [
          "Programming and Data Structures",
          "Algorithms - Sorting, Searching, Graph Algorithms",
          "Theory of Computation",
          "Computer Organization and Architecture",
          "Operating Systems",
          "Databases - SQL, Normalization, Transactions",
          "Computer Networks",
          "Digital Logic",
          "Compiler Design"
        ]
      },
      {
        subject: "Electronics",
        topics: [
          "Network Theory",
          "Electronic Devices and Circuits",
          "Analog and Digital Circuits",
          "Signals and Systems",
          "Control Systems",
          "Communications",
          "Electromagnetics"
        ]
      },
      {
        subject: "Mechanical",
        topics: [
          "Engineering Mechanics",
          "Strength of Materials",
          "Theory of Machines",
          "Thermodynamics",
          "Heat Transfer",
          "Fluid Mechanics",
          "Manufacturing"
        ]
      }
    ],
    preparationTips: [
      "Start preparation 6-8 months before exam",
      "Focus on previous year papers - pattern repeats",
      "Practice numerical problems extensively",
      "Join online test series for practice",
      "General Aptitude is scoring - don't ignore it",
      "Make short notes for quick revision",
      "Solve at least 20 previous year papers",
      "Time management is critical"
    ],
    importantDates: "Conducted in February. Registration in September-October.",
    recommendedBooks: [
      {
        subject: "General",
        books: [
          "Made Easy Study Material",
          "ACE Academy Notes",
          "Previous Year GATE Solved Papers",
          "Standard textbooks for your branch"
        ]
      }
    ],
    cutoffs: "Varies by paper. CSE: 25-30 marks, EE: 20-25 marks for qualifying",
    difficulty: "Hard"
  },
  "gre": {
    id: "gre",
    name: "GRE",
    fullName: "Graduate Record Examination",
    description: "Standardized test for admission to graduate schools (MS) abroad, mainly in USA",
    eligibility: [
      "Graduation or final year students",
      "No age limit",
      "Can be taken multiple times (gap of 21 days between attempts)"
    ],
    examPattern: {
      totalMarks: "340 (Verbal: 170, Quant: 170) + AWA (0-6)",
      duration: "3 hours 45 minutes",
      sections: ["Analytical Writing (2 essays)", "Verbal Reasoning (2 sections)", "Quantitative Reasoning (2 sections)"],
      type: "Computer Adaptive Test (CAT)"
    },
    syllabus: [
      {
        subject: "Quantitative Reasoning",
        topics: [
          "Arithmetic - Integers, Fractions, Decimals, Percentages",
          "Algebra - Linear equations, Quadratic equations",
          "Geometry - Lines, Circles, Triangles, Polygons",
          "Data Analysis - Mean, Median, Mode, Probability",
          "Word Problems"
        ]
      },
      {
        subject: "Verbal Reasoning",
        topics: [
          "Reading Comprehension",
          "Text Completion",
          "Sentence Equivalence",
          "Critical Reasoning",
          "Vocabulary (3000+ words)"
        ]
      },
      {
        subject: "Analytical Writing",
        topics: [
          "Analyze an Issue (30 minutes)",
          "Analyze an Argument (30 minutes)"
        ]
      }
    ],
    preparationTips: [
      "Prepare for 3-4 months minimum",
      "Build vocabulary - learn 20 words daily using flashcards",
      "Practice with official ETS material",
      "Take at least 10 full-length mock tests",
      "Focus on time management - CAT gets harder if you answer correctly",
      "Master quant basics - similar to Class 10 level",
      "Practice AWA essays - aim for 4.5+ score",
      "Use Magoosh, Manhattan Prep resources",
      "Target 320+ for top universities"
    ],
    importantDates: "Available year-round. Book slot 2-3 months in advance.",
    recommendedBooks: [
      {
        subject: "All Sections",
        books: [
          "Official GRE Guide by ETS (Must have)",
          "Manhattan 5lb Book of GRE Practice Problems",
          "Magoosh GRE Prep",
          "Barron's GRE (for vocabulary)",
          "Kaplan GRE Premier"
        ]
      }
    ],
    cutoffs: "No cutoff. 320+ is good, 330+ is excellent for top universities",
    difficulty: "Hard"
  },
  "cat": {
    id: "cat",
    name: "CAT",
    fullName: "Common Admission Test",
    description: "National level MBA entrance exam for IIMs and other top B-schools in India",
    eligibility: [
      "Bachelor's degree with minimum 50% marks (45% for reserved)",
      "Final year students can also apply",
      "No age limit"
    ],
    examPattern: {
      totalMarks: "Percentile based (not absolute marks)",
      duration: "2 hours (40 mins per section)",
      sections: [
        "VARC - Verbal Ability & Reading Comprehension (24 questions)",
        "DILR - Data Interpretation & Logical Reasoning (20 questions)",
        "QA - Quantitative Ability (22 questions)"
      ],
      type: "Online CBT"
    },
    syllabus: [
      {
        subject: "Verbal Ability & Reading Comprehension",
        topics: [
          "Reading Comprehension (RC) passages",
          "Para Jumbles",
          "Para Summary",
          "Odd One Out",
          "Fill in the Blanks",
          "Grammar and Usage"
        ]
      },
      {
        subject: "Data Interpretation & Logical Reasoning",
        topics: [
          "Data Interpretation - Tables, Charts, Graphs",
          "Data Sufficiency",
          "Logical Reasoning - Arrangements, Blood Relations",
          "Syllogisms, Puzzles",
          "Venn Diagrams"
        ]
      },
      {
        subject: "Quantitative Ability",
        topics: [
          "Number Systems",
          "Arithmetic - Percentages, Profit & Loss, Time-Speed-Distance",
          "Algebra - Equations, Inequalities",
          "Geometry and Mensuration",
          "Modern Math - Permutation-Combination, Probability"
        ]
      }
    ],
    preparationTips: [
      "Start preparation 8-10 months before exam",
      "Read newspapers daily for VARC - The Hindu, Economic Times",
      "DILR is the toughest - practice sets daily",
      "Sectional time limit is strict - 40 mins each, can't switch",
      "Don't attempt all questions - accuracy > attempts",
      "Take 50+ mock tests minimum (20 for each month before exam)",
      "Focus on choosing right questions to attempt",
      "99 percentile = Top 1% of test takers",
      "IIM calls need 95+ percentile minimum"
    ],
    importantDates: "Conducted in November/December. Registration in August.",
    recommendedBooks: [
      {
        subject: "All Sections",
        books: [
          "How to Prepare for Quantitative Aptitude by Arun Sharma",
          "How to Prepare for DILR by Arun Sharma",
          "How to Prepare for Verbal Ability by Arun Sharma",
          "Previous Year CAT Papers (15 years)",
          "TIME/IMS/Career Launcher Test Series"
        ]
      }
    ],
    cutoffs: "99+ percentile for IIM A/B/C, 95+ for new IIMs, 90+ for other top B-schools",
    difficulty: "Very Hard"
  }
};

export function getExamsByCareerPath(careerPathId: string): string[] {
  const examMapping: Record<string, string[]> = {
    "software-engineer": ["jee-main", "jee-advanced", "gate"],
    "data-scientist": ["jee-main", "jee-advanced", "gate", "gre"],
    "cloud-architect": ["gate", "gre"],
    "doctor": ["neet"],
    "business-analyst": ["cat", "gre"],
    "uiux-designer": ["gre"],
    "chartered-accountant": ["cat"],
    "teacher": ["gate", "gre"]
  };

  return examMapping[careerPathId] || ["gre", "cat"];
}
