// Nội dung mục "About me" — lấy từ phần giới thiệu trong CV.

export const aboutParagraphs = [
    "I'm a final-year student majoring in Software Engineering at the Industrial University of Ho Chi Minh City (IUH). I'm especially interested in web development, and I've been building projects with ReactJS on the front end and Java Spring Boot on the back end.",
    "I enjoy turning ideas into working products, and I'm always eager to learn new technologies.",
    "I'm looking for an internship where I can apply my skills, learn from experienced engineers, and contribute to real-world projects.",
];

// Thông tin nhanh, hiển thị dạng thẻ bên cạnh đoạn giới thiệu.
// Có thể thêm { label: "Interests", value: "..." } để HR hiểu thêm về bạn.
export const quickFacts = [
    { label: "Based in", value: "Ho Chi Minh City, Vietnam" },
    { label: "Studying", value: "Software Engineering @ IUH (2023 - 2028)" },
    { label: "Focus", value: "Web development · ReactJS · Spring Boot" },
    { label: "Languages", value: "Vietnamese, English (B2), Japanese (N4)" },
];

// Soft skills (theo CV). `evidence` là 1 ví dụ cụ thể chứng minh kỹ năng;
// để trống ("") thì thẻ chỉ hiện tên kỹ năng.
export const softSkills = [
    {
        name: "Teamwork",
        // TODO: thêm ví dụ thật, vd: làm việc nhóm N người ở đồ án X, chia task qua GitHub.
        evidence: "",
    },
    {
        name: "Communication",
        // TODO: thêm ví dụ thật, vd: thuyết trình đồ án, trao đổi với khách hàng / giảng viên.
        evidence: "",
    },
    {
        name: "Self-learning",
        evidence: "Picked up TypeScript, Spring Boot and Spring Data JPA by building my own projects such as Lubaki Resort.",
    },
    {
        name: "Problem-solving",
        evidence: "Designed a 21-table database that creates its own schema and loads sample data automatically on first startup.",
    },
];
