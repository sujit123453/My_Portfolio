import { Instagram, Linkedin, Mail, Phone, Send, Twitter } from "lucide-react";
import React, { useState } from "react";
import { toast, Bounce } from "react-toastify";

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.target);

    formData.append("access_key", "d30603bc-f76c-4018-b3f7-ef2a536a8c92");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      setTimeout(() => {
        toast.success("Send Successfully", {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
        setIsSubmitting(false);
      }, 1500);
    }
  };
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>
        <p className="text-center mb-12 max-w-2xl mx-auto text-shadow-gray-500">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities and ideas !
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6 justify-center">
              <div className="flex  items-center  space-x-4">
                <div className="p-3 rounded-full bg-white/5 border-gray-600 hover:text-cyan-400">
                  <Mail />
                </div>
                <div>
                  <a
                    href="mailto:sujitkr0846@gmail.com"
                    className="text-violet-300 hover:text-cyan-400 "
                  >
                    sujitkr0846@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex  items-center  space-x-4">
                <div className="p-3 rounded-full bg-white/5 border-gray-600 hover:text-cyan-400">
                  <Phone />
                </div>
                <div>
                  <a
                    href="tel:+91-6299515398"
                    className="text-violet-300 hover:text-cyan-400 "
                  >
                    +91-6299515398
                  </a>
                </div>
              </div>
              <div className="flex  items-center  space-x-4">
                <div className="p-3 rounded-full bg-white/5 border-gray-600 hover:text-cyan-400">
                  <Linkedin />
                </div>
                <div>
                  <a
                    href="https://www.linkedin.com/in/sujit-kumar0846/"
                    className="text-violet-300 hover:text-cyan-400 "
                  >
                    sujit_kumar
                  </a>
                </div>
              </div>
              <div className="flex  items-center  space-x-4">
                <div className="p-3 rounded-full bg-white/5 border-gray-600 hover:text-cyan-400">
                  <Twitter />
                </div>
                <div>
                  <a
                    href="https://www.linkedin.com/in/sujit-kumar0846/"
                    className="text-violet-300 hover:text-cyan-400 "
                  >
                    sujit kumar
                  </a>
                </div>
              </div>
              <div className="flex  items-center  space-x-4">
                <div className="p-3 rounded-full bg-white/5 border-gray-600 hover:text-cyan-400">
                  <Instagram />
                </div>
                <div>
                  <a
                    href="https://www.linkedin.com/in/sujit-kumar0846/"
                    className="text-violet-300 hover:text-cyan-400 "
                  >
                    sujit_kumar
                  </a>
                </div>
              </div>
            </div>
          </div>
          <span class="h-full border-l-2 border-gray-500"></span>
          <div className="  max-w-3xl">
            <h3 className="text-2xl  font-semibold mb-6">Send a Message</h3>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-white/5 focus:outline-hidden focus:ring-2 focus:ring-amber-100"
                  placeholder="sujit kumar..."
                />
              </div>
              <div>
                <label htmlFor="name">Email</label>
                <input
                  type="text"
                  name="email"
                  id="email"
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-white/5 focus:outline-hidden focus:ring-2 focus:ring-amber-100"
                  placeholder="sujit@gamil.com..."
                />
              </div>
              <div>
                <label htmlFor="name">Your Message</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-white/5 focus:outline-hidden focus:ring-2 focus:ring-amber-100"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className=" flex gap-2 w-full items-center justify-center  bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-semibold py-2 px-4 rounded-full shadow-md transition hover:brightness-110"
              >
                {isSubmitting ? "Sending..." : "Send Messages"}
                <Send />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
