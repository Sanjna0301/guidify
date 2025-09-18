import { GraduationCap, Briefcase, Building, FileText, FlaskConical, Landmark, DollarSign, Brain, Palette, Calculator, BookOpen, Microscope, BookCopy, HeartPulse, Gavel, Paintbrush, Hotel, CalendarDays } from "lucide-react";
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
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai, Maharashtra",
    ranking: 3,
    fees: 228000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports", "Medical"],
    programs: ["B.Tech", "B.Des", "Dual Degree (B.Tech+M.Tech)"],
    image: "https://picsum.photos/600/400?random=1",
    "data-ai-hint": "tech institute",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9696957813736!2d72.9135081148914!3d19.10901598706915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7f353a55555%3A0xdd2427f7b34b86c!2sIndian%20Institute%20of%20Technology%20Bombay!5e0!3m2!1sen!2sin!4v1700000000007"
  },
  {
    id: 2,
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi, Delhi",
    ranking: 2,
    fees: 235000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports", "Incubation Cell"],
    programs: ["B.Tech", "Dual Degree (B.Tech+M.Tech)"],
    image: "https://picsum.photos/600/400?random=2",
    "data-ai-hint": "modern university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.349195657152!2d77.18973681508097!3d28.55929298244851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df6f5f5f5f5%3A0x2c1b979512345678!2sIndian%20Institute%20of%20Technology%20Delhi!5e0!3m2!1sen!2sin!4v1700000000010"
  },
  {
    id: 3,
    name: "Indian Institute of Technology Madras",
    location: "Chennai, Tamil Nadu",
    ranking: 1,
    fees: 220000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Research Park"],
    programs: ["B.Tech", "Dual Degree", "B.S", "M.Sc"],
    image: "https://picsum.photos/600/400?random=3",
    "data-ai-hint": "research park",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.618641778938!2d80.2295624148222!3d12.99628049084003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52670000000001%3A0x1b8cd33a61f8f537!2sIndian%20Institute%20of%20Technology%20Madras!5e0!3m2!1sen!2sin!4v1700000000008"
  },
  {
    id: 4,
    name: "All India Institute of Medical Sciences, Delhi",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 6875,
    cutOff: "NEET UG",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Hospital"],
    programs: ["MBBS", "B.Sc (Hons) Nursing", "B.Sc Paramedical"],
    image: "https://picsum.photos/600/400?random=4",
    "data-ai-hint": "hospital building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.702951163457!2d77.2064978150814!3d28.57865298243915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce27d8fffffff%3A0x28da5e5108f95a43!2sAll%20India%20Institute%20of%20Medical%20Sciences%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1700000000011"
  },
  {
    id: 5,
    name: "University of Delhi",
    location: "New Delhi, Delhi",
    ranking: 11,
    fees: 20000,
    cutOff: "CUET",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Sc.", "B.Com.", "B.A.", "B.A. (Hons)"],
    image: "https://picsum.photos/600/400?random=5",
    "data-ai-hint": "university campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14002.52766324673!2d77.2029517444319!3d28.67087958448984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd068ae3ef1d%3A0x8673321494a8785!2sUniversity%20of%20Delhi!5e0!3m2!1sen!2sin!4v1700000000001"
  },
  {
    id: 6,
    name: "Banaras Hindu University",
    location: "Varanasi, Uttar Pradesh",
    ranking: 5,
    fees: 15000,
    cutOff: "CUET",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Sc.", "B.A.", "B.Com.", "B.Tech"],
    image: "https://picsum.photos/600/400?random=6",
    "data-ai-hint": "historic university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115408.35829910419!2d82.89801014335937!3d25.26767570000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e322364211111%3A0x51a6699335d5756a!2sBanaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1700000000003"
  },
  {
    id: 7,
    name: "Jadavpur University",
    location: "Kolkata, West Bengal",
    ranking: 4,
    fees: 10000,
    cutOff: "WBJEE",
    medium: "English, Bengali",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.E.", "B.A.", "B.Sc.", "B.Pharm"],
    image: "https://picsum.photos/600/400?random=7",
    "data-ai-hint": "university building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.452792336338!2d88.3683838154124!3d22.52488318520845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02713f2ff1123f%3A0x675a8947ac527c9!2sJadavpur%20University!5e0!3m2!1sen!2sin!4v1700000000009"
  },
  {
    id: 8,
    name: "National Law School of India University",
    location: "Bengaluru, Karnataka",
    ranking: 1,
    fees: 375000,
    cutOff: "CLAT",
    medium: "English",
    facilities: ["Hostel", "Library", "Wi-Fi", "Moot Court Hall"],
    programs: ["B.A. LL.B (Hons.)", "LL.M."],
    image: "https://picsum.photos/600/400?random=8",
    "data-ai-hint": "law school",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.196316275817!2d77.5024458148218!3d12.95932499086438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f2a74c2d3b5%3A0x1d49e89791b869a8!2sNational%20Law%20School%20of%20India%20University!5e0!3m2!1sen!2sin!4v1700000000012"
  },
  {
    id: 9,
    name: "Hindu College",
    location: "New Delhi, Delhi",
    ranking: 2,
    fees: 25000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com (Hons)"],
    image: "https://picsum.photos/600/400?random=9",
    "data-ai-hint": "college building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sHindu%20College!5e0!3m2!1sen!2sin!4v1700000000013"
  },
  {
    id: 10,
    name: "St. Stephen's College",
    location: "New Delhi, Delhi",
    ranking: 4,
    fees: 42000,
    cutOff: "CUET + Interview",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Chapel"],
    programs: ["B.A.", "B.Sc.", "B.A. (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=10",
    "data-ai-hint": "historic college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.245842858597!2d77.21147811508375!3d28.68241098239695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9e1f57788d%3A0x1d3f9b29a4e3bde8!2sSt.%20Stephen's%20College!5e0!3m2!1sen!2sin!4v1700000000014"
  },
   {
    id: 11,
    name: "National Institute of Technology Tiruchirappalli",
    location: "Tiruchirappalli, Tamil Nadu",
    ranking: 9,
    fees: 150000,
    cutOff: "JEE Main",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Tech", "B.Arch"],
    image: "https://picsum.photos/600/400?random=11",
    "data-ai-hint": "tech campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.471556942857!2d78.7099498147983!3d10.8517208922699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5e6a9a99e9b%3A0x63c5a752252a1d2f!2sNational%20Institute%20of%20Technology%2C%20Tiruchirappalli!5e0!3m2!1sen!2sin!4v1700000000015"
  },
  {
    id: 12,
    name: "Indian Institute of Science",
    location: "Bengaluru, Karnataka",
    ranking: 1,
    fees: 18000,
    cutOff: "JEE Main/Advanced, NEET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.S. (Research)", "Integrated M.Sc."],
    image: "https://picsum.photos/600/400?random=12",
    "data-ai-hint": "science institute",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2798157745776!2d77.5649988148225!3d13.0177778908253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17d7b325b5fb%3A0x6567568589c3140!2sIndian%20Institute%20of%20Science!5e0!3m2!1sen!2sin!4v1700000000016"
  },
  {
    id: 13,
    name: "Jawaharlal Nehru University",
    location: "New Delhi, Delhi",
    ranking: 10,
    fees: 1350,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons) Foreign Languages", "Integrated M.Sc."],
    image: "https://picsum.photos/600/400?random=13",
    "data-ai-hint": "university protest",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.428739987823!2d77.16524381508092!3d28.55683998244933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df6f5f5f5f5%3A0x2c1b979512345678!2sJawaharlal%20Nehru%20University!5e0!3m2!1sen!2sin!4v1700000000017"
  },
  {
    id: 14,
    name: "Indian Institute of Technology Kanpur",
    location: "Kanpur, Uttar Pradesh",
    ranking: 4,
    fees: 229200,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Aerodrome"],
    programs: ["B.Tech", "B.S.", "Dual Degree"],
    image: "https://picsum.photos/600/400?random=14",
    "data-ai-hint": "institute campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.494793444053!2d80.2312218150359!3d26.47154498331998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c37d656333333%3A0x25143f635a964253!2sIndian%20Institute%20of%20Technology%20Kanpur!5e0!3m2!1sen!2sin!4v1700000000018"
  },
  {
    id: 15,
    name: "Indian Institute of Technology Kharagpur",
    location: "Kharagpur, West Bengal",
    ranking: 6,
    fees: 224000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Tech", "B.Arch", "Dual Degree"],
    image: "https://picsum.photos/600/400?random=15",
    "data-ai-hint": "campus building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.669866878951!2d87.3094898154133!3d22.32832998530937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d441dfffffffd%3A0x5a21bce4bce376a7!2sIndian%20Institute%20of%20Technology%20Kharagpur!5e0!3m2!1sen!2sin!4v1700000000019"
  },
  {
    id: 16,
    name: "Christian Medical College",
    location: "Vellore, Tamil Nadu",
    ranking: 3,
    fees: 153000,
    cutOff: "NEET UG",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["MBBS", "B.Sc Nursing", "BPT"],
    image: "https://picsum.photos/600/400?random=16",
    "data-ai-hint": "medical college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.42398506541!2d79.1557458148216!3d12.9449299908734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad47a36f78f9ff%3A0x1d21e8d8869f829!2sChristian%20Medical%20College%20Vellore!5e0!3m2!1sen!2sin!4v1700000000020"
  },
  {
    id: 17,
    name: "Miranda House",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 19800,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=17",
    "data-ai-hint": "womens college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sMiranda%20House!5e0!3m2!1sen!2sin!4v1700000000021"
  },
  {
    id: 18,
    name: "Loyola College",
    location: "Chennai, Tamil Nadu",
    ranking: 7,
    fees: 21000,
    cutOff: "Merit-based",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.A.", "B.Sc", "B.Com", "B.Voc"],
    image: "https://picsum.photos/600/400?random=18",
    "data-ai-hint": "college campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.678985160862!2d80.2319983148229!3d13.0563459907999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266144aaaaaab%3A0x89f8d5ed4f601e3c!2sLoyola%20College!5e0!3m2!1sen!2sin!4v1700000000022"
  },
  {
    id: 19,
    name: "Shri Ram College of Commerce",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 30000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Wi-Fi", "Sports", "Auditorium"],
    programs: ["B.Com (Hons)", "B.A. (Hons) Economics"],
    image: "https://picsum.photos/600/400?random=19",
    "data-ai-hint": "commerce college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sShri%20Ram%20College%20of%20Commerce!5e0!3m2!1sen!2sin!4v1700000000023"
  },
  {
    id: 20,
    name: "Lady Shri Ram College for Women",
    location: "New Delhi, Delhi",
    ranking: 5,
    fees: 21000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons)", "B.Com (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=20",
    "data-ai-hint": "women college building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.702951163457!2d77.2064978150814!3d28.57865298243915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce27d8fffffff%3A0x28da5e5108f95a43!2sLady%20Shri%20Ram%20College%20for%20Women!5e0!3m2!1sen!2sin!4v1700000000024"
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
    },
    {
        id: 7,
        title: "NEET UG 2024 Exam",
        date: "2024-05-05",
        description: "The National Eligibility cum Entrance Test for undergraduate medical courses.",
        type: "exam",
        icon: HeartPulse
    },
    {
        id: 8,
        title: "CLAT 2025 Exam Date",
        date: "2024-12-01",
        description: "Common Law Admission Test for admission to National Law Universities.",
        type: "exam",
        icon: Gavel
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
