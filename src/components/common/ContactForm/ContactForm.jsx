
import React from "react";
import "./ContactForm.css";

const ContactForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        console.log(data);
    };

    return (
        <section className="contact-form">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">NAME</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Jane Smith"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">EMAIL</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="email@example.com"
                        required
                    />
                </div>

                <div className="form-group message-group">
                    <label htmlFor="message">MESSAGE</label>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="How can I help?"
                        required
                    />
                </div>

                <button type="submit" className="form-submit">
                    FILL OUT THE FORM
                </button>
            </form>
        </section>
    );
};

export default ContactForm;
