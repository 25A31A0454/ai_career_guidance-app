export interface College {
  id: string;
  name: string;
  location: string;
  type: "Government" | "Private" | "Deemed";
  ranking: {
    nirf?: number;
    national?: number;
  };
  programs: string[];
  avgPackage: string;
  highestPackage: string;
  topRecruiters: string[];
  admissionProcess: string;
  fees: string;
  website: string;
  highlights: string[];
}

export function getCollegesByCareerPath(careerPathId: string): College[] {
  const colleges: College[] = [];

  if (careerPathId === "software-engineer" || careerPathId === "data-scientist" || careerPathId === "cloud-architect") {
    colleges.push(
      {
        id: "iit-bombay",
        name: "IIT Bombay",
        location: "Mumbai, Maharashtra",
        type: "Government",
        ranking: { nirf: 1, national: 1 },
        programs: ["B.Tech CSE", "B.Tech EE", "M.Tech", "MS", "PhD"],
        avgPackage: "₹20-25 LPA",
        highestPackage: "₹2+ Cr",
        topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "McKinsey"],
        admissionProcess: "JEE Advanced",
        fees: "₹10-12 lakh (4 years)",
        website: "https://www.iitb.ac.in/",
        highlights: [
          "Best placement record in India",
          "World-class faculty and research facilities",
          "Strong alumni network globally",
          "Excellent industry connections"
        ]
      },
      {
        id: "iit-delhi",
        name: "IIT Delhi",
        location: "New Delhi",
        type: "Government",
        ranking: { nirf: 2, national: 2 },
        programs: ["B.Tech CSE", "B.Tech EE", "M.Tech", "MS", "PhD"],
        avgPackage: "₹18-22 LPA",
        highestPackage: "₹1.8+ Cr",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Uber", "Oracle"],
        admissionProcess: "JEE Advanced",
        fees: "₹10-12 lakh (4 years)",
        website: "https://www.iitd.ac.in/",
        highlights: [
          "Top engineering college in North India",
          "Strong research programs",
          "Excellent placement opportunities",
          "Location advantage in national capital"
        ]
      },
      {
        id: "bits-pilani",
        name: "BITS Pilani",
        location: "Pilani, Rajasthan (+ Goa, Hyderabad campuses)",
        type: "Deemed",
        ranking: { nirf: 25, national: 15 },
        programs: ["B.E. CSE", "B.E. EEE", "M.Sc. CS", "MBA"],
        avgPackage: "₹15-18 LPA",
        highestPackage: "₹1.2+ Cr",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Adobe", "Qualcomm"],
        admissionProcess: "BITSAT",
        fees: "₹18-20 lakh (4 years)",
        website: "https://www.bits-pilani.ac.in/",
        highlights: [
          "Top private engineering college in India",
          "No reservation policy - merit-based admission",
          "Strong industry partnerships",
          "Dual degree programs available"
        ]
      },
      {
        id: "nit-trichy",
        name: "NIT Trichy",
        location: "Tiruchirappalli, Tamil Nadu",
        type: "Government",
        ranking: { nirf: 9, national: 8 },
        programs: ["B.Tech CSE", "B.Tech ECE", "M.Tech", "MBA"],
        avgPackage: "₹12-15 LPA",
        highestPackage: "₹40+ LPA",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Cognizant", "TCS"],
        admissionProcess: "JEE Main",
        fees: "₹6-8 lakh (4 years)",
        website: "https://www.nitt.edu/",
        highlights: [
          "Best NIT in India",
          "Strong CSE and ECE departments",
          "Good placement record",
          "Affordable fees"
        ]
      },
      {
        id: "iiit-hyderabad",
        name: "IIIT Hyderabad",
        location: "Hyderabad, Telangana",
        type: "Deemed",
        ranking: { nirf: 45, national: 30 },
        programs: ["B.Tech CSE", "M.Tech", "MS by Research", "PhD"],
        avgPackage: "₹20-25 LPA",
        highestPackage: "₹1.4+ Cr",
        topRecruiters: ["Google", "Microsoft", "Amazon", "Adobe", "Goldman Sachs"],
        admissionProcess: "JEE Main + UGEE",
        fees: "₹12-15 lakh (4 years)",
        website: "https://www.iiit.ac.in/",
        highlights: [
          "Specialized in CS and IT",
          "Strong research focus",
          "Excellent placement in tech companies",
          "Small batch size ensures quality"
        ]
      },
      {
        id: "vit-vellore",
        name: "VIT Vellore",
        location: "Vellore, Tamil Nadu",
        type: "Private",
        ranking: { nirf: 11, national: 12 },
        programs: ["B.Tech CSE", "B.Tech ECE", "B.Tech Mech", "M.Tech"],
        avgPackage: "₹7-9 LPA",
        highestPackage: "₹40+ LPA",
        topRecruiters: ["Microsoft", "Amazon", "PayPal", "Cisco", "Morgan Stanley"],
        admissionProcess: "VITEEE",
        fees: "₹16-18 lakh (4 years)",
        website: "https://vit.ac.in/",
        highlights: [
          "One of the top private universities",
          "Good infrastructure and facilities",
          "Strong international collaborations",
          "High placement percentage"
        ]
      }
    );
  } else if (careerPathId === "doctor") {
    colleges.push(
      {
        id: "aiims-delhi",
        name: "AIIMS Delhi",
        location: "New Delhi",
        type: "Government",
        ranking: { nirf: 1, national: 1 },
        programs: ["MBBS", "MD", "MS", "DM", "MCh"],
        avgPackage: "Not applicable (PG stipend: ₹60-80k/month)",
        highestPackage: "Not applicable",
        topRecruiters: ["Top hospitals nationwide", "Research institutions"],
        admissionProcess: "NEET UG",
        fees: "₹5,000 - ₹10,000 per year (MBBS)",
        website: "https://www.aiims.edu/",
        highlights: [
          "Best medical college in India",
          "World-class faculty and facilities",
          "Free/subsidized education",
          "Excellent patient exposure"
        ]
      },
      {
        id: "cmc-vellore",
        name: "CMC Vellore",
        location: "Vellore, Tamil Nadu",
        type: "Private",
        ranking: { nirf: 2, national: 2 },
        programs: ["MBBS", "MD", "MS", "DM", "MCh"],
        avgPackage: "Not applicable",
        highestPackage: "Not applicable",
        topRecruiters: ["CMC Hospital", "Apollo", "Fortis", "Top hospitals"],
        admissionProcess: "NEET UG",
        fees: "₹3-5 lakh per year",
        website: "https://www.cmch-vellore.edu/",
        highlights: [
          "Top private medical college",
          "Christian values-based education",
          "Excellent clinical exposure",
          "Strong research programs"
        ]
      },
      {
        id: "kgmu",
        name: "King George's Medical University",
        location: "Lucknow, Uttar Pradesh",
        type: "Government",
        ranking: { nirf: 10, national: 8 },
        programs: ["MBBS", "MD", "MS", "DM", "MCh"],
        avgPackage: "Not applicable",
        highestPackage: "Not applicable",
        topRecruiters: ["Government hospitals", "KGMU Hospital"],
        admissionProcess: "NEET UG",
        fees: "₹50,000 - ₹1 lakh per year",
        website: "https://kgmu.org/",
        highlights: [
          "One of the oldest medical colleges",
          "Good government medical college",
          "Affordable fees",
          "Good patient load for learning"
        ]
      }
    );
  } else if (careerPathId === "business-analyst" || careerPathId === "chartered-accountant") {
    colleges.push(
      {
        id: "iim-ahmedabad",
        name: "IIM Ahmedabad",
        location: "Ahmedabad, Gujarat",
        type: "Government",
        ranking: { nirf: 1, national: 1 },
        programs: ["PGP (MBA)", "PGPX", "Fellow Program"],
        avgPackage: "₹30-35 LPA",
        highestPackage: "₹1+ Cr",
        topRecruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs", "Microsoft"],
        admissionProcess: "CAT + PI",
        fees: "₹25-28 lakh (2 years)",
        website: "https://www.iima.ac.in/",
        highlights: [
          "Best B-school in India",
          "World-class faculty",
          "Strong alumni network",
          "Excellent ROI"
        ]
      },
      {
        id: "iim-bangalore",
        name: "IIM Bangalore",
        location: "Bangalore, Karnataka",
        type: "Government",
        ranking: { nirf: 2, national: 2 },
        programs: ["PGP (MBA)", "EPGP", "Fellow Program"],
        avgPackage: "₹28-32 LPA",
        highestPackage: "₹80+ LPA",
        topRecruiters: ["Amazon", "Microsoft", "McKinsey", "Deloitte", "BCG"],
        admissionProcess: "CAT + PI",
        fees: "₹24-26 lakh (2 years)",
        website: "https://www.iimb.ac.in/",
        highlights: [
          "Top IIM consistently",
          "Strong placement in consulting and tech",
          "Bangalore location advantage",
          "Excellent research programs"
        ]
      },
      {
        id: "xlri",
        name: "XLRI Jamshedpur",
        location: "Jamshedpur, Jharkhand",
        type: "Private",
        ranking: { nirf: 8, national: 7 },
        programs: ["PGDM (BM)", "PGDM (HRM)", "GMP", "Fellow Program"],
        avgPackage: "₹25-28 LPA",
        highestPackage: "₹60+ LPA",
        topRecruiters: ["Deloitte", "EY", "Accenture", "KPMG", "Nestle"],
        admissionProcess: "XAT + PI",
        fees: "₹26-28 lakh (2 years)",
        website: "https://www.xlri.ac.in/",
        highlights: [
          "Oldest B-school in India",
          "Best for HR specialization",
          "Strong ethics and values focus",
          "Jesuit institution"
        ]
      }
    );
  }

  return colleges.sort((a, b) => (a.ranking.nirf || 999) - (b.ranking.nirf || 999));
}

