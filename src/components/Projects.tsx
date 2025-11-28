// components/Projects.tsx
export default function Projects() {
  return (
    <section id="work" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16">
          Selected Works
        </h2>

        {/* Project 1: Finecore */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
          {/* Visual Side (The Metric Card) */}
          <div className="w-full lg:w-1/2">
            <div className="bg-slate-900 text-white p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden group">
              {/* Abstract decorative circle */}
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-600 rounded-full opacity-20 blur-3xl group-hover:opacity-40 transition-opacity">
              </div>

              <div className="grid grid-cols-2 gap-8 relative z-10">
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wider">
                    Cloud Costs
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-emerald-400 mt-2">
                    ↓ 20%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wider">
                    Performance
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-blue-400 mt-2">
                    ↑ 40%
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-700">
                <p className="font-mono text-sm text-slate-400">
                  Stack: Golang, K8s, Azure
                </p>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Finecore Fintech Platform
            </h3>
            <p className="text-blue-600 font-medium mb-4">
              Lead Cloud Architect & Engineer
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              A legacy system struggling with high overhead and latency. I
              architected backend microservices in Golang and implemented
              auto-scaling via Kubernetes. The result was a drastic reduction in
              Azure spend and improved transaction reliability.
            </p>
            <ul className="space-y-2 mb-8 text-slate-700">
              <li className="flex items-center gap-2">
                ✓ Migrated monolithic Node app to Go microservices
              </li>
              <li className="flex items-center gap-2">
                ✓ Implemented Terraform for consistent environments
              </li>
            </ul>
            <button className="text-slate-900 font-bold hover:text-blue-600 border-b-2 border-slate-900 hover:border-blue-600 transition-colors pb-1">
              Read Case Study
            </button>
          </div>
        </div>

        {/* Repeat similar structure for Convexity (Blockchain), flipping the flex-direction */}
      </div>
    </section>
  );
}
