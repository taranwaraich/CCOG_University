import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { FaSearch, FaClock, FaUsers, FaDesktop, FaMapMarkerAlt, FaArrowRight, FaMoneyBillWave } from "react-icons/fa";
import api from "@/lib/api";

const filters = ["All", "Online", "Offline", "Engineering", "Business", "Computer Science", "Arts"];

const gradientColors = [
  "from-primary to-accent",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-rose-500 to-pink-500",
  "from-violet-500 to-purple-500",
  "from-cyan-500 to-blue-500",
  "from-indigo-500 to-blue-600",
  "from-teal-500 to-green-500",
];

interface Course {
  _id: string;
  title: string;
  shortDescription?: string;
  description: string;
  category: string;
  duration: string;
  mode: string;
  seats: number;
  fee: number;
  isFree: boolean;
  status: string;
  thumbnail?: string;
}

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

   const getCourses = async () => {
    try {
      const { data } = await api.get(
        "/courses"
      );
      
      
      setCourses(data.courses || []);
    } catch (error) {
      console.error("Error fetching  courses:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(()=>{
    getCourses
  },[])

  const filtered = courses.filter((c) => {
    const matchFilter =
      activeFilter === "All" ||
      c.category === activeFilter ||
      c.mode === activeFilter;
    const matchSearch = c?.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });
console.log("courses",courses);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Explore Our Courses</h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">200+ programs across multiple disciplines</p>
          <div className="relative mt-4 sm:mt-6 max-w-2xl">
            <FaSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course name..."
              className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-border rounded-card text-sm bg-background focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
  <div className="flex gap-2 mb-5 sm:mb-6 overflow-x-auto pb-2 scrollbar-hide">
    {filters.map((f) => (
      <button
        key={f}
        onClick={() => setActiveFilter(f)}
        className={`px-3 sm:px-4 py-1.5 rounded-input text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
          activeFilter === f
            ? "bg-primary text-primary-foreground"
            : "border border-border text-muted-foreground hover:bg-surface"
        }`}
      >
        {f}
      </button>
    ))}
  </div>

  {loading ? (
    <div className="text-center py-16 text-muted-foreground text-sm">
      Loading courses...
    </div>
  ) : (
    <>
      <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
        Showing {filtered.length} of {courses.length} courses
      </p>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.slice(0, 6).map((course) => (
          <div
            key={course._id}
            className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="h-52 w-full overflow-hidden bg-muted">
              <img
                src={
                  course.thumbnail ||
                  "https://via.placeholder.com/600x400?text=Course+Image"
                }
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary capitalize">
                  {course.category}
                </span>

                <span className="text-xs font-medium text-muted-foreground uppercase">
                  {course.status}
                </span>
              </div>

              <h2 className="text-xl font-bold text-foreground mb-2 line-clamp-1">
                {course.title}
              </h2>

              <p className="text-sm text-muted-foreground leading-6 mb-4 line-clamp-3">
                {course.shortDescription || course.description}
              </p>

              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <FaClock className="text-primary" />
                  <span>
                    <strong>Duration:</strong> {course.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-foreground">
                  <FaDesktop className="text-primary" />
                  <span>
                    <strong>Mode:</strong> {course.mode}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-foreground">
                  <FaUsers className="text-primary" />
                  <span>
                    <strong>Seats:</strong> {course.seats}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-foreground">
                  <FaMoneyBillWave className="text-primary" />
                  <span>
                    <strong>Fee:</strong>{" "}
                    {course.isFree ? "Free" : `PKR ${course.fee?.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  to={`/courses/details/${course._id}`}
                  className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-3 rounded-xl border border-border text-foreground font-semibold hover:bg-surface transition-all"
                >
                  Details
                </Link>

                <Link
                  to={`/courses/details/${course._id}`}
                  className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all"
                >
                  Apply Now
                  <FaArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground text-sm">
          No courses found
        </div>
      )}
    </>
  )}
</div>

      <Footer />
    </div>
  );
}
