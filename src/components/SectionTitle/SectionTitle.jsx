import "./SectionTitle.css";

function SectionTitle({ children, as: Tag = "h2", id }) {
    return (
        <div className="section_title">
            <span className="section_title_dash" aria-hidden="true">--</span>
            <Tag id={id} className="section_title_text">{children}</Tag>
        </div>
    );
}

export default SectionTitle;
