import { CareerPath, StudentProfile } from "../types/career";
import { Task } from "../types/user";

// Generate detailed, practical tasks for the selected career path
export function generateDetailedTasks(careerPath: CareerPath, profile: StudentProfile): Task[] {
  const tasks: Task[] = [];

  if (careerPath.id === "software-engineer") {
    tasks.push(
      // Week 1-2: Programming Fundamentals
      {
        id: "se-1",
        title: "Master Python Basics",
        description: "Learn Python syntax, variables, data types, and control structures",
        category: "Programming Fundamentals",
        difficulty: "Beginner",
        estimatedTime: "8-10 hours",
        points: 50,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Python for Beginners - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
            duration: "4 hours"
          },
          {
            type: "article",
            title: "Python Official Tutorial",
            url: "https://docs.python.org/3/tutorial/"
          },
          {
            type: "course",
            title: "Python Course - W3Schools",
            url: "https://www.w3schools.com/python/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Write a Python program that calculates the factorial of a number using both recursion and iteration",
          starterCode: `def factorial_recursive(n):
    # Your code here
    pass

def factorial_iterative(n):
    # Your code here
    pass

# Test your functions
print(factorial_recursive(5))  # Should print 120
print(factorial_iterative(5))  # Should print 120`,
          hints: [
            "Factorial of n = n * (n-1) * (n-2) * ... * 1",
            "Base case for recursion: if n is 0 or 1, return 1",
            "For iteration, use a for loop"
          ]
        }
      },
      {
        id: "se-2",
        title: "Learn Git and GitHub",
        description: "Understand version control, create repositories, commit code, and collaborate",
        category: "Development Tools",
        difficulty: "Beginner",
        estimatedTime: "5-6 hours",
        points: 40,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Git and GitHub for Beginners",
            url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
            duration: "1 hour"
          },
          {
            type: "documentation",
            title: "GitHub Docs - Getting Started",
            url: "https://docs.github.com/en/get-started"
          },
          {
            type: "article",
            title: "Git Cheat Sheet",
            url: "https://education.github.com/git-cheat-sheet-education.pdf"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Create a GitHub repository for your projects, commit at least 3 different files, create a README.md, and make a branch",
          hints: [
            "Use 'git init' to initialize a repository",
            "Use 'git add' to stage changes",
            "Use 'git commit -m \"message\"' to commit",
            "Use 'git branch branch-name' to create a branch"
          ]
        }
      },
      {
        id: "se-3",
        title: "Data Structures - Arrays & Strings",
        description: "Master array manipulation, string operations, and solve 20 easy problems",
        category: "Data Structures",
        difficulty: "Beginner",
        estimatedTime: "12-15 hours",
        points: 60,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Arrays and Strings - GeeksforGeeks",
            url: "https://www.geeksforgeeks.org/array-data-structure/"
          },
          {
            type: "article",
            title: "LeetCode Study Plan - Arrays",
            url: "https://leetcode.com/explore/learn/card/fun-with-arrays/"
          },
          {
            type: "video",
            title: "Array Data Structure Tutorial",
            url: "https://www.youtube.com/watch?v=pmN9ExDf3yQ",
            duration: "1.5 hours"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Solve these problems: 1) Reverse an array, 2) Find duplicate in array, 3) Two Sum problem",
          starterCode: `# Problem 1: Reverse an array
def reverse_array(arr):
    # Your code here
    pass

# Problem 2: Find duplicate
def find_duplicate(arr):
    # Your code here
    pass

# Problem 3: Two Sum
def two_sum(nums, target):
    # Your code here
    pass`,
          hints: [
            "Use two pointers for reversing",
            "Use a set to track seen numbers for duplicates",
            "Use a hash map for two sum"
          ]
        }
      },
      {
        id: "se-4",
        title: "Learn HTML & CSS Basics",
        description: "Build responsive web pages using HTML5 and CSS3",
        category: "Web Development",
        difficulty: "Beginner",
        estimatedTime: "10-12 hours",
        points: 50,
        completed: false,
        resources: [
          {
            type: "course",
            title: "HTML & CSS Full Course - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=mU6anWqZJcc",
            duration: "4 hours"
          },
          {
            type: "course",
            title: "Responsive Web Design - freeCodeCamp",
            url: "https://www.freecodecamp.org/learn/responsive-web-design/"
          },
          {
            type: "documentation",
            title: "MDN Web Docs - HTML",
            url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Create a personal portfolio website with header, about section, projects section, and contact form",
          hints: [
            "Use semantic HTML5 tags (header, nav, section, footer)",
            "Use Flexbox or Grid for layout",
            "Make it responsive with media queries"
          ]
        }
      },
      {
        id: "se-5",
        title: "JavaScript Fundamentals",
        description: "Learn JavaScript ES6+, DOM manipulation, and asynchronous programming",
        category: "Web Development",
        difficulty: "Intermediate",
        estimatedTime: "15-18 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "course",
            title: "JavaScript Full Course - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
            duration: "3.5 hours"
          },
          {
            type: "course",
            title: "JavaScript30 - 30 Day Challenge",
            url: "https://javascript30.com/"
          },
          {
            type: "documentation",
            title: "MDN JavaScript Guide",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Build an interactive To-Do List app with add, delete, edit, and filter functionality",
          starterCode: `// HTML structure needed:
// <input id="taskInput">
// <button id="addBtn">Add</button>
// <ul id="taskList"></ul>

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Implement these functions
function addTask() {
    // Your code here
}

function deleteTask(id) {
    // Your code here
}

function editTask(id) {
    // Your code here
}`,
          hints: [
            "Use addEventListener for button clicks",
            "Store tasks in an array",
            "Use localStorage to persist data"
          ]
        }
      },
      {
        id: "se-6",
        title: "Data Structures - Linked Lists",
        description: "Implement singly and doubly linked lists, solve 15 problems",
        category: "Data Structures",
        difficulty: "Intermediate",
        estimatedTime: "12-15 hours",
        points: 65,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Linked List Data Structure - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=njTh_OwMljA",
            duration: "2 hours"
          },
          {
            type: "article",
            title: "Linked List Problems - LeetCode",
            url: "https://leetcode.com/tag/linked-list/"
          },
          {
            type: "article",
            title: "Linked Lists Tutorial - GeeksforGeeks",
            url: "https://www.geeksforgeeks.org/data-structures/linked-list/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Implement a linked list with insert, delete, reverse, and detect cycle operations",
          starterCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert(self, data):
        # Your code here
        pass

    def delete(self, data):
        # Your code here
        pass

    def reverse(self):
        # Your code here
        pass

    def has_cycle(self):
        # Your code here
        pass`,
          hints: [
            "Use Floyd's algorithm (slow/fast pointers) for cycle detection",
            "Keep track of previous node for deletion",
            "Reverse by changing next pointers"
          ]
        }
      },
      {
        id: "se-7",
        title: "Build a React Application",
        description: "Learn React components, hooks, state management, and build a full app",
        category: "Frontend Framework",
        difficulty: "Intermediate",
        estimatedTime: "20-25 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "course",
            title: "React Full Course - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
            duration: "12 hours"
          },
          {
            type: "documentation",
            title: "React Official Documentation",
            url: "https://react.dev/learn"
          },
          {
            type: "course",
            title: "React Course - Scrimba",
            url: "https://scrimba.com/learn/learnreact"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Build a Movie Search App using the OMDB API with search, filter, and favorites functionality",
          hints: [
            "Use useState for managing state",
            "Use useEffect for API calls",
            "Use localStorage for favorites",
            "Create reusable components"
          ]
        }
      },
      {
        id: "se-8",
        title: "Data Structures - Stacks & Queues",
        description: "Implement stacks and queues, solve 15 related problems",
        category: "Data Structures",
        difficulty: "Intermediate",
        estimatedTime: "10-12 hours",
        points: 60,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Stacks and Queues Tutorial",
            url: "https://www.youtube.com/watch?v=wjI1WNcIntg",
            duration: "1.5 hours"
          },
          {
            type: "article",
            title: "Stack and Queue Problems - LeetCode",
            url: "https://leetcode.com/tag/stack/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Solve: 1) Valid Parentheses, 2) Implement Queue using Stacks, 3) Min Stack",
          starterCode: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        # Your code
        pass

    def pop(self):
        # Your code
        pass

def is_valid_parentheses(s):
    # Check if parentheses are balanced
    pass`,
          hints: [
            "Use stack for checking balanced parentheses",
            "Keep track of opening brackets",
            "Match closing with opening brackets"
          ]
        }
      },
      {
        id: "se-9",
        title: "Learn SQL & Database Design",
        description: "Master SQL queries, joins, database normalization, and design patterns",
        category: "Backend Development",
        difficulty: "Intermediate",
        estimatedTime: "12-15 hours",
        points: 65,
        completed: false,
        resources: [
          {
            type: "course",
            title: "SQL Tutorial - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
            duration: "4 hours"
          },
          {
            type: "course",
            title: "SQLBolt - Interactive SQL Tutorial",
            url: "https://sqlbolt.com/"
          },
          {
            type: "article",
            title: "Database Design Tutorial",
            url: "https://www.guru99.com/database-design.html"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Design a database schema for a library system and write queries for borrowing books, user management, and reports",
          hints: [
            "Create tables: users, books, borrowings",
            "Use foreign keys for relationships",
            "Practice JOINS for multi-table queries"
          ]
        }
      },
      {
        id: "se-10",
        title: "Data Structures - Trees & Binary Search Trees",
        description: "Implement binary trees, BST operations, tree traversals, solve 20 problems",
        category: "Data Structures",
        difficulty: "Advanced",
        estimatedTime: "18-20 hours",
        points: 90,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Tree Data Structures - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=oSWTXtMglKE",
            duration: "2.5 hours"
          },
          {
            type: "article",
            title: "Binary Tree Problems - LeetCode",
            url: "https://leetcode.com/tag/tree/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Implement BST with insert, search, delete, and all traversals (inorder, preorder, postorder)",
          starterCode: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        # Your code
        pass

    def search(self, val):
        # Your code
        pass

    def inorder_traversal(self):
        # Your code
        pass`,
          hints: [
            "BST property: left < root < right",
            "Use recursion for tree operations",
            "Inorder traversal gives sorted order"
          ]
        }
      },
      {
        id: "se-11",
        title: "Build a Full-Stack MERN Application",
        description: "Create a complete application using MongoDB, Express, React, and Node.js",
        category: "Full-Stack Development",
        difficulty: "Advanced",
        estimatedTime: "30-40 hours",
        points: 100,
        completed: false,
        resources: [
          {
            type: "course",
            title: "MERN Stack Tutorial - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=7CqJlxBYj-M",
            duration: "12 hours"
          },
          {
            type: "course",
            title: "Node.js and Express.js Course",
            url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
            duration: "8 hours"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Build a Blog Application with authentication, CRUD operations for posts, comments, and likes",
          hints: [
            "Use JWT for authentication",
            "Create RESTful API endpoints",
            "Use Mongoose for MongoDB",
            "Implement protected routes"
          ]
        }
      },
      {
        id: "se-12",
        title: "Advanced Algorithms - Dynamic Programming",
        description: "Master DP concepts, solve 25 DP problems from easy to hard",
        category: "Algorithms",
        difficulty: "Advanced",
        estimatedTime: "25-30 hours",
        points: 100,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Dynamic Programming - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=oBt53YbR9Kk",
            duration: "5 hours"
          },
          {
            type: "article",
            title: "DP Patterns - LeetCode",
            url: "https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Solve: 1) Fibonacci with memoization, 2) Longest Common Subsequence, 3) Knapsack Problem",
          hints: [
            "Identify overlapping subproblems",
            "Use memoization or tabulation",
            "Define base cases clearly"
          ]
        }
      }
    );
  } else if (careerPath.id === "data-scientist") {
    tasks.push(
      {
        id: "ds-1",
        title: "Python for Data Science",
        description: "Learn Python libraries: NumPy, Pandas, Matplotlib for data manipulation and visualization",
        category: "Programming",
        difficulty: "Beginner",
        estimatedTime: "15-20 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Python for Data Science - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
            duration: "12 hours"
          },
          {
            type: "course",
            title: "Pandas Tutorial",
            url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Load a CSV dataset, clean missing values, perform basic statistical analysis, and create visualizations",
          hints: [
            "Use pd.read_csv() to load data",
            "Use df.dropna() or df.fillna() for missing values",
            "Use df.describe() for statistics"
          ]
        }
      },
      {
        id: "ds-2",
        title: "Statistics & Probability Fundamentals",
        description: "Master descriptive statistics, probability distributions, hypothesis testing",
        category: "Mathematics",
        difficulty: "Intermediate",
        estimatedTime: "20-25 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Statistics Course - Khan Academy",
            url: "https://www.khanacademy.org/math/statistics-probability"
          },
          {
            type: "video",
            title: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/c/joshstarmer",
            duration: "varies"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Analyze a dataset to find mean, median, mode, variance, standard deviation, and create distribution plots",
          hints: [
            "Use numpy for calculations",
            "Use matplotlib/seaborn for visualizations",
            "Understand normal distribution"
          ]
        }
      },
      {
        id: "ds-3",
        title: "Machine Learning Basics",
        description: "Learn supervised learning, regression, classification, and model evaluation",
        category: "Machine Learning",
        difficulty: "Intermediate",
        estimatedTime: "25-30 hours",
        points: 90,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Machine Learning Course - Andrew Ng",
            url: "https://www.coursera.org/learn/machine-learning"
          },
          {
            type: "course",
            title: "Scikit-learn Tutorial",
            url: "https://scikit-learn.org/stable/tutorial/index.html"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Build a linear regression model to predict house prices and evaluate using RMSE and R² score",
          hints: [
            "Use sklearn.linear_model.LinearRegression",
            "Split data into train/test sets",
            "Use sklearn.metrics for evaluation"
          ]
        }
      },
      {
        id: "ds-4",
        title: "Deep Learning with TensorFlow",
        description: "Build neural networks, CNNs, and understand backpropagation",
        category: "Deep Learning",
        difficulty: "Advanced",
        estimatedTime: "30-40 hours",
        points: 100,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Deep Learning Specialization",
            url: "https://www.coursera.org/specializations/deep-learning"
          },
          {
            type: "course",
            title: "TensorFlow Tutorial",
            url: "https://www.tensorflow.org/tutorials"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Build a CNN to classify images from the MNIST dataset with >95% accuracy",
          hints: [
            "Use Conv2D and MaxPooling layers",
            "Use Dropout for regularization",
            "Use categorical_crossentropy loss"
          ]
        }
      }
    );
  } else if (careerPath.id === "cloud-architect") {
    tasks.push(
      {
        id: "ca-1",
        title: "AWS Cloud Fundamentals",
        description: "Learn AWS core services - EC2, S3, VPC, IAM, and cloud basics",
        category: "Cloud Computing",
        difficulty: "Beginner",
        estimatedTime: "15-20 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "course",
            title: "AWS Certified Cloud Practitioner - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=SOTamWNgDKc",
            duration: "4 hours"
          },
          {
            type: "course",
            title: "AWS Free Tier Hands-on Labs",
            url: "https://aws.amazon.com/free/"
          },
          {
            type: "documentation",
            title: "AWS Documentation",
            url: "https://docs.aws.amazon.com/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Create an AWS account, launch an EC2 instance, create an S3 bucket, and upload files. Configure security groups.",
          hints: [
            "Use AWS Free Tier to avoid charges",
            "Learn about regions and availability zones",
            "Practice IAM user creation and permissions"
          ]
        }
      },
      {
        id: "ca-2",
        title: "Docker & Containerization",
        description: "Master Docker containers, images, Dockerfile, and container orchestration basics",
        category: "DevOps",
        difficulty: "Intermediate",
        estimatedTime: "12-15 hours",
        points: 65,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Docker Tutorial - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=fqMOX6JJhGo",
            duration: "2 hours"
          },
          {
            type: "documentation",
            title: "Docker Official Docs",
            url: "https://docs.docker.com/get-started/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Create a Dockerfile for a Node.js app, build an image, run containers, and push to Docker Hub",
          hints: [
            "Learn multi-stage builds",
            "Practice docker-compose for multi-container apps",
            "Understand container networking"
          ]
        }
      },
      {
        id: "ca-3",
        title: "Kubernetes Fundamentals",
        description: "Learn container orchestration with Kubernetes - pods, deployments, services",
        category: "DevOps",
        difficulty: "Advanced",
        estimatedTime: "20-25 hours",
        points: 85,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Kubernetes Course - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=d6WC5n9G_sM",
            duration: "4 hours"
          },
          {
            type: "documentation",
            title: "Kubernetes Official Docs",
            url: "https://kubernetes.io/docs/home/"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Deploy a multi-tier application on Kubernetes with deployments, services, and persistent storage",
          hints: [
            "Use Minikube for local testing",
            "Learn about pods, deployments, services",
            "Practice scaling and rolling updates"
          ]
        }
      },
      {
        id: "ca-4",
        title: "Infrastructure as Code with Terraform",
        description: "Automate cloud infrastructure provisioning using Terraform",
        category: "Infrastructure",
        difficulty: "Advanced",
        estimatedTime: "18-22 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Terraform Course - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=SLB_c_ayRMo",
            duration: "2 hours"
          },
          {
            type: "documentation",
            title: "Terraform Documentation",
            url: "https://www.terraform.io/docs"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Write Terraform scripts to provision AWS resources (VPC, EC2, RDS) and manage state",
          hints: [
            "Learn about providers and resources",
            "Practice state management",
            "Use modules for reusability"
          ]
        }
      }
    );
  } else if (careerPath.id === "doctor") {
    tasks.push(
      {
        id: "doc-1",
        title: "NEET Biology - Cell Biology & Genetics",
        description: "Master cell structure, cell division, genetics, and molecular biology for NEET",
        category: "NEET Preparation",
        difficulty: "Intermediate",
        estimatedTime: "40-50 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "video",
            title: "NCERT Biology Class 11 & 12",
            url: "https://www.youtube.com/playlist?list=PLm_MSClsnwm8SYdk8QU3k4pFxRXorstNq",
            duration: "varies"
          },
          {
            type: "article",
            title: "NEET Biology Study Material",
            url: "https://www.embibe.com/exams/neet-biology/"
          },
          {
            type: "course",
            title: "Biology NCERT Solutions",
            url: "https://byjus.com/ncert-solutions-class-11-biology/"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Solve 50 NEET previous year questions on Cell Biology and Genetics. Make detailed notes.",
          hints: [
            "Focus on NCERT diagrams",
            "Create comparison charts for similar concepts",
            "Practice drawing and labeling"
          ]
        }
      },
      {
        id: "doc-2",
        title: "NEET Physics - Mechanics & Thermodynamics",
        description: "Study mechanics, laws of motion, work-energy, and thermodynamics",
        category: "NEET Preparation",
        difficulty: "Intermediate",
        estimatedTime: "35-40 hours",
        points: 75,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Physics Wallah - NEET Physics",
            url: "https://www.youtube.com/@PhysicsWallah",
            duration: "varies"
          },
          {
            type: "article",
            title: "NEET Physics Important Topics",
            url: "https://www.embibe.com/exams/neet-physics/"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Solve 100 numerical problems on mechanics and thermodynamics from previous NEET papers",
          hints: [
            "Master formula derivations",
            "Practice numerical problems daily",
            "Create formula sheets"
          ]
        }
      },
      {
        id: "doc-3",
        title: "NEET Chemistry - Organic Chemistry",
        description: "Master organic chemistry - reactions, mechanisms, and nomenclature",
        category: "NEET Preparation",
        difficulty: "Advanced",
        estimatedTime: "45-50 hours",
        points: 85,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Organic Chemistry - NEET Preparation",
            url: "https://www.youtube.com/results?search_query=neet+organic+chemistry"
          },
          {
            type: "article",
            title: "Named Reactions for NEET",
            url: "https://byjus.com/chemistry/named-reactions/"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Learn all named reactions, practice 100+ organic chemistry problems, create reaction flowcharts",
          hints: [
            "Make reaction mechanism diagrams",
            "Practice conversion problems daily",
            "Memorize important reagents"
          ]
        }
      },
      {
        id: "doc-4",
        title: "NEET Mock Tests & Time Management",
        description: "Take full-length NEET mock tests and improve speed and accuracy",
        category: "Test Preparation",
        difficulty: "Advanced",
        estimatedTime: "60-80 hours",
        points: 90,
        completed: false,
        resources: [
          {
            type: "course",
            title: "NEET Mock Tests - Free",
            url: "https://www.embibe.com/exams/neet-mock-test/"
          },
          {
            type: "article",
            title: "NEET Exam Strategy",
            url: "https://www.vedantu.com/neet/neet-exam-tips"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Take 20 full-length NEET mock tests, analyze mistakes, and improve weak areas",
          hints: [
            "Take tests in real exam conditions",
            "Analyze each mistake in detail",
            "Focus on time management"
          ]
        }
      }
    );
  } else if (careerPath.id === "chartered-accountant") {
    tasks.push(
      {
        id: "ca-acc-1",
        title: "Accounting Fundamentals",
        description: "Master journal entries, ledger posting, trial balance, and financial statements",
        category: "Accounting",
        difficulty: "Beginner",
        estimatedTime: "25-30 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Accounting Basics - CA Foundation",
            url: "https://www.youtube.com/results?search_query=ca+foundation+accounting"
          },
          {
            type: "course",
            title: "ICAI Study Material",
            url: "https://www.icai.org/new_category.html?c_id=353"
          },
          {
            type: "article",
            title: "Accounting Principles Guide",
            url: "https://www.accountingtools.com/articles/accounting-principles.html"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Prepare complete financial statements for a manufacturing company including journal, ledger, trial balance, and final accounts",
          hints: [
            "Understand double-entry system thoroughly",
            "Practice adjusting entries",
            "Master closing procedures"
          ]
        }
      },
      {
        id: "ca-acc-2",
        title: "Income Tax & GST",
        description: "Learn income tax calculations, deductions, and GST compliance",
        category: "Taxation",
        difficulty: "Intermediate",
        estimatedTime: "30-35 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Income Tax for CA Students",
            url: "https://www.youtube.com/results?search_query=ca+income+tax"
          },
          {
            type: "article",
            title: "Income Tax Act Sections",
            url: "https://www.incometaxindia.gov.in/pages/acts/income-tax-act.aspx"
          },
          {
            type: "course",
            title: "GST Tutorial",
            url: "https://tutorial.gst.gov.in/"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Calculate income tax for 10 different scenarios with various deductions and exemptions. Practice GST return filing.",
          hints: [
            "Learn all deductions under 80C, 80D etc",
            "Understand tax slabs and rebates",
            "Practice GST input tax credit calculations"
          ]
        }
      },
      {
        id: "ca-acc-3",
        title: "Auditing Standards & Procedures",
        description: "Master auditing standards, audit procedures, and reporting",
        category: "Auditing",
        difficulty: "Advanced",
        estimatedTime: "35-40 hours",
        points: 85,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Auditing for CA Final",
            url: "https://www.youtube.com/results?search_query=ca+auditing"
          },
          {
            type: "article",
            title: "Standards on Auditing",
            url: "https://www.icai.org/post.html?post_id=6162"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Prepare an audit plan for a company, identify audit procedures, and draft audit report",
          hints: [
            "Learn all SAs (Standards on Auditing)",
            "Practice audit sampling techniques",
            "Understand internal control evaluation"
          ]
        }
      },
      {
        id: "ca-acc-4",
        title: "Tally ERP & Excel for Accounting",
        description: "Master Tally software and advanced Excel for accounting and MIS reporting",
        category: "Practical Tools",
        difficulty: "Intermediate",
        estimatedTime: "20-25 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Tally ERP Complete Course",
            url: "https://www.youtube.com/results?search_query=tally+erp+full+course"
          },
          {
            type: "course",
            title: "Excel for Accountants",
            url: "https://www.youtube.com/results?search_query=excel+for+accountants"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Create a company in Tally, enter 100 transactions, prepare financial statements. Build an Excel MIS report with pivot tables.",
          hints: [
            "Practice voucher entry in Tally",
            "Learn GST configuration in Tally",
            "Master VLOOKUP, Pivot Tables in Excel"
          ]
        }
      }
    );
  } else if (careerPath.id === "business-analyst") {
    tasks.push(
      {
        id: "ba-1",
        title: "SQL for Data Analysis",
        description: "Master SQL queries, joins, subqueries, window functions, and complex queries",
        category: "Data Analysis",
        difficulty: "Beginner",
        estimatedTime: "20-25 hours",
        points: 75,
        completed: false,
        resources: [
          {
            type: "course",
            title: "SQL Tutorial - Mode Analytics",
            url: "https://mode.com/sql-tutorial/"
          },
          {
            type: "course",
            title: "SQLBolt Interactive Lessons",
            url: "https://sqlbolt.com/"
          },
          {
            type: "video",
            title: "SQL for Data Analysis - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
            duration: "4 hours"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Write SQL queries to analyze sales data: top products, monthly trends, customer segmentation using joins and aggregations",
          hints: [
            "Practice JOINS (INNER, LEFT, RIGHT, FULL)",
            "Master GROUP BY and aggregate functions",
            "Learn window functions (ROW_NUMBER, RANK, LAG, LEAD)"
          ]
        }
      },
      {
        id: "ba-2",
        title: "Excel - Advanced Functions & Pivot Tables",
        description: "Master VLOOKUP, INDEX-MATCH, Pivot Tables, Power Query, and Excel dashboards",
        category: "Tools",
        difficulty: "Beginner",
        estimatedTime: "15-18 hours",
        points: 65,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Excel Tutorial - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=Vl0H-qTclOg",
            duration: "2.5 hours"
          },
          {
            type: "article",
            title: "Excel Formulas Guide",
            url: "https://exceljet.net/formulas"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Build an interactive sales dashboard in Excel with pivot tables, charts, and slicers for filtering",
          hints: [
            "Learn VLOOKUP and INDEX-MATCH",
            "Master conditional formatting",
            "Create dynamic charts with pivot tables"
          ]
        }
      },
      {
        id: "ba-3",
        title: "Tableau/Power BI - Data Visualization",
        description: "Create interactive dashboards and visualizations using Tableau or Power BI",
        category: "Visualization",
        difficulty: "Intermediate",
        estimatedTime: "25-30 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Tableau Tutorial - freeCodeCamp",
            url: "https://www.youtube.com/watch?v=aHaOIvR00So",
            duration: "4 hours"
          },
          {
            type: "course",
            title: "Power BI Full Course",
            url: "https://www.youtube.com/watch?v=TmhQCQr_DCA",
            duration: "4 hours"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Build a complete business dashboard analyzing KPIs, trends, and insights with filters and drill-downs",
          hints: [
            "Learn calculated fields and parameters",
            "Practice creating different chart types",
            "Build interactive filters and actions"
          ]
        }
      },
      {
        id: "ba-4",
        title: "Business Case Studies & Problem Solving",
        description: "Practice solving business problems, creating requirement documents, and presenting insights",
        category: "Business Analysis",
        difficulty: "Advanced",
        estimatedTime: "20-25 hours",
        points: 85,
        completed: false,
        resources: [
          {
            type: "article",
            title: "Business Analysis Case Studies",
            url: "https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/"
          },
          {
            type: "video",
            title: "How to Solve Business Cases",
            url: "https://www.youtube.com/results?search_query=business+case+analysis"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Analyze a business problem, create requirements document (BRD), propose solutions with ROI analysis",
          hints: [
            "Practice root cause analysis techniques",
            "Learn to create process flow diagrams",
            "Build business requirement documents"
          ]
        }
      }
    );
  } else if (careerPath.id === "uiux-designer") {
    tasks.push(
      {
        id: "ux-1",
        title: "Figma Basics & UI Design Fundamentals",
        description: "Master Figma tool, learn design principles, typography, color theory, and layouts",
        category: "Design Tools",
        difficulty: "Beginner",
        estimatedTime: "15-20 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Figma UI Design Tutorial",
            url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8",
            duration: "2 hours"
          },
          {
            type: "course",
            title: "Figma Official Tutorial",
            url: "https://help.figma.com/hc/en-us/categories/360002051613-Get-started"
          },
          {
            type: "article",
            title: "UI Design Principles",
            url: "https://www.nngroup.com/articles/ten-usability-heuristics/"
          }
        ],
        practiceExercise: {
          type: "design",
          prompt: "Design a mobile app sign-up/login screen in Figma following best UI principles and design system",
          hints: [
            "Learn about visual hierarchy",
            "Practice typography pairing",
            "Use 8-point grid system"
          ]
        }
      },
      {
        id: "ux-2",
        title: "User Research & Persona Creation",
        description: "Learn user research methods, create user personas, and journey maps",
        category: "UX Research",
        difficulty: "Intermediate",
        estimatedTime: "18-22 hours",
        points: 75,
        completed: false,
        resources: [
          {
            type: "course",
            title: "UX Research Methods",
            url: "https://www.coursera.org/learn/user-research"
          },
          {
            type: "article",
            title: "How to Create User Personas",
            url: "https://www.interaction-design.org/literature/article/personas-why-and-how-you-should-use-them"
          }
        ],
        practiceExercise: {
          type: "design",
          prompt: "Conduct user interviews for a product, create 2 detailed personas, and map user journey",
          hints: [
            "Ask open-ended questions in interviews",
            "Identify user pain points and goals",
            "Create empathy maps"
          ]
        }
      },
      {
        id: "ux-3",
        title: "Wireframing & Prototyping",
        description: "Create wireframes, interactive prototypes, and conduct usability testing",
        category: "UX Design",
        difficulty: "Intermediate",
        estimatedTime: "20-25 hours",
        points: 80,
        completed: false,
        resources: [
          {
            type: "video",
            title: "Wireframing Best Practices",
            url: "https://www.youtube.com/results?search_query=wireframing+tutorial"
          },
          {
            type: "course",
            title: "Prototyping in Figma",
            url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma"
          }
        ],
        practiceExercise: {
          type: "design",
          prompt: "Create low and high-fidelity wireframes for an e-commerce app, build interactive prototype",
          hints: [
            "Start with low-fidelity sketches",
            "Focus on user flow first",
            "Add micro-interactions in prototype"
          ]
        }
      },
      {
        id: "ux-4",
        title: "Complete UX Case Study Project",
        description: "Work on a complete UX project from research to final design with case study documentation",
        category: "Portfolio Project",
        difficulty: "Advanced",
        estimatedTime: "40-50 hours",
        points: 100,
        completed: false,
        resources: [
          {
            type: "article",
            title: "How to Write UX Case Studies",
            url: "https://www.nngroup.com/articles/ux-research-goals-to-scenarios/"
          },
          {
            type: "video",
            title: "UX Portfolio Examples",
            url: "https://www.youtube.com/results?search_query=ux+portfolio+case+study"
          }
        ],
        practiceExercise: {
          type: "design",
          prompt: "Choose a problem, conduct research, create personas, wireframes, final design, and write detailed case study",
          hints: [
            "Document your design process",
            "Show problem-solving approach",
            "Include before/after designs"
          ]
        }
      }
    );
  }

  // If no tasks were generated for the career path, provide generic learning tasks
  if (tasks.length === 0) {
    tasks.push(
      {
        id: "generic-1",
        title: "Industry Research & Skill Identification",
        description: "Research your chosen field, identify required skills, and create a learning plan",
        category: "Career Planning",
        difficulty: "Beginner",
        estimatedTime: "8-10 hours",
        points: 50,
        completed: false,
        resources: [
          {
            type: "article",
            title: "Career Research Guide",
            url: "https://www.indeed.com/career-advice/finding-a-job/how-to-research-a-career"
          },
          {
            type: "video",
            title: "How to Learn Any Skill",
            url: "https://www.youtube.com/results?search_query=how+to+learn+any+skill"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Create a detailed learning plan with skills to learn, resources, and timeline for your career path",
          hints: [
            "Research job descriptions in your field",
            "Identify top 5 skills required",
            "Create 6-month learning roadmap"
          ]
        }
      },
      {
        id: "generic-2",
        title: "Build Foundational Knowledge",
        description: "Learn the core concepts and fundamentals of your chosen field",
        category: "Foundation",
        difficulty: "Beginner",
        estimatedTime: "30-40 hours",
        points: 75,
        completed: false,
        resources: [
          {
            type: "course",
            title: "Online Courses - Coursera/edX/Udemy",
            url: "https://www.coursera.org/"
          },
          {
            type: "article",
            title: "Self-Learning Guide",
            url: "https://www.scotthyoung.com/blog/myprojects/mit-challenge-2/"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Complete an online course in your field and create detailed study notes",
          hints: [
            "Take notes while learning",
            "Practice with exercises",
            "Build small projects"
          ]
        }
      },
      {
        id: "generic-3",
        title: "Practical Project Work",
        description: "Apply your knowledge by working on real-world projects",
        category: "Practice",
        difficulty: "Intermediate",
        estimatedTime: "40-60 hours",
        points: 85,
        completed: false,
        resources: [
          {
            type: "article",
            title: "Project Ideas for Your Field",
            url: "https://github.com/explore"
          },
          {
            type: "video",
            title: "How to Build Portfolio Projects",
            url: "https://www.youtube.com/results?search_query=portfolio+projects"
          }
        ],
        practiceExercise: {
          type: "code",
          prompt: "Complete 3 projects that demonstrate your skills and document them in a portfolio",
          hints: [
            "Start with beginner projects",
            "Increase complexity gradually",
            "Document your process"
          ]
        }
      },
      {
        id: "generic-4",
        title: "Industry Networking & Job Preparation",
        description: "Build professional network, create resume, prepare for interviews",
        category: "Career Preparation",
        difficulty: "Advanced",
        estimatedTime: "20-30 hours",
        points: 70,
        completed: false,
        resources: [
          {
            type: "article",
            title: "LinkedIn Networking Guide",
            url: "https://www.linkedin.com/business/talent/blog/product-tips/linkedin-networking-tips"
          },
          {
            type: "video",
            title: "Interview Preparation",
            url: "https://www.youtube.com/results?search_query=interview+preparation"
          }
        ],
        practiceExercise: {
          type: "analysis",
          prompt: "Create professional LinkedIn profile, build resume, and practice for 10 common interview questions",
          hints: [
            "Optimize LinkedIn with keywords",
            "Tailor resume for each job",
            "Practice STAR method for interviews"
          ]
        }
      }
    );
  }

  return tasks;
}
