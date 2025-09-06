import { GraduationCap, Briefcase, Building, FileText, Calendar, Landmark, DollarSign } from "lucide-react";

export const careerPaths = [
  {
    degree: "Bachelor of Science (B.Sc.)",
    icon: GraduationCap,
    description: "Focuses on scientific principles and research, preparing for careers in technology, healthcare, and research.",
    details: {
      industries: ["Information Technology", "Healthcare & Pharmaceuticals", "Research & Development", "Biotechnology", "Environmental Science"],
      jobs: ["Software Developer", "Data Scientist", "Research Scientist", "Lab Technician", "Clinical Researcher", "Environmental Consultant"],
      higherEducation: ["Master of Science (M.Sc.)", "Ph.D. in a specialized scientific field", "Master of Computer Applications (MCA)"],
    }
  },
  {
    degree: "Bachelor of Commerce (B.Com.)",
    icon: Briefcase,
    description: "Provides a strong foundation in commerce, finance, and accounting for careers in business and finance.",
    details: {
      industries: ["Banking & Finance", "Accounting & Auditing", "Insurance", "E-commerce", "Management Consulting"],
      jobs: ["Chartered Accountant (CA)", "Financial Analyst", "Investment Banker", "Tax Consultant", "Marketing Manager"],
      higherEducation: ["Master of Commerce (M.Com.)", "MBA (Finance)", "Certified Financial Analyst (CFA)"],
    }
  },
  {
    degree: "Bachelor of Arts (B.A.)",
    icon: FileText,
    description: "Offers a broad education in humanities and social sciences, leading to diverse careers in public service, media, and education.",
    details: {
      industries: ["Media & Journalism", "Public Administration", "Education", "Social Work", "Law", "Marketing & Advertising"],
      jobs: ["Journalist", "Civil Servant (IAS, IPS)", "Teacher/Professor", "Content Writer", "Lawyer", "HR Manager"],
      higherEducation: ["Master of Arts (M.A.)", "Master of Social Work (MSW)", "LL.B", "Bachelor of Education (B.Ed.)"],
    }
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    icon: Building,
    description: "A professional degree focused on business management and administration, ideal for aspiring entrepreneurs and managers.",
    details: {
      industries: ["General Management", "Marketing & Sales", "Human Resources", "Retail", "Entrepreneurship"],
      jobs: ["Business Development Manager", "Operations Manager", "Marketing Executive", "Human Resources Specialist", "Startup Founder"],
      higherEducation: ["Master of Business Administration (MBA)", "Post Graduate Diploma in Management (PGDM)"],
    }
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
    "data-ai-hint": "professional headshot"
  },
  {
    id: 2,
    name: "Priya Singh",
    title: "Product Manager",
    company: "Microsoft",
    bio: "Priya has a knack for understanding user needs and translating them into successful products. She has launched several high-impact features and enjoys sharing her product management knowledge.",
    expertise: ["Product Strategy", "User Research", "Agile Methodologies"],
    image: "https://picsum.photos/200/200?random=12",
    "data-ai-hint": "professional headshot"
  },
  {
    id: 3,
    name: "Rahul Verma",
    title: "Data Scientist",
    company: "Amazon",
    bio: "Rahul specializes in machine learning and data analytics. He is driven by data and is always exploring new ways to extract meaningful insights. He can guide students interested in a data-centric career.",
    expertise: ["Machine Learning", "Data Visualization", "Python"],
    image: "https://picsum.photos/200/200?random=13",
    "data-ai-hint": "professional headshot"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    title: "Chartered Accountant",
    company: "Deloitte",
    bio: "Sneha is a qualified CA with extensive experience in auditing and taxation. She provides practical advice for students aspiring to build a career in finance and accounting.",
    expertise: ["Auditing", "Corporate Finance", "Taxation"],
    image: "https://picsum.photos/200/200?random=14",
    "data-ai-hint": "professional headshot"
  },
  {
    id: 5,
    name: "Vikram Kumar",
    title: "Marketing Director",
    company: "Procter & Gamble",
    bio: "Vikram is a marketing veteran with a deep understanding of brand building and digital marketing. He loves to mentor students on creating compelling marketing campaigns.",
    expertise: ["Brand Management", "Digital Marketing", "Consumer Behavior"],
    image: "https://picsum.photos/200/200?random=15",
    "data-ai-hint": "professional headshot"
  },
  {
    id: 6,
    name: "Anjali Mehta",
    title: "Journalist",
    company: "The Times of India",
    bio: "Anjali has been a journalist for over 15 years, covering everything from politics to human-interest stories. She is a strong advocate for ethical journalism and can guide aspiring writers.",
    expertise: ["Investigative Journalism", "Content Writing", "Media Ethics"],
    image: "https://picsum.photos/200/200?random=16",
    "data-ai-hint": "professional headshot"
  }
];
