import React, { useState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, Star, CheckCircle, ShoppingCart, LayoutGrid, Globe, Building2, Layers, ChevronDown, Check, Filter, X, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import trainingBg from "../assets/training.png";
import awsImg from "../assets/aws.jpg";
import javaImg from "../assets/java_full.jpg";
import reactImg from "../assets/react_full.jpg";
import mlImg from "../assets/ml.jpg";
import uiImg from "../assets/ui_ux.jpg";
import dataAnalyticsImg from "../assets/Data Analytics.jpg";
import backendImg from "../assets/backend development.jpg";
import dataScienceImg from "../assets/dataScience.jpg";
import frontendImg from "../assets/fronteend development.jpg";
import mernImg from "../assets/mern stack development.jpg";
import pythonImg from "../assets/python full stack.jpg";
import { SlidersHorizontal } from "lucide-react";

const allCourses = [
  {
    id: 99,
    title: "Manual Testing Complete Course",
    category: "Testing",
    level: "Online",
    rating: "4.8",
    students: "1,520 students",
    price: "2,999",
    img: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=800&q=80",
  },
  {
    id: 0,
    title: "React Full Stack Development",
    category: "Software Development",
    level: "Online",
    rating: "4.9",
    students: "1,240 students",
    price: "3,999",
    img: reactImg,
  },
  {
    id: 1,
    title: "Selenium Automation Testing",
    category: "Testing",
    level: "Internship",
    rating: "4.7",
    students: "890 students",
    price: "3,999",
    img: "https://tse2.mm.bing.net/th/id/OIP.g_b84bPN6qKvVjeNS3cmeQHaEH",
  },
  {
    id: 2,
    title: "Figma UI/UX Complete Guide",
    category: "UI/UX Design",
    level: "Offline",
    rating: "4.8",
    students: "1,050 students",
    price: "3,999",
    img: uiImg,
  },
  {
    id: 3,
    title: "Java Full Stack Development",
    category: "Software Development",
    level: "Online",
    rating: "4.6",
    students: "980 students",
    price: "3,999",
    img: javaImg,
  },
  {
    id: 4,
    title: "AWS & DevOps",
    category: "DevOps",
    level: "Training & Internship",
    rating: "4.9",
    students: "1,400 students",
    price: "3,999",
    img: awsImg,
  },
  {
    id: 5,
    title: "Machine Learning",
    category: "AI/ML",
    level: "Offline",
    rating: "4.8",
    students: "1,200 students",
    price: "3,999",
    img: mlImg,
  },
  {
    id: 6,
    title: "Data Science Fundamentals",
    category: "Data Science",
    level: "Online",
    rating: "4.8",
    students: "2,100 students",
    price: "3,999",
    img: dataScienceImg,
  },
  {
    id: 7,
    title: "MERN Stack Crash Course",
    category: "Software Development",
    level: "Online",
    rating: "4.7",
    students: "1,850 students",
    price: "3,999",
    img: mernImg,
  },
  {
    id: 8,
    title: "Front End Web Development",
    category: "Software Development",
    level: "Offline",
    rating: "4.9",
    students: "3,200 students",
    price: "3,999",
    img: frontendImg,
  },
  {
    id: 9,
    title: "Python Full Stack",
    category: "Software Development",
    level: "Training",
    rating: "4.8",
    students: "900 students",
    price: "3,999",
    img: pythonImg,
  },
  {
    id: 10,
    title: "Data Analytics Masterclass",
    category: "Data Science",
    level: "Online",
    rating: "4.6",
    students: "1,150 students",
    price: "2,999",
    img: dataAnalyticsImg,
  },
  {
    id: 11,
    title: "Advanced Software Testing",
    category: "Testing",
    level: "Offline",
    rating: "4.8",
    students: "1,450 students",
    price: "3,499",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  },
  {
    id: 12,
    title: "API Testing with Postman",
    category: "Testing",
    level: "Online",
    rating: "4.9",
    students: "980 students",
    price: "1,999",
    img: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&q=80",
  },
  {
    id: 13,
    title: "Mobile App Automation (Appium)",
    category: "Testing",
    level: "Training",
    rating: "4.7",
    students: "600 students",
    price: "2,499",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  },
  {
    id: 14,
    title: "Leadership & Team Management",
    category: "Soft Skills",
    level: "Online",
    rating: "4.9",
    students: "1,120 students",
    price: "1,499",
    img: "https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80",
  },
  {
    id: 15,
    title: "Public Speaking Mastery",
    category: "Soft Skills",
    level: "Offline",
    rating: "4.8",
    students: "850 students",
    price: "1,999",
    img: "https://images.unsplash.com/photo-1475721025505-23fa6808c716?w=800&q=80",
  },
  {
    id: 16,
    title: "Critical Thinking & Problem Solving",
    category: "Soft Skills",
    level: "Online",
    rating: "4.7",
    students: "950 students",
    price: "1,299",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
  },
];

const Explore = () => {
  const location = useLocation();
  const navigate = useNavigate();


  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [notification, setNotification] = useState(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const { addToCart, isInCart } = useContext(CartContext);
  const { user } = useContext(AuthContext); // Get user for enrollment check
  const [userEnrollments, setUserEnrollments] = useState([]);

  useEffect(() => {
    const fetchEnrollments = async () => {
      if (user?.email) {
        try {
          const res = await fetch(`http://192.168.1.37:8000/api/enrollments/?email=${user.email}`);
          const data = await res.json();
          if (res.ok) setUserEnrollments(data.data || []);
        } catch (err) {
          console.error("Failed to fetch enrollments:", err);
        }
      }
    };
    fetchEnrollments();
  }, [user]);

  const isEnrolled = (courseTitle) => {
    return userEnrollments.some(e => e.title.includes(courseTitle));
  };

  const filteredCourses = allCourses.filter((course) => {
    const cleanSearch = search.toLowerCase().trim();

    const matchesCategory =
      category === "All" ||
      course.category.toLowerCase().replace(/\s/g, "") ===
      category.toLowerCase().replace(/\s/g, "");

    const matchesSearch =
      cleanSearch === ""
        ? true
        : course.title.toLowerCase().includes(cleanSearch) ||
        course.category.toLowerCase().includes(cleanSearch);

    return matchesCategory && matchesSearch;
  });

  // const handleAddToCart = (e, course) => {
  //   e.preventDefault();
  //   e.stopPropagation();
  //   const added = addToCart(course);
  //   if (added) {
  //     setNotification(course.title);
  //     setTimeout(() => setNotification(null), 2000);
  //   }
  // };

  const handleAddToCart = async (e, course) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (!user?.email) {
        alert("Please login first ❌");
        return;
      }

      // ✅ prevent duplicate
      if (isInCart(course.title)) {
        alert("Already in cart ⚠️");
        return;
      }

      const res = await fetch("http://192.168.1.37:8000/api/addcart/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          course_id: course.id,
          title: course.title,
          price: course.price,
          img: course.img.startsWith("http")
            ? course.img
            : window.location.origin + course.img
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data);
        alert(JSON.stringify(data));
        return;
      }

      const added = addToCart(course);

      if (added) {
        setNotification(course.title);
        setTimeout(() => setNotification(null), 2000);
      }

    } catch (err) {
      console.error(err);
      alert("Server error ⚠️");
    }
  };


  useEffect(() => {
    if (location.state?.category) {
      setCategory(location.state.category);
    } else {
      setCategory("All");
    }
  }, [location.state]);





  return (
    <>
      {/* Navbar is now handled globally */}

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] animate-bounce">
          <div className="bg-white/80 backdrop-blur-md border border-blue-200 px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3">
            <CheckCircle className="text-green-500" size={20} />
            <span className="text-slate-800 font-semibold">{notification} added to cart</span>
          </div>
        </div>
      )}

      {/* Header */}
      <section className="relative pt-28 sm:pt-36 pb-8 sm:pb-12 overflow-hidden bg-[#f0f7ff]">

        {/* Background */}
        <div
          className="absolute inset-y-0 right-0 w-2/3 z-0 bg-cover bg-right-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${trainingBg})` }}
        ></div>

        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#f0f7ff] via-[#f0f7ff]/90 to-transparent"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-10 lg:px-16">

          {/* Heading */}
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3">
              Advance with <span className="text-blue-600">Premium Courses</span>
            </h1>

            <p className="text-slate-500 text-sm sm:text-base mb-6">
              Master new skills with our training and placement support.
            </p>

            {/* 🔍 SEARCH BAR */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("courses-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center bg-white rounded-full shadow-md border px-4 py-2"
            >
              <Search className="text-blue-500 mr-2" size={20} />

              <input
                type="text"
                placeholder="What would you like to learn today?"
                className="flex-1 outline-none text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>

            {/* ✅ FILTER BUTTON (LIKE IMAGE 2) */}
            <div className="mt-4">
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg shadow-sm text-slate-700 font-medium hover:bg-slate-50 active:scale-95 transition lg:hidden"
              >
                <SlidersHorizontal size={18} className="text-slate-600" />
                Filter & Sort
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section id="courses-grid" className="bg-white py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-32 z-10 self-start bg-white p-6 rounded-3xl border border-slate-100 shadow-sm shadow-blue-500/5">
              <h2 className="font-black text-xs uppercase tracking-widest mb-4 text-slate-400 font-sans">Filter Categories</h2>

              <div className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide no-scrollbar px-1">
                {["All", "Software Development", "Testing", "UI/UX Design", "DevOps", "AI/ML", "Data Science", "Soft Skills"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                    }}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-xl transition-all duration-300 font-bold text-sm ${category === cat
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-[1.02]"
                      : "text-slate-500 bg-slate-50 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="lg:col-span-3">

            <style>
              {`
                @keyframes slideUpFade {
                  0% { opacity: 0; transform: translateY(40px); }
                  100% { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                  animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
              `}
            </style>


            {/* Courses Grid */}
            <div className="lg:col-span-3">

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredCourses.map((course, index) => {
                  const added = isInCart(course.title);

                  return (
                    <div
                      key={course.id}
                      className="group bg-white rounded-xl sm:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full active:scale-95"
                    >

                      {/* Image */}
                      <Link
                        to={`/course/${course.id}`}
                        className="block overflow-hidden relative h-40 sm:h-44"
                      >
                        <img
                          src={course.img}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {added && (
                          <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                            <CheckCircle size={14} />
                          </div>
                        )}
                      </Link>

                      {/* Content */}
                      <div className="p-4 sm:p-5 flex flex-col flex-1">

                        <p className="text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-1">
                          {course.category}
                        </p>

                        <Link to={`/course/${course.id}`}>
                          <h3 className="text-sm sm:text-base font-bold text-slate-800 leading-tight mb-2 line-clamp-2">
                            {course.title}
                          </h3>
                        </Link>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-1">
                          <Star size={14} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-slate-500 text-xs font-semibold">
                            {course.rating}
                          </span>
                          <span className="text-slate-300 mx-1">•</span>
                          <span className="text-slate-500 text-xs">
                            {course.students}
                          </span>
                        </div>

                        {/* Price */}
                        <p className="text-slate-900 font-black text-base sm:text-lg mb-3">
                          ₹{course.price}
                        </p>

                        {/* Buttons */}
                        <div className="mt-auto pt-3 border-t border-slate-100 flex gap-2 flex-wrap">

                          {/* Enroll */}
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              if (!added) addToCart(course);
                              navigate("/checkout", { state: { items: [course] } });
                            }}
                            className="flex-1 py-2.5 sm:py-3 bg-blue-500 text-white rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm active:scale-95"
                          >
                            Enroll
                          </button>

                          {/* Cart */}
                          <button
                            onClick={(e) => handleAddToCart(e, course)}
                            disabled={added}
                            className={`flex-1 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center ${added
                              ? "bg-green-100 text-green-600"
                              : "bg-slate-100 text-slate-600"
                              }`}
                          >
                            {added ? <CheckCircle size={18} /> : <ShoppingCart size={18} />}
                          </button>

                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* No Results */}
              {filteredCourses.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-slate-400">No courses found</p>
                </div>
              )}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400 text-lg">No courses found matching your search.</p>
                <button
                  onClick={() => { setSearch(""); setCategory("All"); }}
                  className="mt-4 text-blue-500 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-[300] lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsFilterDrawerOpen(false)}
          ></div>

          {/* Drawer */}
          <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-[3rem] shadow-2xl animate-in slide-in-from-bottom duration-500 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-800">Filters</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Refine your search</p>
              </div>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-3 bg-slate-50 rounded-2xl text-slate-400 active:scale-90 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-10 pb-24">
              {/* Category Selection */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Select Category</p>
                <div className="grid grid-cols-2 gap-2">
                  {["All", "Software Development", "Testing", "UI/UX Design", "DevOps", "AI/ML"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-3 rounded-2xl font-bold text-sm transition-all ${category === cat
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                        : "bg-slate-50 text-slate-600 border border-transparent hover:border-slate-200"
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-md border-t border-slate-50">
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer is now handled globally */}
    </>
  );
};

export default Explore;





// 1