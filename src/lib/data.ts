import { GraduationCap, Briefcase, Building, FileText, FlaskConical, Landmark, DollarSign, Brain, Palette, Calculator, BookOpen, Microscope, BookCopy, HeartPulse, Gavel, Paintbrush, Hotel } from "lucide-react";
import type { LucideIcon } from 'lucide-react';


// Data for Pre +1/+2 Students (Post 10th Grade)
export const streams = [
  {
    name: "Science",
    icon: Microscope,
    description: "Focuses on scientific theory and practical application. Ideal for careers in engineering, medicine, and research.",
    subjects: {
      core: ["Physics", "Chemistry", "English"],
      electives: ["Mathematics", "Biology", "Computer Science", "Biotechnology"]
    },
    exams: [
      { name: "National Talent Search Examination (NTSE)", body: "NCERT" },
      { name: "Kishore Vaigyanik Protsahan Yojana (KVPY)", body: "IISc" },
      { name: "Science Olympiads (Physics, Chemistry, Biology)", body: "HBCSE" },
      { name: "National Science Olympiad (NSO)", body: "SOF" }
    ]
  },
  {
    name: "Commerce",
    icon: Briefcase,
    description: "Provides a foundation in business, finance, and economics. Prepares for careers in accounting, banking, and management.",
     subjects: {
      core: ["Accountancy", "Business Studies", "Economics", "English"],
      electives: ["Mathematics", "Informatics Practices", "Entrepreneurship", "Legal Studies"]
    },
    exams: [
      { name: "Commerce Olympiad", body: "Commerce Teachers' Foundation" },
      { name: "National Accounting Talent Search", body: "ICA" },
      { name: "International Economics Olympiad (IEO)", body: "SOF" }
    ]
  },
  {
    name: "Arts / Humanities",
    icon: Palette,
    description: "Offers a broad study of human culture, society, and history. Leads to diverse careers in civil services, law, media, and more.",
     subjects: {
      core: ["History", "Political Science", "Geography", "English"],
      electives: ["Sociology", "Psychology", "Economics", "Home Science", "Fine Arts"]
    },
    exams: [
       { name: "National Level Social Science Exhibition", body: "NCERT" },
       { name: "Geography Olympiad (GeoGenius)", body: "iGeO" },
       { name: "History Olympiad", body: "International History Olympiad" }
    ]
  }
];


// Data for Post +2 Students (Undergraduates and beyond)
export interface CareerPath {
    degree: string;
    icon: LucideIcon;
    description: string;
    subjects: string[];
    topColleges: string[];
    potentialJobs: {
        title: string;
        avgSalary: string;
    }[];
    higherEducation: string[];
    industries: string[];
    governmentExams?: {
        name: string;
        body: string;
        eligibility: string;
    }[];
}

