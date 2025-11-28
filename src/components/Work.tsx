// components/Work.jsx
export default function Work() {
  return (
    <section id="work" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-16 text-center">
          Selected Projects
        </h2>

        {/* Project 1: Finecore (Metrics Left, Text Right) */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
          {/* Metric Box */}
          <div className="w-full md:w-1/2 bg-slate-900 text-white p-10 rounded-2xl shadow-xl">
            <div className="mb-8">
              <p className="text-emerald-400 text-5xl font-bold mb-2">20%</p>
              <p className="text-slate-400 font-medium">
                Reduction in Cloud Costs
              </p>
            </div>
            <div>
              <p className="text-blue-400 text-5xl font-bold mb-2">40%</p>
              <p className="text-slate-400 font-medium">Performance Boost</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <p className="text-blue-600 font-bold uppercase tracking-wide text-sm mb-2">
              Fintech Platform
            </p>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Finecore Lead Cloud Architect
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Architected backend microservices in Golang and implemented
              Kubernetes auto-scaling strategies. This modernization project
              solved high latency issues and drastically reduced Azure overhead.
            </p>
            <a
              href="#"
              className="font-bold text-slate-900 border-b-2 border-slate-900 hover:text-blue-600 hover:border-blue-600 transition-colors"
            >
              Read Case Study
            </a>
          </div>
        </div>

        {/* Project 2: Convexity (Text Left, Metrics Right) */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <p className="text-blue-600 font-bold uppercase tracking-wide text-sm mb-2">
              Blockchain Identity
            </p>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Convexity Trustless System
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Built integrated blockchain-based APIs enabling secure identity
              and card management systems. Developed reliable, event-driven
              services handling real-time blockchain verification using Web3.js.
            </p>
            <a
              href="#"
              className="font-bold text-slate-900 border-b-2 border-slate-900 hover:text-blue-600 hover:border-blue-600 transition-colors"
            >
              View Project
            </a>
          </div>

          {/* Metric/Visual Box */}
          <div className="w-full md:w-1/2 bg-slate-100 p-10 rounded-2xl border border-slate-200 flex flex-col justify-center items-center text-center h-64">
            <div className="bg-white p-4 rounded-full shadow-md mb-4">
              {/* Lock Icon Placehoder */}
              <span className="text-3xl">🔒</span>
            </div>
            <h4 className="text-2xl font-bold text-slate-900">
              100% Trustless
            </h4>
            <p className="text-slate-600">Decentralized Architecture</p>
          </div>
        </div>
      </div>
    </section>
  );
}
