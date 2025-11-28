// components/Hero.jsx
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-40 pb-20 md:pt-48 md:pb-32 bg-slate-50 relative overflow-hidden flex flex-col items-center text-center px-6">
      {/* Badge */}
      <span className="inline-block py-1 px-4 rounded-full bg-slate-200 text-slate-700 text-sm font-bold mb-8 uppercase tracking-wider">
        Full-Cycle Senior Engineer
      </span>

      {/* Headline */}
      <h1 className="max-w-5xl text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
        Scale Your Architecture.<br />
        Slash Cloud Costs.<br />
        <span className="text-blue-600">Ship Faster.</span>
      </h1>

      {/* Subtext */}
      <p className="max-w-2xl text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
        Senior Software Engineer & Cloud Architect specializing in Fintech,
        Microservices, and DevOps. I cut cloud costs by <strong>20%</strong>
        {" "}
        and boost performance by <strong>40%</strong>.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-20">
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg shadow-blue-600/20 transition-all"
        >
          Contact for Project <ArrowRight className="w-5 h-5" />
        </a>
        <a
          href="/resume.pdf"
          className="flex items-center justify-center gap-2 bg-transparent border-2 border-slate-300 hover:border-slate-900 text-slate-700 hover:text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition-all"
        >
          Download Resume <Download className="w-5 h-5" />
        </a>
      </div>

      {/* Trusted Tech Stack Icons (Faded Row) */}
      <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
        {/* Replace these spans with actual SVG icons */}
        <span className="text-2xl font-bold font-mono text-slate-800">
          GOLANG
        </span>
        <span className="text-2xl font-bold font-mono text-slate-800">
          NODE.JS
        </span>
        <span className="text-2xl font-bold font-mono text-slate-800">
          REACT
        </span>
        <span className="text-2xl font-bold font-mono text-slate-800">
          KUBERNETES
        </span>
        <span className="text-2xl font-bold font-mono text-slate-800">
          TERRAFORM
        </span>
        <span className="text-2xl font-bold font-mono text-slate-800">AWS</span>
      </div>
    </section>
  );
}
