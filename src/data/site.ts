/** Research-area keys. Publications carry these so each area can list its work. */
export type AreaId = "xr" | "edge" | "agents" | "net" | "infra";

export type Publication = {
  title: string;
  authors?: string;
  venue: string;
  year: number;
  type: "Conference" | "Journal" | "Workshop" | "Magazine";
  image?: string;
  imageFit?: "contain";
  link?: string;
  note?: string;
  areas?: AreaId[];
};

export type NewsItem = {
  date: string;
  label: string;
  title: string;
  /** Substrings of `title` rendered in the accent colour (venues, awards). */
  venues?: string[];
  people?: string[];
  papers?: string[];
};

export type Person = {
  name: string;
  role: string;
  group: "PhD" | "Master" | "Undergraduate" | "Visiting";
  interests: string[];
  image: string;
  email?: string;
  github?: string;
  linkedin?: string;
};

export const applicationFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeAnj70hrt7R7Asfrycud-yz-zSpkPSczDkFA2dOMluAJ-hdg/viewform?usp=dialog";

export const navigation = [
  { label: "Research", href: "/research/" },
  { label: "People", href: "/people/" },
  { label: "Publications", href: "/publications/" },
  { label: "Patents", href: "/patents/" },
  { label: "Join us", href: "/join/" },
  { label: "Hardware", href: "/hardware/" },
  { label: "Photos", href: "/photos/" }
];

export const researchAreas: {
  id: AreaId;
  index: string;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    id: "xr",
    index: "01",
    title: "Extended Reality Systems",
    description:
      "End-to-end systems for immersive media: from volumetric video pipelines to latency-aware delivery and interaction.",
    tags: ["Volumetric video", "Real-time media", "QoE"]
  },
  {
    id: "edge",
    index: "02",
    title: "AI at the Edge",
    description:
      "Practical AI systems that fit the constraints of devices, accelerators, networks, and the people using them.",
    tags: ["Edge AI", "NPU systems", "On-device intelligence"]
  },
  {
    id: "agents",
    index: "03",
    title: "Multi-Agent Systems",
    description:
      "We design collaborative AI agents that reason, coordinate, and act together to solve complex tasks across real systems.",
    tags: ["Multi-agent systems", "Agentic AI", "Distributed coordination"]
  },
  {
    id: "net",
    index: "04",
    title: "Networked Systems",
    description:
      "Networks that adapt to the traffic they carry: cross-layer scheduling, transport, and measurement for real-time and learning-driven workloads.",
    tags: ["Wireless networks", "Transport & scheduling", "Network measurement"]
  },
  {
    id: "infra",
    index: "05",
    title: "AI Infrastructure",
    description:
      "Scheduling, memory, and resource management for the clusters that train and serve models — where the workload itself is learned.",
    tags: ["GPU cluster scheduling", "LLM serving", "RL for systems"]
  }
];

/** News entries shown per page. Read by the pager script off a data attribute. */
export const newsPageSize = 8;

export const news: NewsItem[] = [
  { date: "2026.12", label: "Publication", title: "AutoDraft has been accepted to IEEE INFOCOM 2027! Congratulations to Pyeongjun Choi (ICNL), Donghyeon Kim (ICNL), and Sihyeon Lee!", venues: ["IEEE INFOCOM 2027"], people: ["Pyeongjun Choi", "Donghyeon Kim", "Sihyeon Lee"], papers: ["AutoDraft"] },
  { date: "2026.09", label: "Publication", title: "NPUsper has been accepted to NeurIPS 2026! Congratulations to Hojeong Lee, Sihyeon Lee, and Sungwon Woo! Sihyeon and Sungwon carried out this work during their undergraduate research internships.", venues: ["NeurIPS 2026"], people: ["Hojeong Lee", "Sihyeon Lee", "Sungwon Woo", "Sihyeon", "Sungwon"], papers: ["NPUsper"] },
  { date: "2026.08", label: "Community", title: "Three master’s students joined the lab." },
  { date: "2026.07", label: "Publication", title: "A new paper was accepted to ACM SIGCOMM 2026.", venues: ["ACM SIGCOMM 2026"] },
  { date: "2026.07", label: "Community", title: "Two research interns joined the lab." },
  { date: "2026.03", label: "Publication", title: "A new paper was accepted to IEEE SECON 2026.", venues: ["IEEE SECON 2026"] },
  { date: "2026.01", label: "Community", title: "Two research interns joined the lab." },
  { date: "2026.01", label: "Award", title: "Goodsol received a Gold Award at Samsung HumanTech Paper Awards 2026.", venues: ["Samsung HumanTech Paper Awards 2026"] },
  { date: "2025.07", label: "Publication", title: "Two papers were accepted to USENIX NSDI 2026.", venues: ["USENIX NSDI 2026"] },
  { date: "2025.07", label: "Publication", title: "A new paper was accepted to IEEE INFOCOM 2026.", venues: ["IEEE INFOCOM 2026"] },
  { date: "2025.05", label: "Community", title: "Two research interns joined the lab." },
  { date: "2025.05", label: "Publication", title: "A new paper was accepted to ACM MobiSys 2025.", venues: ["ACM MobiSys 2025"] },
  { date: "2025.03", label: "Milestone", title: "SERA Lab officially launched in the Department of Computer Science and Engineering at Korea University." }
];

