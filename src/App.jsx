import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaLaptopCode, FaGraduationCap, FaEnvelope } from "react-icons/fa";

const sampleCourses = [
  { id: 1, title: "Intro to JavaScript", level: "Beginner", lessons: 12, description: "Learn JS fundamentals and DOM manipulation." },
  { id: 2, title: "React for Beginners", level: "Intermediate", lessons: 18, description: "Build interactive UIs using React and hooks." },
  { id: 3, title: "Node.js & Express APIs", level: "Intermediate", lessons: 16, description: "Create RESTful APIs, auth and databases." },
  { id: 4, title: "Blockchain Basics", level: "Advanced", lessons: 10, description: "Understand blockchain concepts and smart contracts." },
  { id: 5, title: "Python for Data Science", level: "Intermediate", lessons: 20, description: "Data analysis, visualization, and basic machine learning." },
  { id: 6, title: "Advanced CSS & Tailwind", level: "Advanced", lessons: 14, description: "Master modern styling techniques and responsive design." },
];

function Navbar({ onOpenSignup }) {
  return (
    <header className="bg-white/60 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 text-white rounded-md">
            <FaCode />
          </div>
          <div>
            <h1 className="text-xl font-bold">Iraguha Codes Academy</h1>
            <p className="text-xs text-gray-500">Learn. Build. Impact.</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:text-indigo-600" href="#courses">Courses</a>
          <a className="hover:text-indigo-600" href="#about">About</a>
          <a className="hover:text-indigo-600" href="#contact">Contact</a>
          <button onClick={onOpenSignup} className="ml-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Get Started</button>
        </nav>
        <div className="md:hidden">
          <button onClick={onOpenSignup} className="bg-indigo-600 text-white px-3 py-2 rounded-md">Start</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onOpenSignup }) {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Become a developer with practical skills — <span className="text-indigo-600">build real projects</span>.</h2>
          <p className="mt-4 text-gray-600">At Iraguha Codes Academy we teach web development, APIs, blockchain fundamentals and data skills with a hands-on approach focused on employability.</p>
          <div className="mt-6 flex gap-3">
            <button onClick={onOpenSignup} className="bg-indigo-600 text-white px-5 py-3 rounded-lg shadow hover:scale-105 transform transition">Join cohort</button>
            <a href="#courses" className="px-5 py-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition">Explore courses</a>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <Stat icon={<FaGraduationCap />} title="Certs" value="Project-based" />
            <Stat icon={<FaLaptopCode />} title="Mentorship" value="Live sessions" />
            <Stat icon={<FaEnvelope />} title="Support" value="Community" />
          </div>
        </motion.div>
        <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="font-semibold text-lg">Start a free mini-course</h3>
            <p className="text-sm text-gray-500 mt-2">Enter your email and we’ll send a short lesson to help you start learning today.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="your email" className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 transition" />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">Get lesson</button>
            </form>
            <p className="text-xs text-gray-400 mt-3">No spam — unsubscribe anytime.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, title, value }) {
  return (
    <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
      <div className="text-indigo-600">{icon}</div>
      <div>
        <div className="text-xs text-gray-500">{title}</div>
        <div className="font-medium text-sm">{value}</div>
      </div>
    </div>
  );
}

