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

export const post12thPaths = {
    science: {
        courses: [
            { name: "BE/B.Tech", link: "https://www.careers360.com/courses/b-tech-bachelor-of-technology", specializations: ["Computer Science", "Mechanical", "Electrical", "Civil", "IT", "Aerospace"] },
            { name: "Bachelor of Architecture (B.Arch)", link: "https://www.careers360.com/courses/b-arch-bachelor-of-architecture" },
            { name: "BSc (Science)", link: "https://collegedunia.com/courses/bachelor-of-science-bsc", specializations: ["Physics", "Chemistry", "Mathematics", "Botany", "Zoology"] },
            { name: "BCA (IT & Software)", link: "https://www.careers360.com/courses/bca-bachelor-of-computer-applications" },
            { name: "MBBS", link: "https://collegedunia.com/courses/bachelor-of-medicine-bachelor-of-surgery-mbbs" },
            { name: "Bachelor of Pharmacy (B.Pharma)", link: "https://www.careers360.com/courses/b-pharm-bachelor-of-pharmacy" }
        ],
        exams: [
            { name: "JEE Main & Advanced", description: "For Engineering (IITs, NITs)", link: "https://jeemain.nta.nic.in/" },
            { name: "NEET UG", description: "For Medical and Dental", link: "https://exams.nta.ac.in/NEET/" },
            { name: "NATA", description: "For Architecture", link: "https://www.nata.in/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
            { name: "NEST", description: "For Science Education & Research", link: "https://www.nestexam.in/" },
        ]
    },
    commerce: {
        courses: [
            { name: "BCom (Hons)", link: "https://collegedunia.com/courses/bachelor-of-commerce-bcom-hons" },
            { name: "BCom (General)", link: "https://www.careers360.com/courses/bcom-bachelor-of-commerce" },
            { name: "BBA/BMS", link: "https://www.careers360.com/courses/bba-bachelor-of-business-administration", specializations: ["Finance", "Marketing", "Human Resources"] },
            { name: "Chartered Accountancy (CA)", link: "https://www.icai.org/" },
            { name: "Company Secretary (CS)", link: "https://www.icsi.edu/" }
        ],
        exams: [
            { name: "CA Foundation", description: "For Chartered Accountancy", link: "https://www.icai.org/" },
            { name: "CS Executive Entrance Test (CSEET)", description: "For Company Secretary", link: "https://www.icsi.edu/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
        ]
    },
    arts: {
        courses: [
            { name: "BA (Humanities & Social Sciences)", link: "https://www.careers360.com/courses/bachelor-of-arts-ba", specializations: ["History", "Political Science", "Sociology", "Psychology", "Economics"] },
            { name: "BA in Arts (Fine/Visual/Performing)", link: "https://collegedunia.com/courses/bachelor-of-arts-ba-fine-arts" },
            { name: "BDes in Design", link: "https://www.careers360.com/courses/b-des-bachelor-of-design", specializations: ["Fashion Design", "Product Design", "Graphic Design"] },
            { name: "BA LLB (Integrated Law)", link: "https://www.careers360.com/courses/ba-llb-dual-degree" },
            { name: "Bachelor of Journalism & Mass Communication (BJMC)", link: "https://collegedunia.com/courses/bachelor-of-journalism-and-mass-communication-bjmc" },
            { name: "BHM in Hospitality & Travel", link: "https://www.careers360.com/courses/bhm-bachelor-of-hotel-management" },
        ],
        exams: [
            { name: "CLAT, AILET, LSAT", description: "For Law Admissions", link: "https://consortiumofnlus.ac.in/" },
            { name: "NID/NIFT/UCEED", description: "For Design Admissions", link: "https://admissions.nid.edu/" },
            { name: "NCHMCT JEE", description: "For Hospitality Admissions", link: "https://nchmjee.nta.nic.in/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
        ]
    }
};


export const colleges = [
  {
    id: 1,
    name: "University of Delhi (DU)",
    location: "New Delhi, Delhi",
    cutOff: "95-99%",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Sc.", "B.Com.", "B.A."],
    image: "https://picsum.photos/600/400?random=1",
    "data-ai-hint": "university campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14002.52766324673!2d77.2029517444319!3d28.67087958448984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd068ae3ef1d%3A0x8673321494a8785!2sUniversity%20of%20Delhi!5e0!3m2!1sen!2sin!4v1700000000001"
  },
  {
    id: 2,
    name: "University of Mumbai",
    location: "Mumbai, Maharashtra",
    cutOff: "92-98%",
    medium: "English, Marathi",
    facilities: ["Library", "Labs", "Wi-Fi", "Canteen"],
    programs: ["B.Sc.", "B.Com.", "BBA"],
    image: "https://picsum.photos/600/400?random=2",
    "data-ai-hint": "college building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.673891458925!2d72.8336338148998!3d18.98935398713745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ceec3c8f8d67%3A0x4c2174a73644b77!2sUniversity%20of%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000002"
  },
  {
    id: 3,
    name: "Banaras Hindu University (BHU)",
    location: "Varanasi, Uttar Pradesh",
    cutOff: "Entrance Exam Based",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Sc.", "B.A.", "B.Com.", "B.Tech"],
    image: "https://picsum.photos/600/400?random=3",
    "data-ai-hint": "historic university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115408.35829910419!2d82.89801014335937!3d25.26767570000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e322364211111%3A0x51a6699335d5756a!2sBanaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1700000000003"
  },
  {
    id: 4,
    name: "University of Calcutta",
    location: "Kolkata, West Bengal",
    cutOff: "90-97%",
    medium: "English, Bengali",
    facilities: ["Library", "Labs", "Hostel"],
    programs: ["B.Sc.", "B.A.", "B.Com."],
    image: "https://picsum.photos/600/400?random=4",
    "data-ai-hint": "old campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.159334795914!2d88.3614828154133!3d22.57321078518296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027641865c4f6d%3A0x1d368943f11059c2!2sUniversity%20of%20Calcutta!5e0!3m2!1sen!2sin!4v1700000000004"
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
    "data-ai-hint": "modern university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14018.36855194488!2d77.1601614444274!3d28.55243144211153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1dfa9814a511%3A0x1aaa71342a433533!2sJawaharlal%20Nehru%20University!5e0!3m2!1sen!2sin!4v1700000000005"
  },
  {
    id: 6,
    name: "Anna University",
    location: "Chennai, Tamil Nadu",
    cutOff: "Entrance Exam Based (TNEA)",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.E.", "B.Tech", "M.Tech"],
    image: "https://picsum.photos/600/400?random=6",
    "data-ai-hint": "engineering college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.214151307133!2d80.2363114148225!3d13.02220499082264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679f0d4a72db%3A0x69315a5ba3eb4648!2sAnna%20University!5e0!3m2!1sen!2sin!4v1700000000006"
  },
  {
    id: 7,
    name: "IIT Bombay",
    location: "Mumbai, Maharashtra",
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Tech", "M.Tech", "B.Des"],
    image: "https://picsum.photos/600/400?random=7",
    "data-ai-hint": "tech institute",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9696957813736!2d72.9135081148914!3d19.10901598706915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7f353a55555%3A0xdd2427f7b34b86c!2sIndian%20Institute%20of%20Technology%20Bombay!5e0!3m2!1sen!2sin!4v1700000000007"
  },
  {
    id: 8,
    name: "IIT Madras",
    location: "Chennai, Tamil Nadu",
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Research Park"],
    programs: ["B.Tech", "Dual Degree", "M.Sc"],
    image: "https://picsum.photos/600/400?random=8",
    "data-ai-hint": "research park",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.618641778938!2d80.2295624148222!3d12.99628049084003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52670000000001%3A0x1b8cd33a61f8f537!2sIndian%20Institute%20of%20Technology%20Madras!5e0!3m2!1sen!2sin!4v1700000000008"
  },
  {
    id: 9,
    name: "Jadavpur University",
    location: "Kolkata, West Bengal",
    cutOff: "Entrance Exam (WBJEE)",
    medium: "English, Bengali",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.E.", "B.A.", "B.Sc."],
    image: "https://picsum.photos/600/400?random=9",
    "data-ai-hint": "university building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.452792336338!2d88.3683838154124!3d22.52488318520845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02713f2ff1123f%3A0x675a8947ac527c9!2sJadavpur%20University!5e0!3m2!1sen!2sin!4v1700000000009"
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

    