export const careerPaths: CareerPath[] = [
  {
    degree: "Bachelor of Technology (B.Tech) - Computer Science",
    icon: Brain,
    description: "A comprehensive program on computing, algorithms, and software development, preparing for high-demand tech roles.",
    subjects: ["Data Structures & Algorithms", "Operating Systems", "Database Management Systems", "Computer Networks", "Artificial Intelligence", "Software Engineering"],
    topColleges: ["IIT Bombay", "IIT Delhi", "IIT Madras", "IIIT Hyderabad", "NIT Trichy"],
    potentialJobs: [
      { title: "Software Development Engineer", avgSalary: "₹8-15 LPA" },
      { title: "Data Scientist", avgSalary: "₹10-20 LPA" },
      { title: "Machine Learning Engineer", avgSalary: "₹9-18 LPA" },
      { title: "Cybersecurity Analyst", avgSalary: "₹6-12 LPA" }
    ],
    higherEducation: ["M.Tech in Computer Science", "MS from abroad", "MBA"],
    industries: ["Information Technology", "E-commerce", "Fintech", "Healthcare Tech", "Consulting"],
    governmentExams: [
        { name: "UPSC Civil Services Exam (IAS/IPS/IFS)", body: "UPSC", eligibility: "After graduation" },
        { name: "SSC Combined Graduate Level (CGL)", body: "SSC", eligibility: "After graduation" },
        { name: "GATE", body: "IITs/IISc", eligibility: "For M.Tech admissions and PSU jobs" },
        { name: "ISRO/DRDO Scientist", body: "ISRO/DRDO", eligibility: "After B.Tech/M.Tech, specific criteria apply" }
    ]
  },
   {
    degree: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
    icon: HeartPulse,
    description: "The foundational medical degree to become a doctor, covering anatomy, pharmacology, and clinical practice.",
    subjects: ["Anatomy", "Physiology", "Biochemistry", "Pharmacology", "Pathology", "Community Medicine", "Surgery", "Pediatrics"],
    topColleges: ["AIIMS Delhi", "CMC Vellore", "AFMC Pune", "JIPMER Puducherry"],
    potentialJobs: [
      { title: "General Physician", avgSalary: "₹6-12 LPA" },
      { title: "Specialist Doctor (e.g., Cardiologist)", avgSalary: "₹15-50+ LPA" },
      { title: "Medical Officer (Government)", avgSalary: "₹8-15 LPA" },
      { title: "Hospital Administrator", avgSalary: "₹10-25 LPA" }
    ],
    higherEducation: ["MD/MS (Doctor of Medicine/Master of Surgery)", "Diploma Courses", "Fellowships"],
    industries: ["Hospitals (Public & Private)", "Private Practice", "Medical Research", "Pharmaceuticals", "Healthcare Management"],
    governmentExams: [
        { name: "UPSC Combined Medical Services (CMS)", body: "UPSC", eligibility: "Final year or after MBBS" },
        { name: "State Public Service Commission (PSC) Medical Officer", body: "State PSCs", eligibility: "After MBBS" },
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After MBBS" }
    ]
  },
  {
    degree: "Bachelor of Commerce (B.Com Hons)",
    icon: Calculator,
    description: "A specialized degree in commerce, providing in-depth knowledge of accounting, finance, taxation, and corporate law.",
    subjects: ["Financial Accounting", "Corporate Accounting", "Income Tax Law", "Business Statistics", "Macroeconomics", "Auditing and Corporate Governance"],
    topColleges: ["Shri Ram College of Commerce (SRCC), DU", "Hindu College, DU", "Loyola College, Chennai", "St. Xavier's College, Mumbai"],
    potentialJobs: [
      { title: "Chartered Accountant (CA)", avgSalary: "₹7-25 LPA+" },
      { title: "Financial Analyst", avgSalary: "₹5-12 LPA" },
      { title: "Investment Banker", avgSalary: "₹10-30 LPA+" },
      { title: "Tax Consultant", avgSalary: "₹6-15 LPA" }
    ],
    higherEducation: ["M.Com", "MBA (Finance)", "Chartered Accountancy (CA)", "CFA"],
    industries: ["Banking & Finance", "Accounting & Auditing Firms (Big 4)", "Investment Banking", "Insurance", "Management Consulting"],
     governmentExams: [
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "SSC Combined Graduate Level (CGL)", body: "SSC", eligibility: "After graduation" },
        { name: "RBI Grade B Officer", body: "RBI", eligibility: "After graduation" },
        { name: "IBPS PO / Clerk", body: "IBPS", eligibility: "After graduation" }
    ]
  },
  {
    degree: "Bachelor of Arts (B.A Hons) - Economics",
    icon: DollarSign,
    description: "A rigorous study of economic theories, econometrics, and policy analysis, preparing for roles in finance, policy-making, and data analysis.",
    subjects: ["Microeconomics", "Macroeconomics", "Econometrics", "Indian Economy", "Development Economics", "Mathematical Methods for Economics"],
    topColleges: ["St. Stephen's College, DU", "Shri Ram College of Commerce (SRCC), DU", "Loyola College, Chennai", "Christ University, Bangalore"],
    potentialJobs: [
      { title: "Economic Analyst", avgSalary: "₹6-14 LPA" },
      { title: "Data Analyst", avgSalary: "₹5-12 LPA" },
      { title: "Policy Researcher", avgSalary: "₹5-10 LPA" },
      { title: "Management Consultant", avgSalary: "₹12-25 LPA+" }
    ],
    higherEducation: ["M.A. in Economics (DSE, ISI)", "MBA", "Ph.D. in Economics"],
    industries: ["Consulting", "Finance", "Research & Think Tanks", "Government (RBI, NITI Aayog)", "Data Analytics"],
     governmentExams: [
        { name: "Indian Economic Service (IES)", body: "UPSC", eligibility: "After Post-graduation in Economics" },
        { name: "RBI Grade B (DEPR)", body: "RBI", eligibility: "After Post-graduation in Economics" },
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "NITI Aayog Young Professional", body: "NITI Aayog", eligibility: "Varies, often requires Masters" }
    ]
  },
   {
    degree: "Bachelor of Laws (LLB / BA LLB)",
    icon: Gavel,
    description: "A professional degree that trains students in legal principles, jurisprudence, and litigation.",
    subjects: ["Constitutional Law", "Criminal Law", "Contract Law", "Family Law", "Corporate Law", "Law of Torts", "Evidence Act"],
    topColleges: ["National Law School of India University (NLSIU), Bangalore", "NALSAR University of Law, Hyderabad", "Faculty of Law, DU"],
    potentialJobs: [
      { title: "Corporate Lawyer", avgSalary: "₹7-18 LPA" },
      { title: "Litigation Lawyer", avgSalary: "Varies widely" },
      { title: "Judicial Officer / Judge", avgSalary: "₹10-25 LPA" },
      { title: "Legal Advisor", avgSalary: "₹6-15 LPA" }
    ],
    higherEducation: ["LLM (Master of Laws)", "MBA", "Specialized Diplomas"],
    industries: ["Law Firms", "Corporate Legal Departments", "Judiciary", "Consulting", "Intellectual Property Rights"],
    governmentExams: [
        { name: "Judicial Services Examination (PCS-J)", body: "State High Courts", eligibility: "After LLB" },
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "JAG Officer (Judge Advocate General)", body: "Indian Armed Forces", eligibility: "After LLB" }
    ]
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    icon: Building,
    description: "A professional degree focused on business management fundamentals, ideal for aspiring entrepreneurs and corporate leaders.",
    subjects: ["Principles of Management", "Financial Accounting", "Marketing Management", "Human Resource Management", "Business Law", "Operations Management"],
    topColleges: ["Shaheed Sukhdev College of Business Studies, DU", "NMIMS, Mumbai", "Christ University, Bangalore", "IIM Indore (Integrated Program)"],
    potentialJobs: [
      { title: "Business Development Manager", avgSalary: "₹5-12 LPA" },
      { title: "Marketing Manager", avgSalary: "₹6-15 LPA" },
      { title: "Operations Manager", avgSalary: "₹7-16 LPA" },
      { title: "HR Business Partner", avgSalary: "₹6-14 LPA" }
    ],
    higherEducation: ["Master of Business Administration (MBA)", "Post Graduate Diploma in Management (PGDM)"],
    industries: ["General Management", "Marketing & Sales", "FMCG", "Retail", "Startups"],
     governmentExams: [
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "SSC CGL", body: "SSC", eligibility: "After graduation" },
        { name: "Bank PO", body: "IBPS/SBI", eligibility: "After graduation" }
    ]
  },
    {
    degree: "Bachelor of Design (B.Des)",
    icon: Paintbrush,
    description: "A creative degree focused on various design disciplines like graphic, product, fashion, and user experience (UX) design.",
    subjects: ["Design Fundamentals", "Visual Communication", "Ergonomics", "Design Thinking", "Material Studies", "User Interface Design"],
    topColleges: ["National Institute of Design (NID)", "Industrial Design Centre (IDC), IIT Bombay", "NIFT"],
    potentialJobs: [
      { title: "UX/UI Designer", avgSalary: "₹6-18 LPA" },
      { title: "Graphic Designer", avgSalary: "₹4-10 LPA" },
      { title: "Product Designer", avgSalary: "₹7-20 LPA" },
      { title: "Fashion Designer", avgSalary: "Varies widely" }
    ],
    higherEducation: ["M.Des (Master of Design)", "Specialized courses in UX/UI"],
    industries: ["Information Technology", "E-commerce", "Advertising", "Fashion & Apparel", "Product Manufacturing"],
    governmentExams: [
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "CEED", body: "IIT Bombay", eligibility: "For M.Des admissions" }
    ]
  },
  {
    degree: "Bachelor of Science (B.Sc) - Physics",
    icon: FlaskConical,
    description: "Focuses on the fundamental principles of physics, from classical mechanics to quantum theory, for research and technical careers.",
    subjects: ["Classical Mechanics", "Electromagnetism", "Quantum Mechanics", "Thermodynamics", "Solid State Physics", "Nuclear Physics"],
    topColleges: ["St. Stephen's College, DU", "Hindu College, DU", "Loyola College, Chennai", "IISc Bangalore"],
     potentialJobs: [
      { title: "Research Scientist", avgSalary: "₹6-15 LPA" },
      { title: "Data Scientist", avgSalary: "₹8-18 LPA" },
      { title: "Technical Officer (e.g., ISRO, DRDO)", avgSalary: "₹7-12 LPA" },
      { title: "Physics Teacher/Professor", avgSalary: "₹5-12 LPA+" }
    ],
    higherEducation: ["M.Sc. in Physics", "Ph.D. in Physics", "M.Tech in related fields", "MCA"],
    industries: ["Research & Development (R&D)", "Education", "Government Scientific Organizations", "Data Science", "Energy Sector"],
     governmentExams: [
        { name: "BARC Scientist", body: "BARC", eligibility: "After M.Sc. Physics" },
        { name: "UPSC Geoscientist Exam", body: "UPSC", eligibility: "After M.Sc. Physics" },
        { name: "ISRO/DRDO Scientist", body: "ISRO/DRDO", eligibility: "After M.Sc. Physics" }
    ]
  },
  {
    degree: "Bachelor of Arts (B.A) - Journalism & Mass Comm",
    icon: BookCopy,
    description: "Prepares students for careers in media, covering print, broadcast, and digital journalism, advertising, and public relations.",
    subjects: ["Reporting and Editing", "Media Laws and Ethics", "Advertising and Public Relations", "Digital Media Production", "Communication Theories"],
    topColleges: ["Delhi College of Arts and Commerce, DU", "Symbiosis Institute of Media & Communication, Pune", "Christ University, Bangalore"],
    potentialJobs: [
      { title: "Journalist / Reporter", avgSalary: "₹3-8 LPA" },
      { title: "Content Strategist", avgSalary: "₹5-12 LPA" },
      { title: "Public Relations Executive", avgSalary: "₹4-10 LPA" },
      { title: "Social Media Manager", avgSalary: "₹4-9 LPA" }
    ],
    higherEducation: ["M.A. in Journalism & Mass Communication", "PG Diploma in Advertising/PR"],
    industries: ["Media & News Houses", "Advertising Agencies", "Public Relations Firms", "Corporate Communications", "Digital Marketing"],
     governmentExams: [
        { name: "IIMC PG Diploma Entrance", body: "IIMC", eligibility: "For post-graduate courses" },
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" }
    ]
  },
    {
    degree: "Bachelor of Hotel Management (BHM)",
    icon: Hotel,
    description: "A professional degree focusing on the hospitality industry, including hotel operations, food production, and event management.",
    subjects: ["Food Production", "Front Office Operations", "Housekeeping", "Food & Beverage Service", "Hotel Accountancy", "Event Management"],
    topColleges: ["IHM Pusa (Delhi)", "IHM Mumbai", "WGSHA Manipal"],
    potentialJobs: [
      { title: "Hotel Manager", avgSalary: "₹5-15 LPA" },
      { title: "Event Manager", avgSalary: "₹4-10 LPA" },
      { title: "Chef", avgSalary: "Varies widely" },
      { title: "Airline Cabin Crew", avgSalary: "₹5-12 LPA" }
    ],
    higherEducation: ["M.Sc. in Hotel Management", "MBA in Hospitality Management"],
    industries: ["Hotels & Resorts", "Aviation", "Cruise Lines", "Event Management", "Quick Service Restaurants (QSRs)"],
    governmentExams: [
        { name: "UPSC Civil Services Exam", body: "UPSC", eligibility: "After graduation" },
        { name: "FCI Manager", body: "FCI", eligibility: "After graduation" },
        { name: "State Tourism Department Roles", body: "State PSCs", eligibility: "After graduation" }
    ]
  }
];



