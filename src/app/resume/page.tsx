import { Briefcase, GraduationCap, Lightbulb, Eye, User, Code } from "lucide-react";
import React from 'react'
import { ExperienceCard } from "../components/ExperienceCard";

const summary = "Software engineer with 3+ years of experience across web, backend and mobile, mostly in TypeScript, Python and Go. I have worked on a payments platform for a U.S. financial institution and on a fintech codebase at Lendsqr, and built a design tool at Afro Fashion Fuse. I also create engineering tasks used to train and evaluate AI models at Mercor.";

const experiences = [
    {
        title: "Software Engineering Contractor",
        company: "Mercor",
        location: "Remote",
        date: "Oct 2026 – Present",
        bullets: [
            "Build and record realistic software engineering workflows used to train and evaluate frontier AI models. I write the task spec, prepare synthetic test data and starter code, and pass a quality and originality review before recording.",
            "Explain my technical decisions out loud while I work, so each recording captures the reasoning behind the steps.",
            "Found and fixed an IDOR flaw in a Flask REST API using role-based Postman environments and the VS Code debugger. The fix is a shared ownership check that returns 404 instead of 403 so IDs can't be enumerated. Added pytest and Postman tests for every role and submitted it as a pull request with a security write-up.",
            "Localised a booking web app for Nigeria, Ghana and Côte d'Ivoire using locale files and JavaScript Intl APIs (CFA franc currency, per-clinic time zones, French plural rules), and used pseudo-localisation to fix layout overflow at 360 px.",
            "Follow strict rules on data privacy, licensing and documentation in every submission.",
        ]
    },
    {
        title: "Software Engineer",
        company: "Afro Fashion Fuse",
        date: "Jan 2025 – Present",
        bullets: [
            "Built a responsive frontend with Next.js 13+, TypeScript and TailwindCSS that cut UI load times by 30%.",
            "Built a parametric garment design studio with Fabric.js v6 for real-time editing of SVG pattern blocks, which gave users 50% more design flexibility.",
            "Wrote a measurement-based scaling system that maps garments onto a standard human avatar and keeps fit ratios consistent across screen sizes.",
            "Introduced anchor-based JSON metadata to align garment parts, which cut manual adjustment errors and improved pattern accuracy by 40%.",
            "Added PNG/SVG export with JSON configs for re-rendering and 3D previews, and moved shared code into library modules, cutting integration time for new garment types by 25%.",
        ]
    },
    {
        title: "Software Developer",
        company: "Private contract for a U.S. financial institution (under NDA)",
        location: "Remote",
        date: "Mar 2026 – Aug 2026",
        bullets: [
            "Worked remotely on a platform that handles very high-value transactions between large merchants (mega-stores, supermarkets) and financial institutions such as banks.",
            "Created and managed SUGA pools and virtual cards.",
            "Raised transaction limits by updating the platform's rules to Fiserv FDMS North's specifications, on every route a transaction can take (REST, SOAP, FTP and others).",
            "Implemented, tested, refactored, reviewed and deployed APIs to production, covering bug fixes, new features and improvements to existing code.",
            "Built workaround routes for an institution with a different authentication setup so it could use the same functionality as the others.",
        ]
    },
    {
        title: "Backend Developer",
        company: "Lendsqr",
        location: "Nigeria",
        date: "Dec 2023 – Sep 2024",
        bullets: [
            "Led the migration of the codebase from JavaScript to TypeScript with an emphasis on object-oriented design and security.",
            "Refactored legacy code and debugged and optimised implementations using complexity analysis and SDLC best practice.",
            "Built new features on the payment and loan logic of the platform.",
        ]
    },
    {
        title: "Tech Support",
        company: "Consummate Traders",
        location: "Abuja, Nigeria",
        date: "Sep 2023 – Dec 2023",
        bullets: [
            "Worked with the technical team to keep operations running smoothly and investigated problems to improve product quality.",
        ]
    },
    {
        title: "Full Stack Software Developer",
        company: "Buzz.ng",
        location: "Abuja, Nigeria",
        date: "Dec 2022 – Jun 2023",
        bullets: [
            "Led a team building a cross-platform app with React Native.",
            "Built RESTful endpoints with CRUD operations on an SQL database, using Node packages for authentication, authorisation and an ORM.",
            "Built the front-end screens to design, using react-native-maps, Google Autocomplete and Expo.",
        ]
    },
];

