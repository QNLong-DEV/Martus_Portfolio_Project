// Thông tin cá nhân dùng chung cho toàn bộ trang.
// Sửa ở đây là cập nhật ở mọi nơi (sidebar, introduction, contact, footer).
// Nguồn: CV trong public/Quach_Ngoc_Long_CV.pdf

export const profile = {
    firstName: "QUÁCH",
    lastName: "NGỌC LONG",
    fullName: "Quách Ngọc Long",
    brand: "MARTUS PORTFOLIO",
    role: "Software Engineering Trainee",
    location: "Ho Chi Minh City, Vietnam",
    email: "quachlong02062005@gmail.com",

    // File CV nằm trong thư mục public/. Đổi CV thì chỉ cần ghi đè file đó.
    cvUrl: `${import.meta.env.BASE_URL}Quach_Ngoc_Long_CV.pdf`,
    cvFileName: "Quach_Ngoc_Long_CV.pdf",

    // Nếu có Formspree (https://formspree.io) thì điền form ID vào đây (vd: "xyzabcde").
    // Để trống thì form Contact sẽ mở ứng dụng email của người xem (mailto).
    formspreeId: "",

    greetings: ["Hello, I am . . . . .", "わたしは . . . . .", "Tôi là . . . . ."],
    titles: [
        "Software Engineering Trainee",
        "ReactJS Developer",
        "Java Spring Boot Developer",
        "Full-stack Web Developer",
    ],
    summary:
        "Final-year Software Engineering student at the Industrial University of Ho Chi Minh City (IUH). I build full-stack web apps with ReactJS + TypeScript on the front end and Java Spring Boot on the back end.",

    // Dòng "Open to work" nổi bật ở đầu trang. Đặt open: false để ẩn.
    availability: {
        open: true,
        text: "Open to Software Engineering internships · Ho Chi Minh City",
    },

    socials: [
        { name: "GitHub", url: "https://github.com/QNLong-DEV" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/qnlong-dev" },
        { name: "Facebook", url: "https://www.facebook.com/long.quach.330/" },
        { name: "Instagram", url: "https://www.instagram.com/martus.qu/" },
    ],
};

export const education = [
    {
        period: "2023 - 2028",
        school: "Industrial University of Ho Chi Minh City",
        major: "Software Engineering",
        gpa: "3.28 / 4.0",
        // Môn học / đồ án tiêu biểu (để trống thì tự ẩn)
        highlights: [],
    },
];

// Chứng chỉ, giải thưởng, học bổng, khóa học online...
export const certificates = [
    { name: "Google AI Professional", issuer: "Google", year: "Aug 5, 2026" },
];

// Lưu ý: CV hiện chưa ghi trình độ ngoại ngữ — nên bổ sung vào CV cho khớp.
export const languages = [
    { name: "English", level: "B2" },
    { name: "Japanese", level: "JLPT N4" },
    { name: "Vietnamese", level: "Native" },
];
