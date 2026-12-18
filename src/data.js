// Sample data. Table rows use "|" between columns. "@" lists show blank photo cards.
import deanPhoto from "./assets/dean.jpg";
import { Home, UserRound, Users, FlaskConical, BookOpen, UsersRound, Building2, Microscope, CalendarDays, Trophy, Award, Newspaper, Briefcase, FolderKanban, Handshake, Gavel, ClipboardList, Download } from "lucide-react";
const t = (head, ...rows) => ({ head: head.split("|"), rows: rows.map((r) => r.split("|")) });
const people = (...p) => ({ people: p.map((x) => x.split("|")) });
const P = (id, label, icon, tabs) => ({ id, label, icon, tabs });

export const dean = {
  photo: deanPhoto,
  name: "Dr. A.V.L.N. Sujith",
  role: "Professor & Dean – Department of Computer Science and Engineering",
  place: "School of Engineering, Malla Reddy University, Hyderabad, Telangana – 500100",
  quals: "B.Tech (CSE-JNTUACEA), M.Tech (CSE-JNTUACEA), Ph.D. (CSE-JNTUA) | Post-Doctoral Fellow, University of Louisiana at Lafayette, USA",
  email: "sujeeth.avln@gmail.com",
  facts: [["13+", "Years of experience"], ["40+", "Research articles"], ["12", "Patents"], ["4", "Technical books"]],
  profile: [
    "Dr. A.V.L.N. Sujith is Professor and Dean of the Department of Computer Science and Engineering at Malla Reddy University, Hyderabad. An academic leader with more than 13 years of experience in teaching, research and institutional administration, he has served as Head of the CSE Department at reputed engineering institutions before taking charge as Dean in 2024.",
    "He earned his B.Tech, M.Tech and Ph.D. in Computer Science and Engineering from JNTUA University, Ananthapuramu, and completed his Post-Doctoral Fellowship at the School of Computing and Informatics, University of Louisiana at Lafayette, USA (2022–23).",
    "As Dean, Dr. Sujith leads university-level NBA accreditation and NIRF ranking initiatives and chairs the Board of Studies, where he has modernised the undergraduate and postgraduate curricula to embed Artificial Intelligence, Machine Learning, Cloud Computing and Cyber Security, along with industry-relevant laboratory components. He has pioneered an AI-enhanced learning pedagogy that brings modern AI tools into student learning and assessment, alongside project-based learning, flipped classrooms and gamification.",
    "His research spans Artificial Intelligence, Deep Learning, Federated Learning, Cloud and Edge Computing, IoT, Cyber Security and Quantum Computing. He has published over 40 research articles in international journals and conferences, with 870+ Google Scholar citations (h-index 8) and 568 Scopus citations (h-index 6). He holds 12 patents, including granted international patents from the United Kingdom and Australia, has authored four technical books, and guides Ph.D. scholars, two of whom have completed their doctorates.",
    "Dr. Sujith has served as Principal Investigator on industry-sponsored and institutionally funded research projects, mentored award-winning student teams at the Smart India Hackathon and the AICTE Chhatra Vishwakarma Awards, and delivered invited lectures and an international keynote address. He is a Microsoft Certified Azure AI professional.",
  ],
  message: [
    "Dear Students, Parents and Well-wishers,",
    "It gives me great pleasure to welcome you to the Department of Computer Science and Engineering at Malla Reddy University.",
    "We live in a time when computing shapes almost every part of human life. Artificial Intelligence, cloud and edge computing, cyber security and quantum technologies are changing how industries work, how societies govern and how people learn. A computer science engineer today needs more than technical skill: they need the curiosity to keep learning, the judgement to use technology responsibly, and the confidence to solve problems that have not yet been defined.",
    "Our department is built to develop exactly these qualities. Our curriculum, designed through the Board of Studies with inputs from industry and academia, integrates emerging areas such as AI and Machine Learning, Data Science, Cloud Computing and Cyber Security with strong foundations in programming, algorithms and systems. Through an AI-enhanced learning pedagogy, project-based learning and hands-on laboratories, we ensure that our students learn by building, experimenting and creating.",
    "We place equal emphasis on research and innovation. Our faculty are active researchers who publish in reputed international journals, file patents and lead funded projects, and our students are encouraged to take part in this work from their early semesters. Hackathons, innovation challenges, internships and industry collaborations give them the opportunity to test their ideas against real-world problems and to grow into entrepreneurs, researchers and industry leaders.",
    "Above all, we are committed to shaping well-rounded professionals with integrity, empathy and a sense of responsibility towards society. Quality and continuous improvement guide everything we do, in line with the standards of national accreditation and ranking frameworks.",
    "I invite you to be part of this vibrant community of learners and innovators. Together, let us learn, build and lead the future of technology.",
  ],
  signoff: "With best wishes,",
};

