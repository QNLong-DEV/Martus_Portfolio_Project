import { FaJava } from "react-icons/fa";
import {
    SiCss,
    SiGit,
    SiHtml5,
    SiJavascript,
    SiMariadb,
    SiMongodb,
    SiReact,
    SiSpringboot,
    SiTypescript,
} from "react-icons/si";

// Các skill có icon: dùng cho sidebar và vòng icon quanh avatar ở phần Introduction.
// `intro: false` = chỉ hiện ở sidebar.
export const iconSkills = [
    { name: "HTML5", Icon: SiHtml5, color: "#e34f26" },
    { name: "CSS3", Icon: SiCss, color: "#1572b6" },
    { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
    { name: "ReactJS", Icon: SiReact, color: "#61dafb" },
    { name: "Java", Icon: FaJava, color: "#f89820" },
    { name: "Spring Boot", Icon: SiSpringboot, color: "#6db33f" },
    { name: "MariaDB", Icon: SiMariadb, color: "#c0765a" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
    { name: "Git", Icon: SiGit, color: "#f05032", intro: false },
];

// Bảng kỹ năng chi tiết ở mục Skills (theo CV).
export const skillGroups = [
    { label: "Languages", items: "Java, JavaScript, TypeScript" },
    { label: "Fundamentals", items: "OOP, Data Structures & Algorithms, Java Core" },
    { label: "Back-end", items: "Java Servlet, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, RESTful API" },
    { label: "Front-end", items: "HTML5, CSS3, Bootstrap 5, ReactJS" },
    { label: "Databases", items: "MariaDB, Microsoft SQL Server (SSMS), MongoDB" },
    { label: "Tools", items: "Git, GitHub, Maven, IntelliJ IDEA, VS Code, Postman, Vite, npm" },
];
