import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Newsletter from "../components/Newsletter";


// ⭐ Optional banner photo: save it as src/assets/contact/hero.jpg (or .png / .webp).
// If there is no photo, the banner stays solid green.
const heroFiles = import.meta.glob("../assets/contact/hero.*", {
  eager: true,
  import: "default",
});
const HERO_IMAGE = Object.values(heroFiles)[0];

// ⭐ CHANGE THESE: the details below are only SAMPLES.
const WHATSAPP_URL = "https://wa.me/234XXXXXXXXXX"; // country code + number, no + and no spaces
const MAP_ADDRESS = "Ikeja, Lagos, Nigeria"; // what the map should show

const INFO = [
  { Icon: FiMapPin, title: "Visit us", lines: ["12 Allen Avenue, Ikeja", "Lagos, Nigeria"] },
  { Icon: FiPhone, title: "Call us", lines: ["+234 812 345 6789"] },
  { Icon: FiMail, title: "Email us", lines: ["support@shopeasy.com"] },
  { Icon: FiClock, title: "Opening hours", lines: ["Mon to Sat: 8am to 6pm", "Sunday: Closed"] },
];

const SUBJECTS = [
  "General question",
  "Order status",
  "Returns and refunds",
  "Delivery",
  "Feedback",
];

// The form starts empty
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: SUBJECTS[0],
  message: "",
};

// Gives an input its style. A red border shows when there is an error.
function inputClass(hasError) {
  return `w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-700 ${
    hasError ? "border-red-500" : ""
  }`;
}

// A small reusable piece: a label, the input (children), and an error message
function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold mb-1">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Contact() {
  // Memory boxes: what is typed, the error messages, and "has it been sent?"
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // ⭐ One function for ALL the inputs.
  // Each input has a name (like "email"), so we know which box to update.
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear that field's error as soon as the person starts fixing it
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }

  // Check every field and collect the problems
  function validate() {
    const found = {};

    if (form.name.trim().length < 2) {
      found.name = "Please enter your name.";
    }

    const email = form.email.trim();
    if (!email.includes("@") || !email.includes(".")) {
      found.email = "Please enter a valid email address.";
    }

    // Phone is optional, but if it is filled in, it should look like a number
    if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 7) {
      found.phone = "Please enter a valid phone number.";
    }

    if (form.message.trim().length < 10) {
      found.message = "Please write at least 10 characters.";
    }

    return found;
  }

  function handleSubmit(e) {
    // Stop the browser from reloading the page
    e.preventDefault();

    const found = validate();
    setErrors(found);

    // If there is any problem, stop here and show the messages
    if (Object.keys(found).length > 0) return;

    // This is a demo: the message is not sent anywhere yet.
    setSent(true);
    setForm(EMPTY_FORM);
  }

  return (
    <div>

      {/* PAGE BANNER */}
      <section
        className="relative bg-linear-to-r from-green-600 to-green-300 bg-cover bg-center text-white"
        style={HERO_IMAGE ? { backgroundImage: `url('${HERO_IMAGE}')` } : undefined}
      >
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-14 md:py-20 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">Contact Us</h1>
          <p className="mt-3 text-gray-100 max-w-xl mx-auto">
            Questions about an order or a product? Send us a message and we
            will get back to you.
          </p>
        </div>
      </section>

      {/* TWO COLUMNS: details on the left, form on the right.
          Phones = stacked. Laptops (lg:) = side by side. */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 lg:grid-cols-[1fr_1.5fr]">

        {/* LEFT: contact details */}
        <div>
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <p className="mt-2 text-gray-600">
            Choose the way that is easiest for you.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {INFO.map(({ Icon, title, lines }) => (
              <div
                key={title}
                className="flex gap-4 bg-white border rounded-xl p-4"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xl">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  {lines.map((line) => (
                    <p key={line} className="text-sm text-gray-600">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-5 py-3 rounded-lg hover:bg-green-700">
            <FaWhatsapp size={20} /> Chat on WhatsApp
          </a>
        </div>

        {/* RIGHT: the message form */}
        <div className="bg-white border rounded-xl p-5 sm:p-8 shadow-sm">
          {sent ? (
            // Thank-you message after sending
            <div className="text-center py-10">
              <p className="text-4xl">✅</p>
              <h2 className="mt-3 text-2xl font-bold">Message sent!</h2>
              <p className="mt-2 text-gray-600">
                Thank you for contacting us. We will reply as soon as we can.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-5 bg-green-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-800"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold">Send us a message</h2>

              {/* noValidate lets OUR messages show instead of the browser's */}
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">

                {/* Name and email: stacked on phones, side by side from small screens up */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" error={errors.name}>
                    <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass(errors.name)} />
                  </Field>

                  <Field label="Email" htmlFor="email" error={errors.email}>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass(errors.email)} />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Phone (optional)" htmlFor="phone" error={errors.phone}>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="0801 234 5678" className={inputClass(errors.phone)} />
                  </Field>

                  <Field label="Subject" htmlFor="subject">
                    <select id="subject" name="subject" value={form.subject} onChange={handleChange} className={`${inputClass(false)} bg-white`} >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Message" htmlFor="message" error={errors.message}>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="How can we help?" className={inputClass(errors.message)}
                  ></textarea>
                </Field>

                <button
                  type="submit"
                  className="w-full bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800"
                >
                  Send message
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* MAP: shows the address from MAP_ADDRESS at the top of the file */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="rounded-xl overflow-hidden border h-72 md:h-96">
          <iframe title="Our location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_ADDRESS)}&output=embed`}
            className="w-full h-full"
            loading="lazy">
          </iframe>
        </div>
      </div>

      {/* ⭐ THE NEWSLETTER, at the bottom of the Contact page */}
      <Newsletter />
    </div>
  );
}

export default Contact;