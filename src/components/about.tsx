export default function AboutSection() {
  
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 scroll-mt-24">
      <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">About the Institute</h2>
        <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
          <p>
            Founded in 1919, the institute has been a beacon of technical education, 
            driving innovation and research. It offers a comprehensive range of undergraduate, 
            postgraduate, and doctoral programs across various engineering and science disciplines.
          </p>
          <p>
            With world-class faculty, state-of-the-art laboratories, and a vibrant campus life, 
            we focus on holistic development. Our alumni network spans the globe, holding leadership 
            positions in top tech companies, research institutions, and entrepreneurial ventures.
          </p>
        </div>
      </div>
    </section>
  );
}