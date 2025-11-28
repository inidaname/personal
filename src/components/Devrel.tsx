// components/DevRel.jsx
import { FileText, PlayCircle } from "lucide-react";

export default function DevRel() {
  return (
    <section id="speaking" className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Technical Arsenal List */}
        <div className="mb-20 pb-16 border-b border-slate-800">
          <h2 className="text-2xl font-bold mb-8 text-slate-200">
            Technical Arsenal
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-slate-400">
            <div>
              <h3 className="text-white font-bold mb-4">Backend</h3>
              <p>Golang, Node.js, Fastify, gRPC, PostgreSQL, Redis, GraphQL</p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Frontend</h3>
              <p>React, Next.js, Angular, TypeScript, TailwindCSS, RxJS</p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">DevOps</h3>
              <p>Kubernetes, Docker, Terraform, Azure, AWS, GitHub Actions</p>
            </div>
          </div>
        </div>

        {/* Authority / Speaking Section */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Authority & Speaking</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl">
            "I don't just build; I teach." As a former Developer Advocate, I
            simplify advanced concepts for the community.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Talk Card */}
            <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4 mb-4">
                <PlayCircle className="text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold text-blue-400 uppercase">
                  Conference Talk
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">
                State Management in 2024
              </h3>
              <p className="text-slate-400">
                Deep dive into Redux Toolkit vs Context API.
              </p>
            </div>

            {/* Article Card */}
            <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4 mb-4">
                <FileText className="text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold text-emerald-400 uppercase">
                  Technical Article
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Scaling Node.js Microservices
              </h3>
              <p className="text-slate-400">
                A guide to preventing bottlenecks in distributed systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
