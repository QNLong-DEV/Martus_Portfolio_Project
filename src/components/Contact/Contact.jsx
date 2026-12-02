import { useState } from "react";
import { FiAlertCircle, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { profile } from "../../data/profile";
import SectionTitle from "../SectionTitle/SectionTitle";
import SocialIcon from "../SocialIcon";
import "./Contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Kiểm tra dữ liệu form, trả về { tênÔ: "thông báo lỗi" }.
// Thay cho bong bóng lỗi mặc định của trình duyệt (không đổi màu được).
function validate(values) {
    const errors = {};
    if (!values.name.trim()) errors.name = "Please enter your name.";
    if (!values.email.trim()) errors.email = "Please enter your email.";
    else if (!EMAIL_RE.test(values.email.trim())) errors.email = "That email doesn't look right — e.g. name@example.com.";
    if (!values.message.trim()) errors.message = "Please write a short message.";
    else if (values.message.trim().length < 10) errors.message = "Your message is a bit short (at least 10 characters).";
    return errors;
}

function Field({ label, name, error, as: Tag = "input", onChange, ...props }) {
    const errorId = `${name}-error`;
    return (
        <label className={`form_field ${error ? "has_error" : ""}`}>
            <span>{label}</span>
            <Tag
                name={name}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? errorId : undefined}
                onChange={onChange}
                {...props}
            />
            {error && (
                <span id={errorId} className="field_error">
                    <FiAlertCircle aria-hidden="true" />
                    {error}
                </span>
            )}
        </label>
    );
}

// Nếu có profile.formspreeId -> gửi form qua Formspree (không cần backend).
// Nếu không -> mở ứng dụng email của người xem với nội dung đã điền sẵn.
function Contact() {
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [errors, setErrors] = useState({});

    // Xóa lỗi của ô ngay khi người dùng sửa lại
    const clearError = (e) => {
        const { name } = e.target;
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const values = {
            name: data.get("name") ?? "",
            email: data.get("email") ?? "",
            message: data.get("message") ?? "",
        };

        const found = validate(values);
        setErrors(found);
        const firstInvalid = Object.keys(found)[0];
        if (firstInvalid) {
            form.elements[firstInvalid].focus();
            return;
        }

        if (!profile.formspreeId) {
            const subject = `Portfolio contact from ${data.get("name")}`;
            const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
            window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            return;
        }

        setStatus("sending");
        try {
            const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" },
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="contact_section section" aria-labelledby="contact-title">
            <SectionTitle id="contact-title">Contact</SectionTitle>

            <div className="contact_grid">
                <div className="contact_info">
                    <p className="contact_lead">
                        Have an opportunity, a project idea, or just want to say hi?
                        Feel free to reach out — I'll get back to you as soon as possible.
                    </p>

                    <ul className="contact_list">
                        <li>
                            <FiMail aria-hidden="true" />
                            <a href={`mailto:${profile.email}`}>{profile.email}</a>
                        </li>
                        <li>
                            <FiMapPin aria-hidden="true" />
                            <span>{profile.location}</span>
                        </li>
                    </ul>

                    <ul className="contact_socials">
                        {profile.socials.map((social) => (
                            <li key={social.name}>
                                <a href={social.url} target="_blank" rel="noopener noreferrer">
                                    <SocialIcon name={social.name} />
                                    <span>{social.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <form className="contact_form" onSubmit={handleSubmit} noValidate>
                    <Field
                        label="Name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        error={errors.name}
                        onChange={clearError}
                    />
                    <Field
                        label="Email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        error={errors.email}
                        onChange={clearError}
                    />
                    <Field
                        as="textarea"
                        label="Message"
                        name="message"
                        rows="5"
                        placeholder="Hi Long, I'd like to talk about..."
                        error={errors.message}
                        onChange={clearError}
                    />

                    <button type="submit" className="contact_submit" disabled={status === "sending"}>
                        <FiSend aria-hidden="true" />
                        {status === "sending" ? "Sending..." : "Send message"}
                    </button>

                    <p className="contact_status" role="status">
                        {status === "sent" && "Thanks! Your message has been sent."}
                        {status === "error" && `Something went wrong. Please email me directly at ${profile.email}.`}
                    </p>
                </form>
            </div>
        </section>
    );
}

export default Contact;
