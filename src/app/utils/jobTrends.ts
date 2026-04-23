export interface JobTrend {
  role: string;
  demand: "High" | "Medium" | "Low";
  avgSalary: string;
  growth: string; // percentage
  topSkills: string[];
  topCompanies: string[];
  locations: string[];
  description: string;
}

export function getJobTrendsByCareerPath(careerPathId: string): JobTrend[] {
  const trends: JobTrend[] = [];

  if (careerPathId === "software-engineer" || careerPathId === "data-scientist" || careerPathId === "cloud-architect") {
    trends.push(
      {
        role: "Full Stack Developer",
        demand: "High",
        avgSalary: "₹6-15 LPA (Freshers) | ₹15-40 LPA (3-5 yrs)",
        growth: "+18%",
        topSkills: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
        topCompanies: ["Amazon", "Flipkart", "Swiggy", "Zomato", "PhonePe"],
        locations: ["Bangalore", "Hyderabad", "Pune", "Gurgaon", "Mumbai"],
        description: "High demand for MERN/MEAN stack developers in startups and product companies"
      },
      {
        role: "Data Scientist / ML Engineer",
        demand: "High",
        avgSalary: "₹8-18 LPA (Freshers) | ₹20-50 LPA (3-5 yrs)",
        growth: "+25%",
        topSkills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Statistics"],
        topCompanies: ["Google", "Amazon", "Microsoft", "Flipkart", "Walmart"],
        locations: ["Bangalore", "Hyderabad", "NCR", "Mumbai"],
        description: "Explosive growth in AI/ML roles across all industries"
      },
      {
        role: "DevOps Engineer",
        demand: "High",
        avgSalary: "₹7-14 LPA (Freshers) | ₹18-45 LPA (3-5 yrs)",
        growth: "+22%",
        topSkills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"],
        topCompanies: ["Amazon", "Microsoft", "Cisco", "Nutanix", "Adobe"],
        locations: ["Bangalore", "Pune", "Hyderabad", "Chennai"],
        description: "DevOps is critical for modern software delivery pipelines"
      },
      {
        role: "Frontend Developer",
        demand: "High",
        avgSalary: "₹5-12 LPA (Freshers) | ₹12-30 LPA (3-5 yrs)",
        growth: "+15%",
        topSkills: ["React", "Next.js", "TypeScript", "CSS", "JavaScript"],
        topCompanies: ["Razorpay", "Zerodha", "CRED", "Notion", "Vercel"],
        locations: ["Bangalore", "Mumbai", "Hyderabad", "Remote"],
        description: "Strong demand for React and modern frontend developers"
      },
      {
        role: "Cloud Architect",
        demand: "Medium",
        avgSalary: "₹12-20 LPA (Freshers) | ₹25-60 LPA (3-5 yrs)",
        growth: "+20%",
        topSkills: ["AWS", "Azure", "GCP", "Kubernetes", "Networking"],
        topCompanies: ["Amazon", "Microsoft", "Google", "Oracle", "TCS"],
        locations: ["Bangalore", "Hyderabad", "Pune", "NCR"],
        description: "Cloud migration is accelerating across enterprises"
      },
      {
        role: "Cybersecurity Engineer",
        demand: "High",
        avgSalary: "₹6-14 LPA (Freshers) | ₹15-40 LPA (3-5 yrs)",
        growth: "+24%",
        topSkills: ["Ethical Hacking", "Network Security", "Cryptography", "SIEM"],
        topCompanies: ["Cisco", "Palo Alto", "Fortinet", "IBM", "Accenture"],
        locations: ["Bangalore", "Pune", "Hyderabad", "NCR"],
        description: "Increasing cybersecurity threats driving massive demand"
      }
    );
  } else if (careerPathId === "business-analyst") {
    trends.push(
      {
        role: "Business Analyst",
        demand: "High",
        avgSalary: "₹5-10 LPA (Freshers) | ₹12-30 LPA (3-5 yrs)",
        growth: "+16%",
        topSkills: ["SQL", "Excel", "Tableau", "Power BI", "Python"],
        topCompanies: ["Deloitte", "EY", "KPMG", "Accenture", "Amazon"],
        locations: ["Bangalore", "Mumbai", "Pune", "NCR", "Hyderabad"],
        description: "Strong demand in consulting and product companies"
      },
      {
        role: "Product Manager",
        demand: "High",
        avgSalary: "₹10-18 LPA (Freshers) | ₹25-60 LPA (3-5 yrs)",
        growth: "+20%",
        topSkills: ["Product Strategy", "Analytics", "SQL", "A/B Testing", "UX"],
        topCompanies: ["Google", "Amazon", "Flipkart", "Swiggy", "PhonePe"],
        locations: ["Bangalore", "Hyderabad", "NCR", "Mumbai"],
        description: "Product management is one of the hottest careers"
      }
    );
  } else if (careerPathId === "uiux-designer") {
    trends.push(
      {
        role: "UI/UX Designer",
        demand: "High",
        avgSalary: "₹4-9 LPA (Freshers) | ₹10-25 LPA (3-5 yrs)",
        growth: "+18%",
        topSkills: ["Figma", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
        topCompanies: ["Razorpay", "CRED", "Swiggy", "Meesho", "Notion"],
        locations: ["Bangalore", "Mumbai", "Pune", "Remote"],
        description: "Every product company needs great designers"
      }
    );
  }

  return trends;
}

export interface InternshipListing {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  stipend: string;
  skills: string[];
  applyLink: string;
  type: "Remote" | "On-site" | "Hybrid";
}

export function getInternshipListings(careerPathId: string): InternshipListing[] {
  const internships: InternshipListing[] = [];

  if (careerPathId === "software-engineer" || careerPathId === "data-scientist") {
    internships.push(
      {
        id: "int-1",
        company: "Amazon",
        role: "SDE Intern",
        location: "Bangalore / Hyderabad",
        duration: "6 months",
        stipend: "₹80,000 - ₹1,00,000/month",
        skills: ["DSA", "Java/Python", "Problem Solving"],
        applyLink: "https://www.amazon.jobs/en/search?base_query=intern",
        type: "On-site"
      },
      {
        id: "int-2",
        company: "Microsoft",
        role: "Software Engineering Intern",
        location: "Bangalore / Hyderabad / Noida",
        duration: "2-3 months",
        stipend: "₹80,000/month",
        skills: ["C++", "DSA", "System Design"],
        applyLink: "https://careers.microsoft.com/students/us/en/search-results?keywords=intern",
        type: "On-site"
      },
      {
        id: "int-3",
        company: "Google",
        role: "STEP Intern (for 1st/2nd year)",
        location: "Bangalore / Hyderabad",
        duration: "3 months",
        stipend: "₹90,000 - ₹1,00,000/month",
        skills: ["DSA", "C++/Java", "Problem Solving"],
        applyLink: "https://buildyourfuture.withgoogle.com/programs/step",
        type: "On-site"
      },
      {
        id: "int-4",
        company: "Flipkart",
        role: "Product Development Intern",
        location: "Bangalore",
        duration: "6 months",
        stipend: "₹50,000 - ₹70,000/month",
        skills: ["Java", "Spring Boot", "DSA"],
        applyLink: "https://www.flipkartcareers.com/",
        type: "On-site"
      },
      {
        id: "int-5",
        company: "Razorpay",
        role: "Software Development Intern",
        location: "Bangalore",
        duration: "6 months",
        stipend: "₹50,000/month",
        skills: ["Node.js", "React", "DSA"],
        applyLink: "https://razorpay.com/jobs/",
        type: "On-site"
      },
      {
        id: "int-6",
        company: "Zomato",
        role: "Data Science Intern",
        location: "Gurgaon / Remote",
        duration: "3-6 months",
        stipend: "₹40,000 - ₹60,000/month",
        skills: ["Python", "Machine Learning", "SQL"],
        applyLink: "https://www.zomato.com/careers",
        type: "Hybrid"
      },
      {
        id: "int-7",
        company: "Swiggy",
        role: "SDE Intern",
        location: "Bangalore",
        duration: "6 months",
        stipend: "₹50,000/month",
        skills: ["DSA", "Java/Python", "System Design"],
        applyLink: "https://careers.swiggy.com/",
        type: "On-site"
      },
      {
        id: "int-8",
        company: "CRED",
        role: "Engineering Intern",
        location: "Bangalore",
        duration: "6 months",
        stipend: "₹75,000/month",
        skills: ["React", "Node.js", "DSA"],
        applyLink: "https://careers.cred.club/",
        type: "On-site"
      }
    );
  }

  return internships;
}