function Courses({ onOpenCourse }) {
  return (
    <section id="courses" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold">Popular Courses</h3>
        <p className="text-gray-500 mt-2">Project-based pathways for beginners to advanced builders.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleCourses.map(c => (
            <CourseCard key={c.id} course={c} onOpen={() => onOpenCourse(c)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course, onOpen }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="bg-white rounded-xl p-5 shadow hover:shadow-lg cursor-pointer transition" onClick={onOpen}>
      <div className="flex items-center justify-between">
        <div className="font-semibold">{course.title}</div>
        <div className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded">{course.level}</div>
      </div>
      <p className="text-sm text-gray-500 mt-3">{course.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <div>{course.lessons} lessons</div>
        <div className="text-indigo-600 font-medium">View</div>
      </div>
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold">About Iraguha Codes Academy</h3>
          <p className="text-gray-600 mt-4">We are a community-focused tech academy teaching practical software skills to help learners launch careers and build impact projects in their communities.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc list-inside">
            <li>Project-based learning and mentorship</li>
            <li>Affordable, scholarship options available</li>
            <li>Community labs and peer-review sessions</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <h4 className="font-semibold">Our approach</h4>
          <p className="text-sm text-gray-500 mt-2">Small cohorts, hands-on projects, and real-world assessments. We emphasize ethics, accessibility, and collaboration.</p>
          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition transform hover:scale-105">Apply now</button>
            <a href="#contact" className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition">Contact us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      alert("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h4 className="text-lg font-bold">Get in touch</h4>
          <p className="text-sm text-gray-600 mt-2">Questions about courses, partnerships, or scholarships? Drop us a message.</p>
          <p className="mt-4 text-sm text-gray-500">Email: jeanaimeiraguha@gmail.com</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow flex flex-col gap-4">
          <label className="text-sm font-medium" htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
            placeholder="Enter your name"
            disabled={loading}
            required
          />
          <label className="text-sm font-medium" htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded h-28 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
            placeholder="Write your message"
            disabled={loading}
            required
          />
          <div className="flex justify-end">
            <motion.button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 bg-indigo-600 text-white rounded font-semibold shadow transition flex items-center gap-2 ${
                loading ? "cursor-not-allowed bg-indigo-400" : "hover:bg-indigo-700"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    ></path>
                  </svg>
                  Sending...
                </>
              ) : (
                "Send"
              )}
            </motion.button>
          </div>
          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-600 font-semibold text-center"
            >
              Message sent! We'll get back to you soon.
            </motion.p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12 select-none">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm">&copy; {new Date().getFullYear()} Iraguha Codes Academy</div>
        <div className="text-sm">Built with ❤️ by Iraguha</div>
      </div>
    </footer>
  );
}

function CourseModal({ course, onClose }) {
  if (!course) return null;

  // For demo, simulate enroll button loading state
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    setEnrolling(true);
    setTimeout(() => {
      setEnrolling(false);
      setEnrolled(true);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      ></div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative bg-white rounded-xl p-8 shadow-lg max-w-xl w-full z-10"
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 id="modal-title" className="text-2xl font-bold">
              {course.title}
            </h3>
            <p className="text-sm text-gray-600">
              {course.level} • {course.lessons} lessons
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-gray-500 hover:text-gray-900 text-2xl font-bold"
          >
            &times;
          </button>
        </div>
        <p className="mt-6 text-gray-700">{course.description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <motion.button
            onClick={handleEnroll}
            disabled={enrolling || enrolled}
            className={`px-6 py-3 rounded bg-indigo-600 text-white font-semibold shadow ${
              enrolling || enrolled ? "cursor-not-allowed bg-indigo-400" : "hover:bg-indigo-700"
            } transition flex items-center gap-2`}
            whileTap={{ scale: 0.95 }}
          >
            {enrolling ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
                Enrolling...
              </>
            ) : enrolled ? (
              "Enrolled ✓"
            ) : (
              "Enroll"
            )}
          </motion.button>
          <a
            href="#"
            className="px-6 py-3 rounded border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition"
          >
            Preview syllabus
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function SignUpForm({ onClose }) {
  const [formData, setFormData] = useState({ fullName: "", email: "", agree: false });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((d) => ({
      ...d,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("Please agree to be contacted about courses.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ fullName: "", email: "", agree: false });
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2500);
    }, 2000);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <motion.input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Full name"
          required
          className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
          disabled={loading}
          whileFocus={{ scale: 1.02 }}
        />
        <motion.input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email address"
          required
          className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
          disabled={loading}
          whileFocus={{ scale: 1.02 }}
        />
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="agree"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            disabled={loading}
            className="cursor-pointer"
            required
          />
          <label htmlFor="agree" className="text-sm select-none cursor-pointer">
            I agree to be contacted about courses
          </label>
        </div>
        <div className="flex justify-end">
          <motion.button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition flex items-center justify-center gap-2 ${
              loading ? "cursor-not-allowed bg-indigo-400" : ""
            }`}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                ></path>
              </svg>
            ) : (
              "Join"
            )}
          </motion.button>
        </div>
      </form>
      {success && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-green-600 font-semibold mt-4 text-center"
        >
          Successfully signed up! We’ll be in touch.
        </motion.p>
      )}
    </>
  );
}

export default function App() {
  const [openSignup, setOpenSignup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (openSignup || selectedCourse) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [openSignup, selectedCourse]);

  return (
    <div className="min-h-screen font-sans text-gray-800 antialiased">
      <Navbar onOpenSignup={() => setOpenSignup(true)} />
      <main>
        <Hero onOpenSignup={() => setOpenSignup(true)} />
        <Courses onOpenCourse={(c) => setSelectedCourse(c)} />
        <About />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {openSignup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            aria-modal="true"
            role="dialog"
            aria-labelledby="signup-title"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setOpenSignup(false)}
              aria-hidden="true"
            ></div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="relative bg-white rounded-xl p-6 z-10 max-w-md w-full shadow-lg"
            >
              <h3 id="signup-title" className="text-lg font-bold">
                Join Iraguha Codes Academy
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Sign up to join the next cohort — scholarships available.
              </p>
              <SignUpForm onClose={() => setOpenSignup(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCourse && (
          <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