/**
 * Splits a news title into plain and accented segments so paper, venue, and student names can be
 * highlighted without embedding markup in the data.
 */
export function splitNewsTitle(item: NewsItem): { text: string; venue: boolean; person?: boolean; paper?: boolean }[] {
  const venues = item.venues ?? [];
  const people = item.people ?? [];
  const papers = item.papers ?? [];
  const terms = [...venues, ...people, ...papers]
    .sort((a, b) => b.length - a.length);
  if (terms.length === 0) return [{ text: item.title, venue: false }];
  const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return item.title
    .split(new RegExp(`(${pattern})`))
    .filter((segment) => segment.length > 0)
    .map((segment) => ({
      text: segment,
      venue: venues.includes(segment),
      person: people.includes(segment),
      paper: papers.includes(segment)
    }));
}

export const people: Person[] = [
  {
    name: "Sihyeon Lee",
    role: "Ph.D. Student",
    group: "PhD",
    interests: ["Edge NPU", "Real-time transcription", "Translation"],
    image: "/assets/images/team/shlee_photo.jpg",
    github: "https://github.com/Si-Hyeon-Lee",
    email: "sihyeon78945@gmail.com"
  },
  {
    name: "Jeongsu Hwang",
    role: "Undergraduate Researcher",
    group: "Undergraduate",
    interests: ["Edge NPU"],
    image: "/assets/images/team/jshwang_photo.jpg"
  },
  {
    name: "Hyeram Shin",
    role: "Undergraduate Researcher",
    group: "Undergraduate",
    interests: [],
    image: "/assets/images/team/hrshin_photo.jpg"
  },
  {
    name: "Sungwon Woo",
    role: "Master Student",
    group: "Master",
    interests: ["Multi-agent systems", "Edge AI systems", "GPU kernel optimization"],
    image: "/assets/images/team/swwoo_photo.JPG",
    github: "https://github.com/woosys",
    email: "wkehdck753@naver.com"
  },
  {
    name: "Yereum Choi",
    role: "Master Student",
    group: "Master",
    interests: ["AIOps", "RL for cloud scheduling", "Sensor-Driven AI Systems"],
    image: "/assets/images/team/yrchoi_photo.png",
    github: "https://github.com/fusiontwo",
    email: "yr0955@gmail.com"
  },
  {
    name: "Jaeyong Lee",
    role: "Master Student",
    group: "Master",
    interests: ["Edge computing", "AI for short video"],
    image: "/assets/images/team/jylee_photo.jpeg",
    email: "wodydy0507@korea.ac.kr"
  },
  {
    name: "Kyungmin Mok",
    role: "Master Student",
    group: "Master",
    interests: ["VLA"],
    image: "/assets/images/team/kmmok_photo.jpg"
  },
  {
    name: "Hyeonjoon Jang",
    role: "Visiting Researcher · Ph.D. at KAIST EE",
    group: "Visiting",
    interests: ["Volumetric video streaming"],
    image: "/assets/images/team/hjjang_photo.jpeg"
  }
];

