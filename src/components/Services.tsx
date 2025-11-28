// components/Services.jsx
import { Cloud, Monitor, Server } from "lucide-react";

export default function Services() {
  return (
    <section id="expertise" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">
            How I Can Help You
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-white mb-6">
              <Server size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Architecture & Microservices
            </h3>
            <p className="text-slate-600">
              Decoupling legacy monoliths into scalable, event-driven
              microservices using Golang and Node.js.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-6">
              <Cloud size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              DevOps & Cost Optimization
            </h3>
            <p className="text-slate-600">
              Saving 20-30% on AWS/Azure infrastructure by implementing
              Terraform, Kubernetes autoscaling, and Spot instances.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-white mb-6">
              <Monitor size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Product Delivery
            </h3>
            <p className="text-slate-600">
              Building pixel-perfect Dashboards & MVPs in React/Next.js with a
              focus on accessibility and performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
