import "../Introduction/css/Introduction.css"
import avt from "../../../assets/avt.jpg"
import reactIcon from "../../../assets/react_icon.png"
import htmlIcon from "../../../assets/html.png"
import cssIcon from "../../../assets/css_icon.png"
import jsIcon from "../../../assets/js_icon.png"
import angularIcon from "../../../assets/angular_icon.png"
import nodeIcon from "../../../assets/node_icon.png"
import javaIcon from "../../../assets/java_icon.png"
import mongodbIcon from "../../../assets/mongodb_icon.png";
import { TypeAnimation } from "react-type-animation";
function Introduction() {

    return (
        <div className="introduction_body">
            <div className="body_left">
                <TypeAnimation
                    sequence={["Hello, I am . . . . .", 2000, "わたしは . . . . .", 2000, "Tôi là . . . . ."]}
                    wrapper="p"
                    speed={50}
                    repeat={Infinity}
                    className="i_am_p"
                />
                <div>
                    <h2 className="first_name">QUÁCH</h2>
                    <h2 className="last_name">NGỌC LONG</h2>
                </div>
                <TypeAnimation
                    sequence={[
                        "Last year Software Engineering student",
                        2000,
                        "Frontend Developer",
                        2000,
                        "Java Developer",
                        2000,
                        "React Developer",
                        2000,
                    ]}
                    wrapper="p"
                    speed={50}
                    repeat={Infinity}
                    className="last_year_student_p"
                />
                <p className="somedescrip_p">
                    I am a final-year Software Engineering student with a strong passion for Frontend Development. My long-term goal is to become a professional Frontend Software Engineer. Currently, I am focused on improving my technical skills, learning modern technologies, and gaining practical experience to continuously enhance my expertise and deliver high-quality user experiences.
                </p>
                <div className="social_info">
                    <a href="https://www.facebook.com/long.quach.330/" target="_blank">
                        <img src="src\assets\facebook_white.png" alt="" className="social_logo" />
                    </a>
                    <a href="https://www.instagram.com/martus.qu/" target="_blank">
                        <img src="src\assets\instagram_white.png" alt="" className="social_logo" />
                    </a>
                    <a href="https://www.linkedin.com/in/ng%E1%BB%8Dc-long-qu%C3%A1ch-3aa73130b/" target="_blank">
                        <img src="src\assets\linkedin_white.png" alt="" className="social_logo" />
                    </a>
                </div>
            </div>
            <div className="body_right">
                <img src={avt} className="avt" />

                <img src={htmlIcon} className="icon html" />
                <img src={cssIcon} className="icon css" />
                <img src={jsIcon} className="icon js" />
                <img src={reactIcon} className="icon react" />
                <img src={angularIcon} className="icon angular" />
                <img src={nodeIcon} className="icon node" />
                <img src={javaIcon} className="icon java" />
                <img src={mongodbIcon} className="icon mongodb" />
            </div>
        </div>
    );
}

export default Introduction;