export const publications: Publication[] = [
  {
    title: "AutoDraft: Automatic Cost-Performance Adaptation in User-Cloud Distributed Speculative Decoding",
    authors: "Pyeongjun Choi, Donghyeon Kim, Sihyeon Lee, Jinhyun So, Seyeon Kim, Jeongho Kwak",
    venue: "IEEE INFOCOM",
    year: 2027,
    type: "Conference",
    image: "/assets/images/publications/autodraft.png",
    imageFit: "contain",
    note: "Accepted",
    areas: ["edge", "infra"]
  },
  {
    title: "NPUsper: Eliminating Redundant Computation for Real-Time Whisper on Mobile NPUs",
    authors: "Hojeong Lee*, Sihyeon Lee*, Sungwon Woo, Chengpo Yan, Suman Banerjee, Seyeon Kim (* equal contribution)",
    venue: "NeurIPS",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/npusper.png",
    imageFit: "contain",
    link: "https://arxiv.org/pdf/2607.01108",
    note: "Accepted",
    areas: ["edge"]
  },
  {
    title: "DeepSFU: Scalable Deepfake Detection for Video Conferencing",
    authors: "Tuan Tran, Shirin Ebadi, S. M. H. Hosseini, Woongsub Shin, Evan Ram, Youngwook Son, Seyeon Kim, Nam Bui, Kyunghan Lee, Eric Keller, Sangtae Ha",
    venue: "ACM SIGCOMM",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/deepsfu.png",
    link: "https://doi.org/10.1145/3789240.3829184",
    areas: ["net"]
  },
  {
    title: "PAVE: Mitigating Non-Congestive Delay for Seamless Video Calls over NextG Mobile Networks",
    authors: "Goodsol Lee, Seyeon Kim, Juheon Yi, Junhong Min, Tuan Tran, Sangtae Ha, Kyunghan Lee, Saewoong Bahk",
    venue: "IEEE INFOCOM",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/PAVE.png",
    link: "https://doi.org/10.1109/INFOCOM59046.2026.11571323",
    areas: ["net"]
  },
  {
    title: "eXpressSFU: Toward Super-Scalable Video Conferencing with SmartNICs",
    authors: "Tuan Tran, S. M. H. Hosseini, Seyeon Kim, Kyunghan Lee, Nam Bui, Dirk Grunwald, Sangtae Ha",
    venue: "USENIX NSDI",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/expresssfu.png",
    link: "https://www.usenix.org/conference/nsdi26/presentation/tran",
    areas: ["net"]
  },
  {
    title: "QCON: Seamless QoE-Aware 5G Streaming via Multi-Connectivity",
    authors: "Goodsol Lee, Junhong Min, Seyeon Kim, Juheon Yi, Kwang Taik Kim, Mung Chiang, Sangtae Ha, Kyunghan Lee, Saewoong Bahk",
    venue: "USENIX NSDI",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/QCON.png",
    link: "https://www.usenix.org/conference/nsdi26/presentation/lee",
    areas: ["net"]
  },
  {
    title: "DualEngine: A Thermal-Aware Vision Inference Framework via Mobile and Cloud Co-Execution",
    authors: "Pyeongjun Choi, Jeongsoo Kim, Seyeon Kim, Jeongho Kwak",
    venue: "IEEE SECON",
    year: 2026,
    type: "Conference",
    image: "/assets/images/publications/dualengine.png",
    link: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11579018",
    areas: ["edge"]
  },
  {
    title: "DeltaStream: 2D-Inferred Delta Encoding for Live Volumetric Video Streaming",
    authors: "Hojeong Lee, YuHong Kim, Sangwoo Ryu, James Won-Ki Hong, Sangtae Ha, Seyeon Kim",
    venue: "ACM MobiSys",
    year: 2025,
    type: "Conference",
    image: "/assets/images/publications/deltastream.png",
    link: "https://dl.acm.org/doi/abs/10.1145/3711875.3729131",
    areas: ["xr"]
  },
  {
    title: "NeuroBalancer: Balancing System Frequencies with Punctual Laziness for Timely and Energy-efficient DNN Inferences",
    authors: "Kyungmin Bin, Seyeon Kim, Sangtae Ha, Song Chong, Kyunghan Lee",
    venue: "IEEE Transactions on Mobile Computing",
    year: 2025,
    type: "Journal",
    image: "/assets/images/publications/neurobalancer.jpg",
    link: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10819653",
    areas: ["edge"]
  },
  {
    title: "Dejavu: Reinforcement Learning-based Cloud Scheduling with Demonstration and Competition",
    authors: "Seonwoo Kim, Yoonsung Nam, Minwoo Park, Heewon Lee, Seyeon Kim, Sangtae Ha",
    venue: "IEEE MASS",
    year: 2024,
    type: "Conference",
    image: "/assets/images/publications/dejavu.jpg",
    link: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10723527",
    areas: ["infra"]
  },
  {
    title: "LLMem: Estimating GPU Memory Usage for Fine-Tuning Pre-Trained LLMs",
    authors: "Taeho Kim, Yanming Wang, Vatshank Chaturvedi, Lokesh Gupta, Seyeon Kim, Yongin Kwon, Sangtae Ha",
    venue: "IJCAI",
    year: 2024,
    type: "Conference",
    image: "/assets/images/publications/llmem.jpg",
    link: "https://arxiv.org/pdf/2404.10933",
    note: "Long talk · Top 2%",
    areas: ["infra"]
  },
  {
    title: "Repurposing Cellular Reference Signals: Accurate RSRP Measurements with Mobile Phones",
    authors: "Max Hollingsworth, Yaguang Zhang, Todd Schumann, Chris Anderson, Michael Cotton, Seyeon Kim, Sangtae Ha, Dirk Grunwald",
    venue: "IEEE DySPAN Workshop",
    year: 2024,
    type: "Workshop",
    image: "/assets/images/publications/repurposing.jpg",
    link: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10632813",
    areas: ["net"]
  },
  {
    title: "CoActo: CoActive Neural Network Inference Offloading with Fine-grained and Concurrent Execution",
    authors: "Kyungmin Bin, Jongseok Park, Chanjeong Park, Seyeon Kim, Kyunghan Lee",
    venue: "ACM MobiSys",
    year: 2024,
    type: "Conference",
    image: "/assets/images/publications/coacto.jpg",
    link: "https://dl.acm.org/doi/pdf/10.1145/3643832.3661885",
    areas: ["edge"]
  },
  {
    title: "ENTRO: Tackling the Encoding and Networking Trade-off in Offloaded Video Analytics",
    authors: "Seyeon Kim, Kyungmin Bin, Donggyu Yang, Sangtae Ha, Kyunghan Lee, Song Chong",
    venue: "ACM Multimedia",
    year: 2023,
    type: "Conference",
    image: "/assets/images/publications/entro.jpg",
    link: "https://dl.acm.org/doi/pdf/10.1145/3581783.3613785",
    areas: ["edge", "net"]
  },
  {
    title: "zTT: Learning-based DVFS with Zero Thermal Throttling for Mobile Devices",
    authors: "Seyeon Kim, Kyungmin Bin, Sangtae Ha, Kyunghan Lee, Song Chong",
    venue: "ACM GetMobile",
    year: 2022,
    type: "Magazine",
    image: "/assets/images/publications/ztt_getmobile.jpg",
    link: "https://dl.acm.org/doi/pdf/10.1145/3529706.3529714",
    note: "Invited paper · Highlight",
    areas: ["edge"]
  },
  {
    title: "RL-based FEC Adjustment for Better QoE in WebRTC",
    authors: "Insoo Lee, Seyeon Kim, Sandesh Dhawaskar Sathyanarayana, Kyungmin Bin, Song Chong, Kyunghan Lee, Dirk Grunwald, Sangtae Ha",
    venue: "ACM Multimedia",
    year: 2022,
    type: "Conference",
    image: "/assets/images/publications/rfec.jpg",
    link: "https://dl.acm.org/doi/pdf/10.1145/3503161.3548370",
    note: "Oral · Top 2%",
    areas: ["net"]
  },
  {
    title: "zTT: Learning-based DVFS with Zero Thermal Throttling for Mobile Devices",
    authors: "Seyeon Kim, Kyungmin Bin, Sangtae Ha, Kyunghan Lee, Song Chong",
    venue: "ACM MobiSys",
    year: 2021,
    type: "Conference",
    image: "/assets/images/publications/ztt_mobisys.jpg",
    link: "https://dl.acm.org/doi/pdf/10.1145/3458864.3468161",
    note: "Best Paper",
    areas: ["edge"]
  }
];

export const featuredPublications = publications.slice(0, 6);

/**
 * Publications tagged with a research area, newest first. Areas with no papers
 * yet return an empty list, and the research page simply omits the section.
 */
export function publicationsByArea(area: AreaId): Publication[] {
  return publications
    .filter((paper) => paper.areas?.includes(area))
    .sort((a, b) => b.year - a.year);
}