export const achievements = [
  "Student team wins 24-hour national hackathon", "Dr. A. Kumar publishes in a Scopus journal",
  "12 students earn AWS Cloud certification", "Prof. S. Devi receives Best Teacher award",
  "Project expo: smart agriculture team takes first prize",
];
export const placed = ["Student A|TCS Digital|7.0", "Student B|Infosys|6.5", "Student C|Amazon|28.0", "Student D|Accenture|4.5", "Student E|Deloitte|8.0", "Student F|Wipro|3.6"];

export const pages = [
  P("home", "About", Home, {
    Department: ["The Department of Computer Science and Engineering was established in 2020. Annual intake has grown from 480 to 720.", t("Programme|Level", "B.Tech Computer Science and Engineering|Undergraduate", "M.Tech Computer Science|Postgraduate")],
    "Vision & Mission": ["Vision: To be a centre of excellence in computing that produces skilled, ethical engineers.", "Mission: Deliver strong fundamentals. Build industry-ready skills. Encourage research and innovation."],
    PEOs: t("PEO|Objective", "PEO1|Succeed in computing careers or higher studies", "PEO2|Solve real problems with sound engineering", "PEO3|Act ethically and keep learning"),
    "POs & PSOs": t("Code|Outcome", "PO1|Engineering knowledge", "PO2|Problem analysis", "PO3|Design of solutions", "PO4|Modern tool usage", "PSO1|Develop software and data-driven applications", "PSO2|Apply cloud, AI and security practices"),
  }),
  P("dean", "Dean's Message", UserRound, {
    Message: [{ dean: "message" }],
    Profile: [{ dean: "profile" }],
  }),
  P("faculty", "Faculty Profiles", Users, { Faculty: people("Dr. A. Kumar|Professor, AI & ML", "Dr. P. Rao|Professor, Networks", "Prof. S. Devi|Associate Professor, Data Science", "Mr. K. Naresh|Assistant Professor, Web Technologies", "Ms. R. Priya|Assistant Professor, Cloud Computing", "Mr. M. Imran|Assistant Professor, Cyber Security") }),
  P("labs", "Laboratories", FlaskConical, { Labs: t("Lab|Systems|In-charge", "Programming Lab|60|Mr. K. Naresh", "Data Science Lab|60|Prof. S. Devi", "Networks Lab|36|Dr. P. Rao", "AI & ML Lab|36|Dr. A. Kumar") }),
  P("curriculum", "Curriculum & Syllabus", BookOpen, { "B.Tech": t("Semester|Core subjects|Credits", "I|Maths, C Programming|20", "III|Data Structures, DBMS|22", "V|Operating Systems, Networks|22", "VII|Machine Learning, Cloud|20"), "M.Tech": t("Semester|Core subjects|Credits", "I|Advanced Algorithms|18", "II|Distributed Systems|18") }),
  P("bos", "BOS Members", Gavel, { Members: t("Name|Role", "Dr. Head of Department|Chairperson", "External Professor|University nominee", "Industry Expert|Member", "Alumni Representative|Member") }),
  P("committees", "Committees", UsersRound, { Committees: t("Committee|Coordinator", "Academic Committee|Dr. P. Rao", "Anti-Ragging|Prof. S. Devi", "Placement|Mr. M. Imran") }),
  P("incharges", "Class Incharges", ClipboardList, { Incharges: t("Year|Section|Incharge", "I|A|Ms. R. Priya", "II|A|Mr. K. Naresh", "III|B|Mr. M. Imran", "IV|A|Prof. S. Devi") }),
  P("facilities", "Infrastructure", Building2, { Facilities: t("Facility|Details", "Smart classrooms|Projector and digital board", "Seminar hall|200 seats", "Library|Department reference section", "Internet|Campus Wi-Fi") }),
  P("research", "Research & Publications", Microscope, { Publications: t("Title|Author|Year", "Deep learning for crop disease detection|Dr. A. Kumar|2025", "Secure routing in IoT networks|Dr. P. Rao|2024"), Areas: t("Area|Lead", "Artificial Intelligence|Dr. A. Kumar", "Cyber Security|Mr. M. Imran") }),
  P("events", "Events", CalendarDays, {
    "2024-25": t("Event|Date", "Session on Idea to Impact|11 Nov 2024", "Hands-on workshop on data visualization using Power BI|21–26 Oct 2024", "Hands-on workshop on Salesforce Platform Developer|21–26 Oct 2024", "Students cultural fest Saarang-2024|4 Oct 2024", "24-hour national level hackathon|23–24 Aug 2024"),
    "2023-24": t("Event|Date", "Convocation Fiesta|6 Jul 2024", "Au Revoir|1 May 2024", "IV year students’ Signature Day|26 Apr 2024", "MERN stack web development workshop|3 Apr 2024", "Verbal Voyage|28 Feb 2024", "Flashmob|27 Feb 2024", "Techspardha 2k24|15 Feb 2024", "Smart agriculture project expo|22 Jan 2024", "Ethnic Day|11 Nov 2023"),
    "2022-23": t("Event|Date", "Smart India Hackathon|25–29 Aug 2022", "Prototype design on robotics|21 Oct 2022", "Two-day workshop on AWS cloud computing|18–19 Nov 2022", "Three-day workshop on UI/UX design|19–22 Dec 2022", "Two-day workshop on coding skills|31 Mar – 1 Apr 2023", "Coding contest|5 May 2023", "3-day hands-on workshop on Agile & Scrum|22–24 Jun 2023"),
    "2021-22": t("Event|Date", "Club activity inauguration|27 Nov 2021", "Udhbhava technical club: Your Start-up Story|4 Dec 2021", "Five-day workshop on website design and development|14–18 Dec 2021", "University toppers of CSE department 2021|17 Dec 2021", "Sparks-Intelligentia 22|29 Mar 2022", "UI designing hackathon|16 May 2022", "Bootcamp on data analytics|31 May – 4 Jun 2022"),
  }),
  P("achievements", "Achievements", Trophy, { Students: t("Student|Achievement|Year", "Team CodeCraft|National hackathon winners|2024", "Student G|University topper|2025"), Faculty: t("Faculty|Achievement|Year", "Dr. A. Kumar|Scopus journal publication|2025", "Prof. S. Devi|Best Teacher award|2024") }),
  P("clubs", "Professional Bodies & Clubs", Award, { Bodies: t("Name|Type", "CSI Student Chapter|Professional body", "IEEE Student Branch|Professional body", "Udhbhava|Technical club") }),
  P("magazine", "Newsletter & Magazine", Newspaper, { Issues: t("Publication|Issue", "CSE Newsletter|July–December 2026", "Technical Magazine|2025-26") }),
  P("placements", "Placements", Briefcase, { "Placed students": { placed: true }, Summary: t("Batch|Offers|Highest package", "2025|410|28 LPA", "2024|365|18 LPA") }),
  P("projects", "Projects", FolderKanban, { Projects: t("Project|Team|Year", "Smart irrigation system|Team 04|2025", "Campus chatbot|Team 11|2025", "Attendance with QR codes|Team 07|2024") }),
  P("industry", "Industry & Collaborations", Handshake, { MoUs: t("Partner|Focus", "Sample Cloud Partner|Training", "Sample Software Firm|Internships") }),
  P("downloads", "Downloads", Download, { Files: t("Document|Status", "Academic calendar|To be uploaded", "B.Tech syllabus|To be uploaded", "Newsletter|To be uploaded") }),
];