// Single source of truth — all copy derived from Mohamed Samir Hedhli's CV.

export const identity = {
  name: "Mohamed Samir Hedhli",
  shortName: "S. HEDHLI",
  role: "Electrical Engineer",
  specialities: ["Automation", "Robotics", "Embedded Systems", "AI"],
  location: "Tunis, Tunisia",
  status: "Available — international engineering roles",
  email: "samir.heedhli@gmail.com",
  phone: "+216 53 599 974",
  github: "https://github.com/medshedhli-droid",
  githubLabel: "github.com/medshedhli-droid",
  linkedin: "https://www.linkedin.com/in/medsamirhedhli",
  linkedinLabel: "linkedin.com/in/medsamirhedhli",
  profile:
    "Electrical Engineer specialised in Automation and Industrial Informatics, with hands-on experience in robotics, embedded systems, computer vision and industrial control. Designed and built an autonomous AI assistant robot integrating ROS2, Raspberry Pi, voice interaction, object detection and IoT connectivity. Eager to begin an international engineering career contributing to technologies that improve lives.",
};

// Real numbers from the CV, presented as instrument readouts.
export const telemetry: { value: string; unit: string; label: string }[] = [
  { value: "18", unit: "/20", label: "Bachelor thesis — Excellent" },
  { value: "35", unit: "+", label: "Technical skills" },
  { value: "20", unit: "+", label: "Projects & builds" },
  { value: "Soft", unit: "skills", label: "Leadership · teamwork · communication" },
  { value: "3", unit: "+", label: "Engineering internships" },
  { value: "4", unit: "LANG", label: "AR · FR · EN · DE" },
];

export const featured = {
  codename: "PRJ-01 // MIMI",
  title: "Intelligent AI Assistant Robot",
  wakeword: '"Hey Mimi"',
  org: "BusinessFlows BV — Belgium (Remote thesis internship)",
  period: "5-month internship · 2025–2026",
  stack: ["Raspberry Pi 4", "ROS2", "Python", "Gemini 2.5 Flash", "YOLO", "IoT"],
  summary:
    "My final-year thesis: a 5-month engineering internship with BusinessFlows BV, a Belgian company. An autonomous AI assistant robot built on Raspberry Pi 4, unifying ROS2, computer vision, a conversational agent and IoT into a single on-device system — graded 18/20 (Excellent) at university.",
  subsystems: [
    {
      tag: "NAV",
      name: "Navigation & SLAM",
      detail:
        "Autonomous navigation and SLAM mapping with ROS2 Nav2 + slam_toolbox, validated in Gazebo simulation.",
    },
    {
      tag: "MOV",
      name: "Locomotion",
      detail:
        "Differential-drive locomotion controlled by voice commands over ROS2 /cmd_vel; motor control via L298N and GPIO.",
    },
    {
      tag: "VIS",
      name: "Computer Vision",
      detail:
        "Real-time YOLO object detection on-device at 8–12 FPS, exceeding 80% accuracy on common object classes.",
    },
    {
      tag: "VOX",
      name: "Voice & Dialogue",
      detail:
        'Custom wake-word "Hey Mimi" trained via transfer learning (openWakeWord), paired with a Gemini 2.5 Flash conversational agent.',
    },
    {
      tag: "MEM",
      name: "Memory",
      detail:
        "Information saving and data logging to record and recall user data across sessions.",
    },
    {
      tag: "SAFE",
      name: "IoT Safety",
      detail:
        "Flame & gas sensor subsystem with sub-1 s Blynk alerts and remote control.",
    },
  ],
};

export type Project = {
  code: string;
  title: string;
  org: string;
  period: string;
  kind: "INTERNSHIP" | "ACADEMIC" | "EXPERIENCE";
  tags: string[];
  detail: string;
};

