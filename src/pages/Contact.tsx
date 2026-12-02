
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import SectionLabel from "../components/common/SectionLabel";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Form submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <section className="contact-page section-padding">

      <div className="contact-page__header">
        <SectionLabel>GET IN TOUCH</SectionLabel>

        <h1>
          Let's Create
          <br />
          Something <span>Meaningful.</span>
        </h1>

        <p>
          Have a project in mind? Tell us what you're
          planning. We'd love to hear about it.
        </p>
      </div>

      <div className="contact-layout">

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Let's Talk About Your Project.</h2>

          <p>
            From video production and editing to social
            media and digital development, let's discuss
            how we can bring your ideas to life.
          </p>

          <div className="contact-info__item">
            <Mail size={21} />
            <div>
              <small>Email Us</small>
              <a href="mailto:hello@edlineproductions.com">
                hello@edlineproductions.com
              </a>
            </div>
          </div>

          <div className="contact-info__item">
            <Phone size={21} />
            <div>
              <small>Call Us</small>
              <span>Add your business phone number</span>
            </div>
          </div>

          <div className="contact-info__item">
            <MapPin size={21} />
            <div>
              <small>Our Location</small>
              <span>Add your office location</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <h2>Tell Us About Your Project</h2>

          <div className="contact-form__group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-form__row">
            <div className="contact-form__group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Your phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="contact-form__group">
            <label htmlFor="service">What Do You Need?</label>

            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="Video Editing">Video Editing</option>
              <option value="Production & Shooting">
                Production & Shooting
              </option>
              <option value="Social Media Management">
                Social Media Management
              </option>
              <option value="Website Development">
                Website Development
              </option>
              <option value="App Development">
                App Development
              </option>
              <option value="Advertising & Campaigns">
                Advertising & Campaigns
              </option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="contact-form__group">
            <label htmlFor="message">Project Details</label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us a little about your project..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="contact-form__submit">
            Send Your Inquiry
            <ArrowUpRight size={19} />
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
