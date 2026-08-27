export const data = {
    name: "Martín Maldonado",
    email: "010maldonadocarlos@gmail.com",
    role: "Full Stack Developer",
    github: "https://github.com/cvmaldonado",
    githubName: "Martín Maldonado",
    linkedin: "https://linkedin.com/in/martín-maldonado/",
    linkedinName: "Martín Maldonado",
    location: "Guatemala",

    experience: [
        {
            title: "Fullstack Developer",
            company: "Correo Directo S.A",
            period: "Dec 2023 - Present",
            bullets: [
                "Developed REST APIs in Node.js for users, shipments, and reporting, with unit testing using Jest",
                "Created SQL procedures and functions (SQL Server / PostgreSQL) using CTEs and subqueries for billing reports",
                "Developed complete frontend modules using React, Angular, and Laravel — including filterable tables, dashboards, and drag & drop uploads",
                "Maintained and hardened APIs against security vulnerabilities",
            ],
        },
        {
            title: "Laboratory Coordinator",
            company: "Universidad Francisco Marroquín",
            period: "Nov 2022 - Dec 2023",
            bullets: [
                "Managed laboratory infrastructure and network systems",
                "Performed preventive and corrective maintenance of computer systems",
                "Strategically optimized equipment allocation and utilization",
            ],
        },
    ],
    work: [
        {
            tag: "BACKEND & APIs",
            title: "REST APIs that outlive their first version",
            description:
                "Built and maintain REST APIs in Node.js covering user management, shipments, and data ingestion — including report-generation endpoints that export directly to Excel. Ongoing work patching and hardening legacy endpoints against new vulnerabilities, backed by unit tests in Jest.",
            stack: ["Node.js", "REST APIs", "Jest"],
        },
        {
            tag: "DATA & REPORTING",
            title: "SQL that carries the business logic",
            description:
                "Designed stored procedures and PL/pgSQL functions that consolidate data across multiple tables into on-demand reports — invoicing breakdowns by warehouse, customer-creation audits filtered by country and date range — using CTEs, subqueries, and dynamic parameters. Also built a bulk notification procedure with per-customer tracking pixels to measure email open rates.",
            stack: ["SQL Server", "PostgreSQL", "PL/pgSQL", "CTEs"],
        },
        {
            tag: "FRONTEND",
            title: "From API to interface, fully wired",
            description:
                "Built frontend modules from scratch across Laravel, React, and Angular — data tables with filters and pagination, dashboards, and drag-and-drop file uploads. When no backend endpoint existed for it, implemented Excel export directly on the client side.",
            stack: ["React", "Angular", "Laravel", "Drag & Drop"],
            highlight: true,
        },
    ],
    stack: {
        languages: ["JavaScript", "TypeScript", "Python", "Java", "PHP"],
        frameworks: ["Laravel", "Node.js", "React", "Vue", "Angular", "Vite"],
        databases: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server"],
        devops: ["Git", "Docker", "Kubernetes", "CI/CD"],
        tools: ["Figma", "Postman"],
        environments: ["Linux", "Windows", "macOS"],
    },

}
