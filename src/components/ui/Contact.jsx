"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Contact({ setMotionEnabled }) {
  const [formData, setFormData] = useState({
    name: "",
    type: "project",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");

    // Build WhatsApp draft
    const text = `Hello! I'd like to discuss a ${formData.type}.\n\nName: ${formData.name}\n\nMessage:\n${formData.message}`;
    const url = `https://wa.me/15551234567?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("success");
      setFormData({ name: "", type: "project", message: "" });
    }, 800);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            Contact
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.1] mb-6">
            LET'S WORK TOGETHER.
          </h2>
          <p className="text-lg text-[var(--muted)] max-w-2xl">
            Have a project in mind? A question about my work? Just want to say hello?
            I read every message.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact Info + Latest Build */}
          <div className="space-y-12">
            {/* Direct Contact Links */}
            <div>
              <h3 className="text-caption1 font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
                Direct lines
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:alex@riverchen.dev"
                  className="group flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--coral)/15", border: "1px solid var(--coral)/30", color: "var(--coral)" }}>
                    <i className="ph ph-envelope" style="font-size: 20px;"></i>
                  </div>
                  <div>
                    <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                      Email
                    </p>
                    <p className="text-body4 font-medium text-[var(--ink)] group-hover:text-[var(--coral)] transition-colors">
                      alex@riverchen.dev
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/alexriverchen"
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--lilac)/15", border: "1px solid var(--lilac)/30", color: "var(--lilac)" }}>
                    <i className="ph ph-instagram-logo" style="font-size: 20px;"></i>
                  </div>
                  <div>
                    <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                      Instagram
                    </p>
                    <p className="text-body4 font-medium text-[var(--ink)] group-hover:text-[var(--lilac)] transition-colors">
                      @alexriverchen
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+15551234567"
                  className="group flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--peach)/15", border: "1px solid var(--peach)/30", color: "var(--peach)" }}>
                    <i className="ph ph-phone" style="font-size: 20px;"></i>
                  </div>
                  <div>
                    <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                      Phone
                    </p>
                    <p className="text-body4 font-medium text-[var(--ink)] group-hover:text-[var(--peach)] transition-colors">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </a>

                <a
                  href="https://maps.app.goo.gl/example"
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--lime)/15", border: "1px solid var(--lime)/30", color: "var(--lime)" }}>
                    <i className="ph ph-map-pin" style="font-size: 20px;"></i>
                  </div>
                  <div>
                    <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                      Location
                    </p>
                    <p className="text-body4 font-medium text-[var(--ink)] group-hover:text-[var(--lime)] transition-colors">
                      San Francisco, CA (remote-friendly)
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Latest Build Reel */}
            <div className="card p-6" style="border: 1px solid var(--line)/20;">
              <h3 className="text-h5 mb-4">Latest build</h3>
              <div className="aspect-video rounded-xl overflow-hidden relative" style="background: var(--page-bg);">
                <div className="absolute inset-0 flex items-center justify-center" style="background: linear-gradient(135deg, var(--coral)/10, var(--lilac)/10);">
                  <div class="text-center">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{ background: "var(--coral)/15", border: "1px solid var(--coral)/30", color: "var(--coral)" }}>
                      <i className="ph ph-play-circle" style="font-size: 32px;"></i>
                    </div>
                    <p className="text-body4 font-medium">Portfolio v3 — Launch walkthrough</p>
                    <p className="text-caption2 text-[var(--muted)] mt-1">2:47 · Posted 3 days ago</p>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", color: "white" }}>
                    <i className="ph ph-share" style="font-size: 18px;"></i>
                  </button>
                  <button className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", color: "white" }}>
                    <i className="ph ph-heart" style="font-size: 18px;"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Project Form */}
          <div className="reveal card p-8" style="border: 1px solid var(--line)/20;">
            <h3 className="text-h4 mb-2">Start a project</h3>
            <p className="text-body5 mb-8" style="color: var(--color-text-muted);">
              Tell me what you're building. I'll reply within 24 hours with thoughts and a rough timeline.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="text-caption1 font-semibold text-[var(--muted)] mb-2 block">
                  Name
                </label>
                <input
                  ref={ref}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="type" className="text-caption1 font-semibold text-[var(--muted)] mb-2 block">
                  What's this about?
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="project">New project</option>
                  <option value="consulting">Consulting / Advisory</option>
                  <option value="speaking">Speaking / Workshop</option>
                  <option value="mentoring">Mentoring</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-caption1 font-semibold text-[var(--muted)] mb-2 block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="input resize-y min-h-[120px]"
                  placeholder="What are you building? What's the timeline? Any constraints?"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== "idle"}
                className="w-full btn btn-primary btn-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === "submitting" && (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Opening WhatsApp...
                  </>
                )}
                {status === "success" && (
                  <>
                    <span className="mr-2">✓</span>
                    WhatsApp opened — draft ready to send
                  </>
                )}
                {status === "idle" && (
                  <>
                    <i className="ph ph-whatsapp-logo mr-2" style="font-size: 20px;"></i>
                    Open WhatsApp with draft
                  </>
                )}
              </motion.button>

              <p className="text-caption2 text-center" style="color: var(--color-text-muted);">
                This opens WhatsApp with a pre-written draft. You review and send.
                <br />No messages are sent automatically.
              </p>
            </form>

            {/* Status messages */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 rounded-xl"
                style={{ background: "var(--coral)/10", border: "1px solid var(--coral)/30" }}
              >
                <p className="text-body5 font-medium" style="color: var(--coral);">
                  ✓ WhatsApp opened with your draft. Just hit send.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}