import "../sidebarComponent/css/Avatarinfo.css"
function Avatarinfo() {

    return (
        <div className="logo_comp">
            <img src="src\assets\—Pngtree—default male avatar_5939655.png" alt="" className="logo_img" />
            <h1>Quách Ngọc Long</h1>
            <h2>Frontend Developer</h2>
            <div className="info">
                <div className="info_mini_panel">
                    <img src="src\assets\Pin_alt.png" alt="" className="info_logo" />
                    <p>HoChiMinh, Vietnam</p>
                </div>
                <div className="info_mini_panel">
                    <img src="src\assets\Message.png" alt="" className="info_logo" />
                    <a style={{ textDecoration: "none", color: "inherit", }}
                        href="mailto:quachlong02062005@gmail.com">quachlong02062005@gmail.com</a>
                </div>
            </div>
            <div className="social_logo_panel">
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
        </div >
    );
}
export default Avatarinfo;