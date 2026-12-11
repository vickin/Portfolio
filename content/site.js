// All site copy lives here so it can be edited without touching layout code.
// Every fact below comes from the previous version of vigneshnagarajan.com.
// Do not add claims here that Vignesh has not confirmed.

export const profile = {
  name: "Vignesh Nagarajan",
  shortName: "Vignesh",
  initials: "VN",
  title: "Smart Factory & Digital Manufacturing Leader",
  focus: ["Industry 4.0", "Industrial AI", "OT/IT Integration"],
  currentRole: "Senior Manager, Smart Factory Solutions",
  currentCompany: "Magna International",
  location: "Chennai, India",
  availability: "Available globally",
  headline: "Bridging the shop floor and the boardroom.",
  intro:
    "I turn shop-floor pain points into funded, scalable Industry 4.0 and AI programmes - delivering $2.3M+ in tracked EBIT impact across 100+ manufacturing divisions in Europe, North America, and China.",
  // Email intentionally not shown on the site to avoid scraping; the contact form delivers to it via Web3Forms.
  linkedin: "https://www.linkedin.com/in/nvignesh20",
  booking: "https://cal.com/vignesh-nagarajan-pwlq2z",
};

export const metrics = [
  { prefix: "$", value: 2.3, decimals: 1, suffix: "M", label: "Tracked EBIT impact", note: "Within a $19.7M programme independently validated by McKinsey" },
  { value: 100, suffix: "+", label: "Manufacturing divisions", note: "Across Europe, North America, and China" },
  { value: 19, suffix: "", label: "Sites scaled in 9 months", note: "IoT scaled to 85% of European plants" },
  { value: 10, suffix: "+", label: "Years in Industry 4.0", note: "From PLC commissioning to global programme leadership" },
];

export const thesis = {
  kicker: "The problem I solve",
  title: "Digital transformation stalls at the gap between the shop floor and the boardroom.",
  body: [
    "The barrier is rarely the technology itself. It is translating plant-level pain points - across decentralised, multi-process manufacturing environments - into funded, scalable programmes that both operators and executives trust.",
    "That translation is where I operate, adapting each solution to a facility's specific operational, data, and organisational realities rather than forcing a uniform approach.",
  ],
};

// The four stages below restate work already described on the site.
export const approach = [
  {
    step: "01",
    title: "Find the pain",
    text: "Start on the shop floor. Turn plant-level pain points into prioritised, fundable Industry 4.0 and AI roadmaps.",
  },
  {
    step: "02",
    title: "Standardise the data",
    text: "Model factory data on MQTT, Unified Namespace, and ISA-95 so OT and IT speak the same language.",
  },
  {
    step: "03",
    title: "Prove value",
    text: "Ship condition-based monitoring, real-time SPC, and predictive maintenance use cases with tracked EBIT impact.",
  },
  {
    step: "04",
    title: "Scale globally",
    text: "Package what works into a rollout playbook and take it across sites and divisions with executive sponsorship.",
  },
];

export const capabilities = [
  {
    icon: "Factory",
    title: "Digital Manufacturing Strategy",
    description: "Turning plant-level pain points into funded, prioritised Industry 4.0 and AI roadmaps.",
  },
  {
    icon: "Network",
    title: "OT/IT Integration",
    description: "Standardising factory data models on MQTT, Unified Namespace, and ISA-95 for consistent OT/IT data flow.",
  },
  {
    icon: "Cpu",
    title: "Applied Industrial AI",
    description: "Condition-based monitoring, real-time SPC, and predictive maintenance use cases proven on the shop floor.",
  },
  {
    icon: "Gauge",
    title: "Data & Visibility Platforms",
    description: "Grafana and Power BI observability giving plant teams real-time, self-serve production visibility.",
  },
  {
    icon: "Users",
    title: "Centre of Excellence Leadership",
    description: "Built and scaled a delivery organisation from 3 to 17 across engineers, analysts, and partners.",
  },
  {
    icon: "Workflow",
    title: "Executive Programme Delivery",
    description: "Engaging Directors and VPs to prioritise, fund, and scale programmes across 100+ divisions.",
  },
];

export const toolkit = [
  "ISA-95",
  "MQTT",
  "Unified Namespace",
  "IIoT",
  "MES",
  "SCADA",
  "PLC",
  "Grafana",
  "Power BI",
  "Condition-based monitoring",
  "Real-time SPC",
  "Predictive maintenance",
  "Robotics",
  "Automation",
];

