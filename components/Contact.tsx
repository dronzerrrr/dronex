"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    service: "Website Development",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      setStatus("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      await addDoc(collection(db, "leads"), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      setStatus("Inquiry sent successfully 🚀");

      setFormData({
        name: "",
        email: "",
        business: "",
        service: "Website Development",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-black px-6 py-32 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/30">
            Start a Project
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Ready to build
            <br />
            <span className="text-white/35">
              something better?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/40">
            Tell us what you're building and we'll help turn
            the idea into a premium digital experience.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <h3 className="text-2xl font-medium">
              Let's talk about your project.
            </h3>

            <p className="mt-4 leading-7 text-white/40">
              Whether you need a website, web application,
              landing page, automation or AI integration,
              we're ready to help.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/30">
                  Services
                </p>

                <p className="mt-2 text-white/70">
                  Websites · Web Apps · E-commerce · AI · Automation
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-white/30">
                  Response Time
                </p>

                <p className="mt-2 text-white/70">
                  Usually within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none transition focus:border-white/30"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none transition focus:border-white/30"
              />

              <input
                type="text"
                name="business"
                value={formData.business}
                onChange={handleChange}
                placeholder="Business Name"
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none transition focus:border-white/30"
              />

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none"
              >
                <option>Website Development</option>
                <option>Landing Page</option>
                <option>E-commerce</option>
                <option>Web Application</option>
                <option>AI Integration</option>
              </select>

              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none transition focus:border-white/30"
              />

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-black transition hover:scale-[1.01] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Inquiry"}

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              {status && (
                <p className="text-sm text-white/70">
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}