export const colleges = [
  {
    id: 1,
    name: "Delhi University",
    location: "New Delhi, Delhi",
    cutOff: "95-99%",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.Sc.", "B.Com.", "B.A."],
    image: "https://picsum.photos/600/400?random=1",
    "data-ai-hint": "university campus"
  },
  {
    id: 2,
    name: "Mumbai University",
    location: "Mumbai, Maharashtra",
    cutOff: "92-98%",
    medium: "English, Marathi",
    facilities: ["Library", "Labs", "Wi-Fi"],
    programs: ["B.Sc.", "B.Com.", "BBA"],
    image: "https://picsum.photos/600/400?random=2",
    "data-ai-hint": "college building"
  },
  {
    id: 3,
    name: "Banaras Hindu University",
    location: "Varanasi, Uttar Pradesh",
    cutOff: "Entrance Exam Based",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Sc.", "B.A.", "B.Com."],
    image: "https://picsum.photos/600/400?random=3",
    "data-ai-hint": "historic university"
  },
  {
    id: 4,
    name: "University of Calcutta",
    location: "Kolkata, West Bengal",
    cutOff: "90-97%",
    medium: "English, Bengali",
    facilities: ["Library", "Labs"],
    programs: ["B.Sc.", "B.A.", "B.Com."],
    image: "https://picsum.photos/600/400?random=4",
    "data-ai-hint": "old campus"
  },
   {
    id: 5,
    name: "Jawaharlal Nehru University (JNU)",
    location: "New Delhi, Delhi",
    cutOff: "Entrance Exam Based",
    medium: "English",
    facilities: ["Hostel", "Library", "Wi-Fi", "Sports Complex"],
    programs: ["B.A. (Hons.) in Foreign Languages", "Integrated B.Sc-M.Sc"],
    image: "https://picsum.photos/600/400?random=5",
    "data-ai-hint": "modern university"
  },
  {
    id: 6,
    name: "Anna University",
    location: "Chennai, Tamil Nadu",
    cutOff: "Entrance Exam Based (TNEA)",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.E.", "B.Tech"],
    image: "https://picsum.photos/600/400?random=6",
    "data-ai-hint": "engineering college"
  }
];


