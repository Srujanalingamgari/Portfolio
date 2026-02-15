export type FlowNodeType = "education" | "projects" | "skills" | "certificates" | "extras";

export interface FlowNode {
  id: string;
  title: string;
  subtitle?: string;
  period?: string;
  type: FlowNodeType;
  description?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  summary: string;
  techStack: string[];
  tags: string[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
}

export interface ProfileMeta {
  name: string;
  title: string;
  objective: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
}

export const profile: ProfileMeta = {
  name: "Lingamgari Srujana",
  title: "Aspiring Software Engineer",
  objective:
    "Aspiring software engineer with strong proficiency in Java and Data Structures, passionate about building scalable solutions and solving algorithmic challenges. Experienced in developing full-stack web projects.",
  location: "Gajwel, Siddipet, Telangana",
  email: "srujanalingamgari11@gmail.com",
  linkedin: "https://www.linkedin.com/in/srujanalingamgari",
  github: "https://github.com/Srujanalingamgari",
};

export const education: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech",
    institution: "Malla Reddy Engineering College for Women",
    period: "2023 – 2027",
    description: "Pursuing B.Tech with a focus on software engineering, Java, and data structures.",
  },
  {
    id: "intermediate",
    degree: "Intermediate",
    institution: "Sri Chaitanya",
    period: "2020 – 2022",
  },
];

export const skills = {
  technical: ["Python", "Java", "HTML", "SQL"],
  soft: ["Problem Solving", "Adaptability", "Leadership"],
};

export const projects: ProjectItem[] = [
  {
    id: "keypoint-detection",
    name: "Key Point Detection using Transfer Learning",
    summary:
      "Used transfer learning on the Stanford Dogs dataset to localize anatomical landmarks such as eyes, nose, and joints across diverse dog breeds.",
    techStack: ["Python", "Deep Learning", "Transfer Learning", "Computer Vision"],
    tags: ["Python", "Computer Vision", "Deep Learning"],
  },
  {
    id: "yolov11-travel",
    name: "Object Detection using YOLOv11",
    summary:
      "Leveraged YOLOv11 for real-time detection of travel-related objects like luggage, vehicles, and landmarks to enhance situational awareness in smart travel applications.",
    techStack: ["Python", "YOLOv11", "Computer Vision"],
    tags: ["Python", "YOLO", "Computer Vision"],
  },
  {
    id: "medical-diagnosis-ai",
    name: "Medical Diagnosis using AI",
    summary:
      "Built a machine learning–based system to predict diseases such as diabetes, heart disease, Parkinson’s, lung cancer, and thyroid through a user-friendly web application.",
    techStack: ["Python", "Machine Learning", "Web App"],
    tags: ["Python", "Machine Learning", "Healthcare"],
  },
];

export const certificates: CertificateItem[] = [
  { id: "cisco-python-essentials", name: "Python Essentials 1", issuer: "Cisco" },
  { id: "cambridge-c1", name: "Cambridge C1 Level", issuer: "Cambridge" },
  {
    id: "aws-forage",
    name: "AWS Solutions Architecture Virtual Experience",
    issuer: "Forage",
  },
  {
    id: "deloitte-forage",
    name: "Deloitte Data Analytics Virtual Experience",
    issuer: "Forage",
  },
];

export const interests = ["Mandala Art", "Painting", "Crochet"];

export const flowNodes: FlowNode[] = [
  {
    id: "flow-education",
    type: "education",
    title: "Education Foundation",
    subtitle: "Sri Chaitanya → MRECW",
    period: "2020 – 2027",
    description:
      "From Sri Chaitanya (Intermediate, 2020–2022) to B.Tech at Malla Reddy Engineering College for Women (2023–2027).",
  },
  {
    id: "flow-projects",
    type: "projects",
    title: "AI & Computer Vision Projects",
    subtitle: "Keypoint & Object Detection, Medical Diagnosis",
    period: "Projects",
    description:
      "Hands-on work in transfer learning, YOLOv11 object detection, and AI-driven medical diagnosis.",
  },
  {
    id: "flow-skills",
    type: "skills",
    title: "Technical & Soft Skills",
    subtitle: "Python, Java, HTML, SQL & more",
    period: "Ongoing",
    description:
      "Building strong foundations in programming, problem solving, adaptability, and leadership.",
  },
  {
    id: "flow-certificates",
    type: "certificates",
    title: "Global Certifications",
    subtitle: "Cisco, Cambridge, AWS, Deloitte",
    period: "Achievements",
    description:
      "Validated skills through industry-recognized programs in Python, English proficiency, cloud, and data analytics.",
  },
  {
    id: "flow-extras",
    type: "extras",
    title: "Creative Side",
    subtitle: "Mandala Art, Painting, Crochet",
    period: "Beyond Tech",
    description:
      "Balancing technical work with creative interests that reflect patience, attention to detail, and design sense.",
  },
];

