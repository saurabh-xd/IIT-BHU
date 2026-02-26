export default function FeesSection() {
  const fees = [
    { course: "B.Tech (Computer Science)", tuition: "₹1,00,000", hostel: "₹30,000", total: "₹1,30,000 / sem" },
    { course: "B.Tech (Other Branches)", tuition: "₹1,00,000", hostel: "₹30,000", total: "₹1,30,000 / sem" },
    { course: "M.Tech (All Branches)", tuition: "₹15,000", hostel: "₹30,000", total: "₹45,000 / sem" },
    { course: "MBA", tuition: "₹2,00,000", hostel: "₹30,000", total: "₹2,30,000 / sem" },
  ];

  return (
    <section id="fees" className="mx-auto w-full max-w-6xl px-6 scroll-mt-24">
      <div className="rounded-3xl bg-white p-8 border border-slate-100 shadow-sm">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">Fee Structure</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="border-b bg-slate-50 text-slate-900 uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold rounded-tl-xl">Program</th>
                <th className="px-6 py-4 font-semibold">Tuition Fee</th>
                <th className="px-6 py-4 font-semibold">Hostel & Mess</th>
                <th className="px-6 py-4 font-semibold rounded-tr-xl">Total (Per Sem)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fees.map((fee, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{fee.course}</td>
                  <td className="px-6 py-4">{fee.tuition}</td>
                  <td className="px-6 py-4">{fee.hostel}</td>
                  <td className="px-6 py-4 font-semibold text-blue-700">{fee.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}