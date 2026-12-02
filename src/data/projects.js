// Danh sách project hiển thị ở mục Projects (theo CV).
// Thêm project mới = thêm 1 object vào mảng; các card tự xen kẽ trái/phải.
// - `image`: import ảnh từ src/assets (nên dùng .webp ~1200px). Bỏ trống thì card hiện ảnh minh họa mặc định.
// - `live` / `github`: để trống ("") thì nút tương ứng tự ẩn.
//
// Ảnh project cũ (My Court / stadium) vẫn còn ở src/assets/project_stadium.webp nếu bạn muốn thêm lại:
// import stadiumImg from "../assets/project_stadium.webp";
import lubakiImg from "../assets/lubakiresortbanner.png";
export const projects = [
    {
        title: "Lubaki Resort – Resort Booking Website",
        role: "Full-stack Developer",
        status: "In progress",
        image: lubakiImg, // TODO: chụp màn hình website và thêm vào đây
        description:
            "A resort booking website with a React + TypeScript front end and a Spring Boot back end that serves REST APIs.",
        features: [
            "Organized the back end into Controller, Service and Repository layers so the code is easy to maintain and extend.",
            "Designed a 21-table MariaDB database. On first startup, the back end creates the database, runs the schema and loads sample data automatically.",
            "Developed authentication APIs for registering, logging in, changing passwords and viewing profiles. Passwords are hashed with BCrypt and never returned in API responses.",
            "Set up role-based accounts for three user types: Customer, Staff and Manager.",
            "Built the room listing API and connected it to the React front end, with Hibernate schema validation to keep entities in sync with the database.",
        ],
        techs: [
            "ReactJS",
            "TypeScript",
            "Vite",
            "Spring Boot",
            "Spring Data JPA",
            "Hibernate",
            "MariaDB",
            "BCrypt",
            "Maven",
        ],
        duration: "09/2026 - Present",
        live: "",
        github: "https://github.com/QNLong-DEV/LubakiResortWeb",
    },
];
