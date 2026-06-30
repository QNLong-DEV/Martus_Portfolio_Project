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
function Introduction() {

    return (
        <div className="introduction_body">
            <div className="body_left">
                <p className="i_am_p">Hello, I am . . . . . </p>
                <div>
                    <h2 className="first_name">QUÁCH</h2>
                    <h2 className="last_name">NGỌC LONG</h2>
                </div>
                <p className="last_year_student_p">Last year Software Engineering student</p>
                <p className="somedescrip_p">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis, animi ullam hic possimus numquam quae alias fuga delectus doloribus dolores deleniti, eos quaerat, repellendus eveniet debitis ea quasi quidem adipisci.
                </p>
                <div className="social_info">
                    <a href="https://www.facebook.com/long.quach.330/" target="_blank">
                        <img src="src\assets\facebook_white.png" alt="" className="social_logo" />
                    </a>
                    <a href="https://www.facebook.com/long.quach.330/" target="_blank">
                        <img src="src\assets\instagram_white.png" alt="" className="social_logo" />
                    </a>
                    <a href="https://www.facebook.com/long.quach.330/" target="_blank">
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