export const timelineEvents = [
    {
        id: 1,
        title: "Common University Entrance Test (CUET) Application",
        date: "2024-08-15",
        description: "Application window for CUET-UG opens. Ensure all documents are ready.",
        type: "application",
        icon: FileText
    },
    {
        id: 2,
        title: "National Scholarship Portal (NSP) Opens",
        date: "2024-09-01",
        description: "Central and State government scholarships are available. Check eligibility criteria.",
        type: "scholarship",
        icon: DollarSign
    },
    {
        id: 3,
        title: "Delhi University - First Cut-off List",
        date: "2024-09-20",
        description: "First admission list for undergraduate courses will be released. Check college websites.",
        type: "admission",
        icon: Landmark
    },
     {
        id: 4,
        title: "JEE Advanced Registration",
        date: "2024-09-25",
        description: "Registration for JEE Advanced begins for eligible candidates who cleared JEE Main.",
        type: "application",
        icon: FileText
    },
    {
        id: 5,
        title: "Last Day for NSP Scholarship Application",
        date: "2024-10-30",
        description: "Final day to submit applications for all scholarships on the National Scholarship Portal.",
        type: "scholarship",
        icon: DollarSign
    },
     {
        id: 6,
        title: "University of Mumbai - Admission Counselling",
        date: "2024-11-05",
        description: "Counselling sessions for various undergraduate programs commence.",
        type: "admission",
        icon: Landmark
    }
];

