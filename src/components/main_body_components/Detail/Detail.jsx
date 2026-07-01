import "./css/Detail.css";
import { FaAward } from "react-icons/fa";

function Detail() {
    return (
        <div className="detail_body">
            <div className="detail_left">
                <div className="title_pnl">
                    <p className="light_title">--</p>
                    <h3 className="title_p">Educated</h3>
                </div>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <p className="timeline-date">
                                2023 - now
                            </p>
                            <h2>
                                Industrial Of Ho Chi Minh City
                            </h2>
                            <p className="major">
                                Software Engineer
                            </p>
                            <p className="gpa">
                                GPA: <span>3.3 / 4.0</span>
                            </p>
                            <div className="achievement">
                                <h4>Certificate</h4>
                                <div className="achievement-item">
                                    <FaAward />
                                    {/* <span>
                                        Giải nhì cuộc thi lập trình sinh viên cấp trường 2023
                                    </span> */}
                                </div>

                                <div className="achievement-item">
                                    <FaAward />
                                    {/* <span>
                                        Học bổng khuyến khích học tập 4 học kỳ liên tiếp
                                    </span> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="detail_right">
                <div className="title_pnl">
                    <p className="light_title">--</p>
                    <h3 className="title_p">About me</h3>
                </div>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <p className="about_me_content">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aperiam, similique iure! Enim maiores quam deleniti non ullam, tenetur modi quaerat, nesciunt obcaecati eum saepe magni provident deserunt similique sapiente corporis? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem, quisquam neque error aliquam necessitatibus accusamus aut, ipsam suscipit quibusdam, odit alias dolores repellendus rerum veniam porro itaque. Rem, voluptatum quia?</p>
                            {/* <div className="skills">
                                <div className="Language_pnl">
                                    <p className="skill_title">Language</p>
                                    <ul className="detail_item">
                                        <li>English - B2 ()</li>
                                        <li>Japanese - JLPT N4</li>
                                    </ul>
                                </div>

                                <div className="code_language_pnl">
                                    <p className="skill_title">
                                        Skills
                                    </p>
                                    <ul className="detail_item">
                                        <li><h4>Frontend: </h4><p>HTML, CSS , Javascript(ES6+), ReactJS, Angular</p></li>
                                        <li><h4>Backend: </h4><p>Node.js, Java, Hibermate, Socket</p></li>
                                        <li><h4>Database: </h4><p>MariaDB, Microsoft SQL Server, MongoDB</p></li>
                                        <li><h4>Desktop Development: </h4><p>JavaFx</p></li>
                                        <li><h4>Version Control: </h4><p>Github</p></li>
                                    </ul>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Detail;