export function getOnlineLearningPlatforms(): { name: string; url: string; description: string; bestFor: string }[] {
  return [
    {
      name: "Coursera",
      url: "https://www.coursera.org/",
      description: "University-level courses from top institutions worldwide",
      bestFor: "Certifications, Specializations, Degrees"
    },
    {
      name: "edX",
      url: "https://www.edx.org/",
      description: "Courses from Harvard, MIT, and other top universities",
      bestFor: "Computer Science, Data Science, Business"
    },
    {
      name: "Udemy",
      url: "https://www.udemy.com/",
      description: "Affordable courses on various topics",
      bestFor: "Practical skills, Tech courses"
    },
    {
      name: "freeCodeCamp",
      url: "https://www.freecodecamp.org/",
      description: "Free coding bootcamp with certifications",
      bestFor: "Web Development, JavaScript, Python"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/",
      description: "Coding interview preparation platform",
      bestFor: "DSA, Interview Prep, Competitive Programming"
    },
    {
      name: "Kaggle",
      url: "https://www.kaggle.com/",
      description: "Data science competitions and learning",
      bestFor: "Machine Learning, Data Science"
    },
    {
      name: "Pluralsight",
      url: "https://www.pluralsight.com/",
      description: "Technology skills platform",
      bestFor: "Tech professionals, Cloud, DevOps"
    },
    {
      name: "LinkedIn Learning",
      url: "https://www.linkedin.com/learning/",
      description: "Professional development courses",
      bestFor: "Business skills, Soft skills"
    },
    {
      name: "Khan Academy",
      url: "https://www.khanacademy.org/",
      description: "Free education for all",
      bestFor: "Math, Science, SAT/GMAT prep"
    },
    {
      name: "Udacity",
      url: "https://www.udacity.com/",
      description: "Nanodegree programs for tech careers",
      bestFor: "AI, Data Science, Programming"
    }
  ];
}