export const timeline = [
  {
    company: "Magna International",
    years: "2026 - Present",
    role: "Senior Manager, Smart Factory Solutions",
    impact:
      "Leading Magna's Smart Factory Centre of Excellence - a 17-person team of engineers, analysts, and partners - and setting the direction for smart factory solutions across global divisions. Partnering with Directors and VPs to turn plant-level priorities into funded programmes: real-time production visibility, condition-based monitoring with SPC, high-frequency asset monitoring, and sustainability.",
    tags: ["Leadership", "Smart Factory CoE", "Executive Partnering"],
    current: true,
  },
  {
    company: "Magna International",
    years: "2024 - 2026",
    role: "IoT & Smart Factory Solutions Manager",
    impact:
      "Steering 3 AI/IoT use cases to $2.3M in tracked EBIT impact within a $19.7M programme independently validated by McKinsey; grew the India CoE from 3 to 17 people.",
    tags: ["Industrial AI", "IIoT", "CoE Leadership"],
  },
  {
    company: "Magna International",
    years: "2023 - 2024",
    role: "Regional Industry 4.0 Lead, Europe",
    impact:
      "Scaled IoT to 85% of European plants in 9 months across 19 Body & Chassis sites, standardising factory data models on MQTT and Unified Namespace.",
    tags: ["Industry 4.0", "MQTT/UNS", "Programme Lead"],
  },
  {
    company: "Amazon",
    years: "2021 - 2023",
    role: "Systems Development Engineer II",
    impact:
      "Took robotics and automation from prototype to production across 5 European fulfilment sites - 40% cost savings, 20% faster deployment.",
    tags: ["Robotics", "Automation", "Systems"],
  },
  {
    company: "Amazon",
    years: "2020 - 2021",
    role: "Automation Engineer / SME Control Systems",
    impact:
      "Delivered automation upgrades generating €800K+ in infrastructure savings while restoring peak-season throughput.",
    tags: ["Controls", "SCADA", "Automation"],
  },
  {
    company: "Early Career, Italy",
    years: "2016 - 2019",
    role: "MES, Automation & Controls Engineer",
    impact:
      "Built ISA-95 Level 0-4 foundations across Cannon Automata, Whirlpool, P&C Automation, and Autoware - PLC commissioning, SCADA, and MES rollouts in automotive and appliance manufacturing.",
    tags: ["MES", "SCADA", "PLC"],
  },
];

export const work = [
  {
    index: "01",
    title: "Real-time Production Visibility",
    summary:
      "Shop-floor observability showing Availability, Performance, Quality (APQ) and OEE in real time, together with live downtime states, connecting machine-level data to plant and executive decisions.",
    tags: ["OEE", "APQ", "Downtime states"],
  },
  {
    index: "02",
    title: "Condition-Based Monitoring & SPC",
    summary:
      "Condition-based monitoring combined with statistical process control, used together with real-time production visibility for broader shop-floor insights.",
    tags: ["CBM", "SPC", "Combined insights"],
  },
  {
    index: "03",
    title: "High-Frequency Asset Monitoring",
    summary:
      "Monitoring vibration and other critical parameters on the individual components of CNC and rotating machines, finding patterns in sensor behaviour to enable condition-based maintenance of these assets.",
    tags: ["Vibration", "CNC & rotating assets", "CBM"],
  },
  {
    index: "04",
    title: "Sustainability & Utilities Insight",
    summary:
      "Measuring utility consumption across a division and turning it into insights plant teams act on: cutting costs through savings and quantifying the CO2 emissions impact.",
    tags: ["Utilities", "Cost savings", "CO2 impact"],
  },
  {
    index: "05",
    title: "Smart Factory Rollout Playbook",
    summary: "The MQTT/Unified Namespace data-standardisation model that scaled IoT to 85% of European plants in 9 months.",
    tags: ["MQTT", "Unified Namespace", "19 sites"],
  },
  {
    index: "06",
    title: "Industrial AI to EBIT Impact",
    summary: "Condition-based monitoring, SPC, and invoice automation use cases behind $2.3M in McKinsey-validated EBIT impact.",
    tags: ["Industrial AI", "SPC", "$2.3M EBIT"],
  },
];

export const now = [
  {
    label: "Active",
    title: "Global production observability",
    text: "Deploying real-time production observability across Magna's global manufacturing divisions.",
  },
  {
    label: "Building",
    title: "Smart Factory Centre of Excellence",
    text: "Leading a 17-person Centre of Excellence - engineers, analysts, and partners - grown from a team of 3.",
  },
  {
    label: "Open to",
    title: "Conversations on global transformation",
    text: "Always happy to talk with manufacturers and leadership teams taking Industry 4.0 from pilot to scale.",
  },
];

export const education = [
  {
    degree: "MSc, Automation and Control Engineering",
    school: "Politecnico di Milano",
    year: "2016",
  },
  {
    degree: "BE, Electronics and Instrumentation Engineering",
    school: "Affiliated to Anna University",
    year: "2013",
  },
];

// Illustrated career chapters (art keys map to components/illustrations/journey-art.jsx).
export const journey = [
  {
    art: "instrumentation",
    place: "India",
    when: "Up to 2013",
    title: "Foundations in instrumentation",
    text: "BE in Electronics and Instrumentation Engineering - sensors, signals, and measurement, where every factory data story starts.",
  },
  {
    art: "control",
    place: "Milan",
    when: "2016",
    title: "MSc in Automation and Control",
    text: "Politecnico di Milano - control theory and automation, the maths behind every closed loop on the shop floor.",
  },
  {
    art: "cabinet",
    place: "Italy",
    when: "2016 - 2019",
    title: "Controls, SCADA and MES",
    text: "PLC commissioning, SCADA, and MES rollouts in automotive and appliance manufacturing - ISA-95 Level 0-4 from the ground up.",
  },
  {
    art: "robotics",
    place: "Europe",
    when: "2020 - 2023",
    title: "Automation and robotics at scale",
    text: "At Amazon: robotics and automation from prototype to production across 5 European fulfilment sites, plus €800K+ in infrastructure savings.",
  },
  {
    art: "network",
    place: "Europe",
    when: "2023 - 2024",
    title: "Scaling Industry 4.0",
    text: "At Magna: IoT to 85% of European plants in 9 months across 19 sites, on a standard MQTT and Unified Namespace data model.",
  },
  {
    art: "smart",
    place: "Global",
    when: "2024 - Present",
    title: "Smart factory leadership",
    text: "Real-time OEE visibility, condition monitoring with SPC, high-frequency asset monitoring, and sustainability - with a 17-person Centre of Excellence.",
  },
];
