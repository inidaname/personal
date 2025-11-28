// components/Footer.jsx
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">
          Ready to optimize your stack?
        </h2>

        {/* Large Email */}
        <a
          href="mailto:saniyhassan@gmail.com"
          className="text-3xl md:text-5xl font-bold hover:text-blue-500 transition-colors break-words"
        >
          saniyhassan@gmail.com
        </a>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 mt-12 mb-16">
          <a
            href="#"
            aria-label="LinkedIn"
            className="p-3 bg-slate-900 rounded-full hover:bg-blue-600 transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="p-3 bg-slate-900 rounded-full hover:bg-slate-700 transition-colors"
          >
            <Github size={24} />
          </a>
          <a
            href="mailto:saniyhassan@gmail.com"
            aria-label="Email"
            className="p-3 bg-slate-900 rounded-full hover:bg-emerald-600 transition-colors"
          >
            <Mail size={24} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-slate-600 text-sm">
          © 2025 Hassan Sani. Built with Next.js & Tailwind.
        </p>
      </div>
    </footer>
  );
}