export const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "History", "Geography", "Economics", "Political Science", "Accountancy", "Business Studies"];
export const gradeLevels = ["11th Grade", "12th Grade", "Undergraduate"];
export const learningStyles = ["Visual", "Auditory", "Kinesthetic", "Reading/Writing"];

export const mentors = [
  {
    id: 1,
    name: "Aditya Sharma",
    title: "Senior Software Engineer",
    company: "Google",
    bio: "Aditya is a seasoned software engineer with over 10 years of experience in building scalable systems. He is passionate about mentoring young talent and helping them navigate the tech industry.",
    expertise: ["System Design", "Cloud Computing", "Career Growth in Tech"],
    image: "https://picsum.photos/200/200?random=11",
    "data-ai-hint": "professional headshot man"
  },
  {
    id: 2,
    name: "Priya Singh",
    title: "Product Manager",
    company: "Microsoft",
    bio: "Priya has a knack for understanding user needs and translating them into successful products. She has launched several high-impact features and enjoys sharing her product management knowledge.",
    expertise: ["Product Strategy", "User Research", "Agile Methodologies"],
    image: "https://picsum.photos/200/200?random=12",
    "data-ai-hint": "professional headshot woman"
  },
  {
    id: 3,
    name: "Rahul Verma",
    title: "Data Scientist",
    company: "Amazon",
    bio: "Rahul specializes in machine learning and data analytics. He is driven by data and is always exploring new ways to extract meaningful insights. He can guide students interested in a data-centric career.",
    expertise: ["Machine Learning", "Data Visualization", "Python"],
    image: "https://picsum.photos/200/200?random=13",
    "data-ai-hint": "professional headshot tech"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    title: "Chartered Accountant",
    company: "Deloitte",
    bio: "Sneha is a qualified CA with extensive experience in auditing and taxation. She provides practical advice for students aspiring to build a career in finance and accounting.",
    expertise: ["Auditing", "Corporate Finance", "Taxation"],
    image: "https://picsum.photos/200/200?random=14",
    "data-ai-hint": "professional corporate woman"
  },
  {
    id: 5,
    name: "Vikram Kumar",
    title: "Marketing Director",
    company: "Procter & Gamble",
    bio: "Vikram is a marketing veteran with a deep understanding of brand building and digital marketing. He loves to mentor students on creating compelling marketing campaigns.",
    expertise: ["Brand Management", "Digital Marketing", "Consumer Behavior"],
    image: "https://picsum.photos/200/200?random=15",
    "data-ai-hint": "marketing director"
  },
  {
    id: 6,
    name: "Anjali Mehta",
    title: "Journalist",
    company: "The Times of India",
    bio: "Anjali has been a journalist for over 15 years, covering everything from politics to human-interest stories. She is a strong advocate for ethical journalism and can guide aspiring writers.",
    expertise: ["Investigative Journalism", "Content Writing", "Media Ethics"],
    image: "https://picsum.photos/200/200?random=16",
    "data-ai-hint": "journalist woman"
  }
];

