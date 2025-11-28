// components/About.jsx
export default function About() {
  return (
    <section id="about" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Left Column: Photo */}
        <div className="w-full md:w-5/12">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-200 shadow-xl">
            {/* Replace src with your headshot */}
            <img
              src="/hassan-headshot.jpg"
              alt="Hassan Sani"
              className="object-cover w-full h-full"
            />
            <div className="absolute bottom-0 left-0 w-full bg-slate-900/80 backdrop-blur text-white p-4">
              <p className="font-bold">Based in: Abuja, Nigeria</p>
            </div>
          </div>
        </div>

        {/* Right Column: Copy */}
        <div className="w-full md:w-7/12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Technical Depth Meets <br /> Business Efficiency.
          </h2>
          <h3 className="text-xl text-blue-600 font-semibold mb-6">
            "I don't just write code; I engineer outcomes."
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6 text-lg">
            Most engineers write code; I focus on the business value it drives.
            With over 6 years of experience in high-stakes industries like
            <strong>Fintech</strong> and{" "}
            <strong>Blockchain</strong>, I bridge the gap between complex
            backend logic, seamless user interfaces, and cost-effective cloud
            operations.
          </p>
          <div className="flex gap-4">
            <div className="pl-4 border-l-4 border-blue-600">
              <p className="text-sm text-slate-500 uppercase font-bold">
                Current Role
              </p>
              <p className="font-bold text-slate-900">
                Lead Engineer @ Finecore
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