const skillGroups = [
    { label: "Languages", skills: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Java', 'C'] },
    { label: "Web & Mobile", skills: ['React', 'Next.js', 'Angular', 'React Native', 'TailwindCSS', 'Node.js', 'Express', 'Flask', 'FastAPI', 'Django', 'Fiber'] },
    { label: "AI", skills: ['LangChain', 'Gemini AI', 'Retrieval-augmented generation (RAG)', 'Deepgram'] },
    { label: "Databases", skills: ['PostgreSQL', 'SQL', 'MongoDB'] },
    { label: "Tools & Cloud", skills: ['AWS', 'Git', 'GitHub', 'Linux', 'RabbitMQ', 'Postman', 'pytest', 'VS Code'] },
    { label: "Practices", skills: ['SOLID', 'Object-oriented design', 'Complexity analysis', 'Code review', 'Internationalisation'] },
];

const projectsAndOpenSource = [
    {
        title: "HNG Internship",
        tags: "Node.js, TypeScript, AWS, SQL, RabbitMQ, Deepgram",
        bullets: [
            "Built the backend for a Chrome extension that records video, saves it to the cloud and transcribes it with Deepgram.",
            "Wrote CRUD APIs for an event-planning app and a job board, and helped teammates debug their mobile code.",
            "Worked with a small team on a retrieval-augmented generation (RAG) agent in Go using LangChain and Gemini AI.",
        ]
    },
    {
        title: "Major League Hacking",
        tags: "Open source, Career Week, Hacktoberfest",
        bullets: [
            "Contributed to open-source projects including OMRchecker, Python-Programs, CO2.js and GreenSoftwareDirectory.",
            "Used Auth0, Google AI and a MongoDB-based RAG setup during hack weeks.",
        ]
    },
];

const sectionHeading = "text-3xl font-semibold text-gray-800 mb-5 border-b-2 border-blue-400 pb-2 flex items-center";

const Resume: React.FC = () => {

    return (
        <div className="bg-white shadow-lg rounded-lg p-8 border border-gray-200">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 flex items-center">
                <Briefcase size={36} className="text-blue-500 mr-3" /> My Resume
            </h2>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Below is a summary of my professional experience, education, and skills.
                You can also view my full resume as a PDF.
            </p>

            {/* View Resume Button */}
            <div className="mb-10 text-center">
                <a
                    href="/MyResume.pdf"
                    className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg
         hover:bg-green-700 transition-colors duration-300 transform hover:scale-105
         focus:outline-none focus:ring-4 focus:ring-green-300"
                    aria-label="View Full Resume"
                >
                    <Eye size={24} className="mr-3" />
                    View Full Resume (PDF)
                </a>
            </div>

            {/* Summary Section */}
            <section className="mb-10">
                <h3 className={sectionHeading}>
                    <User size={28} className="text-blue-500 mr-2" /> Summary
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">{summary}</p>
            </section>

            {/* Skills Section */}
            <section className="mb-10">
                <h3 className={sectionHeading}>
                    <Lightbulb size={28} className="text-blue-500 mr-2" /> Technical Skills
                </h3>
                <div className="space-y-4">
                    {skillGroups.map((group) => (
                        <div key={group.label} className="sm:flex sm:items-start sm:gap-4">
                            <p className="font-semibold text-gray-800 sm:w-36 sm:shrink-0 sm:pt-1 mb-2 sm:mb-0">{group.label}</p>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full shadow-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Experience Section */}
            <section className="mb-10">
                <h3 className={sectionHeading}>
                    <Briefcase size={28} className="text-blue-500 mr-2" /> Experience
                </h3>

                <div className="space-y-6">
                    {experiences.map((exp) => (
                        <ExperienceCard
                            key={`${exp.company}-${exp.date}`}
                            title={exp.title}
                            company={exp.company}
                            location={exp.location}
                            date={exp.date}
                            bullets={exp.bullets}
                        />
                    ))}
                </div>
            </section>

            {/* Projects and Open Source Section */}
            <section className="mb-10">
                <h3 className={sectionHeading}>
                    <Code size={28} className="text-blue-500 mr-2" /> Projects & Open Source
                </h3>
                <div className="space-y-6">
                    {projectsAndOpenSource.map((item) => (
                        <div key={item.title} className="p-5 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                            <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                            <p className="text-md text-gray-600 mb-2">{item.tags}</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                {item.bullets.map((point, idx) => (
                                    <li key={idx}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education Section */}
            <section>
                <h3 className={sectionHeading}>
                    <GraduationCap size={28} className="text-blue-500 mr-2" /> Education
                </h3>

                <div className="p-5 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                    <h4 className="text-xl font-bold text-gray-900">
                        B.Eng. Electrical and Electronics Engineering
                    </h4>
                    <p className="text-md text-gray-600">Nile University of Nigeria · Abuja, Nigeria | CGPA: 4.38</p>
                </div>
            </section>
        </div>
    );

};

export default Resume;