export const studyBuddies = [
  {
    id: 1,
    name: "Rohan Gupta",
    location: "New Delhi, Delhi",
    grade: "12th Grade",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    bio: "Aspiring engineer, loves solving complex problems. Looking for a study partner to crack the competitive exams. Let's learn and grow together!",
    image: "https://picsum.photos/200/200?random=21",
    "data-ai-hint": "indian student male"
  },
  {
    id: 2,
    name: "Aisha Khan",
    location: "Mumbai, Maharashtra",
    grade: "Undergraduate - B.Com",
    subjects: ["Accountancy", "Economics", "Business Studies"],
    bio: "Future finance whiz! I enjoy discussing economic theories and analyzing company accounts. Let's team up for group studies and case discussions.",
    image: "https://picsum.photos/200/200?random=22",
    "data-ai-hint": "indian student female"
  },
  {
    id: 3,
    name: "Siddharth Menon",
    location: "Chennai, Tamil Nadu",
    grade: "12th Grade",
    subjects: ["Biology", "Chemistry"],
    bio: "Passionate about medicine and biology. I make detailed notes and love to teach concepts to others to strengthen my own understanding.",
    image: "https://picsum.photos/200/200?random=23",
    "data-ai-hint": "student with books"
  },
  {
    id: 4,
    name: "Ishita Patel",
    location: "Ahmedabad, Gujarat",
    grade: "11th Grade",
    subjects: ["History", "Political Science", "Geography"],
    bio: "Humanities enthusiast who loves debates and discussions. Looking for someone to explore historical events and political systems with.",
    image: "https://picsum.photos/200/200?random=24",
    "data-ai-hint": "female student smiling"
  },
  {
    id: 5,
    name: "Karan Singh",
    location: "Kolkata, West Bengal",
    grade: "Undergraduate - B.A. English",
    subjects: ["English Literature", "History"],
    bio: "A bookworm who enjoys analyzing literature. Looking for a buddy to discuss classic novels and historical contexts. Coffee and books are a perfect combo!",
    image: "https://picsum.photos/200/200?random=25",
    "data-ai-hint": "male student library"
  },
  {
    id: 6,
    name: "Neha Sharma",
    location: "New Delhi, Delhi",
    grade: "12th Grade",
    subjects: ["Mathematics", "Physics"],
    bio: "Mathlete and physics geek. I believe in practice and solving as many problems as possible. Need a partner for late-night study sessions.",
    image: "https://picsum.photos/200/200?random=26",
    "data-ai-hint": "student studying"
  }
];
