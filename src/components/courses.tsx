import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CoursesSection() {
  const courses = [
    { title: "B.Tech", duration: "4 Years", streams: "14 Specializations", fee: "₹8.5 Lakhs" },
    { title: "M.Tech", duration: "2 Years", streams: "22 Specializations", fee: "₹1.2 Lakhs" },
    { title: "MBA", duration: "2 Years", streams: "General Management", fee: "₹4.5 Lakhs" },
    { title: "Ph.D.", duration: "3-5 Years", streams: "All Departments", fee: "₹1.5 Lakhs" },
  ];

  return (
    <section id="courses" className="mx-auto w-full max-w-6xl px-6 scroll-mt-24">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">Courses Offered</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course, index) => (
          <Card key={index} className="border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <Badge variant="outline" className="bg-slate-50 text-slate-600">{course.duration}</Badge>
              </div>
              <CardDescription>{course.streams}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium text-slate-500">Total Fees (Approx)</p>
              <p className="text-lg font-semibold text-slate-900">{course.fee}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}