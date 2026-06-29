import "./css/Skilltag.css"
function Skilltag({ link, text }) {
    return (
        <div className="skill_tag">
            <img src={link} alt="" />
            <p>{text}</p>
        </div>
    );
}

export default Skilltag;