export const projects: Project[] = [
  {
    code: "PRJ-02",
    title: "Bottle Detection & Counting System",
    org: "Délice Dairy Company, Jendouba",
    period: "Jan 2025",
    kind: "INTERNSHIP",
    tags: ["Ultrasonic", "Siemens TIA Portal", "PLC"],
    detail:
      "Designed a system using ultrasonic sensors to detect and count bottles on a conveyor, programmed and controlled with Siemens TIA Portal (PLC) — applying industrial automation and sensor-integration principles for accurate counting.",
  },
  {
    code: "PRJ-03",
    title: "Car Lifting Table",
    org: "Academic Project",
    period: "STM32",
    kind: "ACADEMIC",
    tags: ["STM32", "Embedded C", "Motor Control"],
    detail:
      "Embedded-C control system with motor control, sensor integration and lift-safety features.",
  },
  {
    code: "PRJ-04",
    title: "Drone Control System",
    org: "Academic Project",
    period: "ESP32",
    kind: "ACADEMIC",
    tags: ["ESP32", "C", "Comms Protocols"],
    detail:
      "C-programmed flight control with motor control, sensors and communication protocols.",
  },
  {
    code: "EXP-01",
    title: "Telecom Engineering Internship",
    org: "Tunisie Telecom, Jendouba",
    period: "Sep 2023 – Jan 2024",
    kind: "INTERNSHIP",
    tags: ["Exploratory", "Electrical Engineering"],
    detail:
      "Exploratory internship aimed at understanding the professional environment and discovering electrical engineering in the field.",
  },
  {
    code: "EXP-02",
    title: "Working Student",
    org: "Tanit Mediterraneum, Nabeul",
    period: "Jun – Sep 2024",
    kind: "EXPERIENCE",
    tags: ["Client Relations", "Digital Strategy"],
    detail:
      "Participated in international meetings with global teams, presented products and solutions to clients, and managed social-media content and campaigns supporting digital strategy.",
  },
];

export const skillGroups: { tag: string; name: string; items: string[] }[] = [
  {
    tag: "SW",
    name: "Programming & Scripting",
    items: ["Python", "C", "C++", "Embedded C", "Linux", "Ubuntu", "XML"],
  },
  {
    tag: "ROS",
    name: "Robotics Software",
    items: ["ROS2", "Nav2", "slam_toolbox", "RViz2", "Gazebo"],
  },
  {
    tag: "EMB",
    name: "Embedded Systems",
    items: ["Raspberry Pi", "STM32", "ESP32", "Arduino", "GPIO", "L298N"],
  },
  {
    tag: "AI",
    name: "AI & Computer Vision",
    items: [
      "YOLO (Ultralytics)",
      "OpenCV",
      "openWakeWord",
      "ONNX",
      "Transfer Learning",
      "LLM Integration",
    ],
  },
  {
    tag: "AUT",
    name: "Industrial Automation",
    items: ["Siemens TIA Portal", "PLC Programming", "Industrial Sensors", "Process Control"],
  },
  {
    tag: "IOT",
    name: "IoT & Connectivity",
    items: ["Blynk", "Flame & Gas Sensors", "Remote Monitoring"],
  },
  {
    tag: "TLS",
    name: "Tools & Software",
    items: [
      "SolidWorks",
      "MATLAB",
      "LabVIEW",
      "Proteus ISIS",
      "Git",
      "Blender",
      "After Effects",
      "Premiere Pro",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Applied Electrical Engineering",
    track: "Automation & Industrial Informatics",
    school: "Higher Institute of Technological Studies (ISET), Jendouba, Tunisia",
    period: "2023 – 2026",
  },
  {
    degree: "Baccalaureate in Mathematics",
    track: "Tunisian Baccalaureate",
    school: "High School of Jendouba, Tunisia",
    period: "2023",
  },
];

export const languages = [
  { name: "Arabic", level: "Native", value: 100 },
  { name: "French", level: "Bilingual", value: 95 },
  { name: "English", level: "Fluent", value: 95 },
  { name: "German", level: "A2 → B1", value: 40 },
];

export const activities = [
  "Tunisia88 Regional Leadership Training — Level 2",
  "Member, IEEE Robotics Club — robotics competitions",
  "Swimming trainer (2023 – present)",
  "Video editing & motion design",
];

export const nav = [
  { id: "top", label: "Overview" },
  { id: "mimi", label: "Mimi Robot" },
  { id: "work", label: "Work" },
  { id: "systems", label: "Systems" },
  { id: "profile", label: "Profile" },
  { id: "contact", label: "Contact" },
];
