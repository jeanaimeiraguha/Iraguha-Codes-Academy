/*
Iraguha Codes Academy
Single-file React app (App.jsx) ready to paste into a React project.

Setup (if you need):
1. Create project: npx create-react-app iraguha-codes
2. Install Tailwind (follow tailwindcss docs) or use CRA + Tailwind template.
3. Install framer-motion and react-icons: npm install framer-motion react-icons
4. Replace src/App.jsx with the content below and ensure Tailwind is configured.

This file exports default App component and contains small internal components:
- Navbar, Hero, Courses, CourseCard, About, Contact, Footer, CourseModal, CTA
- Uses Tailwind classes and framer-motion for subtle animations.

Feel free to ask for: multiple pages (React Router), API integration, CMS, authentication, or a PDF/zip export.
*/

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaLaptopCode, FaGraduationCap, FaEnvelope } from "react-icons/fa";

const sampleCourses = [
  { id: 1, title: "Intro to JavaScript", level: "Beginner", lessons: 12, description: "Learn JS fundamentals and DOM manipulation." },
  { id: 2, title: "React for Beginners", level: "Intermediate", lessons: 18, description: "Build interactive UIs using React and hooks." },
  { id: 3, title: "Node.js & Express APIs", level: "Intermediate", lessons: 16, description: "Create RESTful APIs, auth and databases." },
  { id: 4, title: "Blockchain Basics", level: "Advanced", lessons: 10, description: "Understand blockchain concepts and smart contracts." },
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
        <div className="md:hidden">{/* mobile menu placeholder */}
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
            <button onClick={onOpenSignup} className="bg-indigo-600 text-white px-5 py-3 rounded-lg shadow">Join cohort</button>
            <a href="#courses" className="px-5 py-3 rounded-lg border border-gray-200">Explore courses</a>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <Stat icon={<FaGraduationCap />} title="Certs" value="Project-based" />
            <Stat icon={<FaLaptopCode />} title="Mentorship" value="Live sessions" />
            <Stat icon={<FaEnvelope />} title="Support" value="Community" />
          </div>
        </motion.div>
        <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="font-semibold text-lg">Start a free mini-course</h3>
            <p className="text-sm text-gray-500 mt-2">Enter your email and we’ll send a short lesson to help you start learning today.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="your email" className="flex-1 px-4 py-2 border rounded-lg focus:outline-none" />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Get lesson</button>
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
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
    <motion.div whileHover={{ y: -6 }} className="bg-white rounded-xl p-5 shadow hover:shadow-lg cursor-pointer" onClick={onOpen}>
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
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>• Project-based learning and mentorship</li>
            <li>• Affordable, scholarship options available</li>
            <li>• Community labs and peer-review sessions</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <h4 className="font-semibold">Our approach</h4>
          <p className="text-sm text-gray-500 mt-2">Small cohorts, hands-on projects, and real-world assessments. We emphasize ethics, accessibility, and collaboration.</p>
          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 rounded bg-indigo-600 text-white">Apply now</button>
            <a href="#contact" className="px-4 py-2 rounded border">Contact us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h4 className="text-lg font-bold">Get in touch</h4>
          <p className="text-sm text-gray-600 mt-2">Questions about courses, partnerships, or scholarships? Drop us a message.</p>
          <p className="mt-4 text-sm text-gray-500">Email: jeanaimeiraguha@gmail.com</p>
        </div>
        <form className="bg-white p-6 rounded-lg shadow" onSubmit={(e) => e.preventDefault()}>
          <label className="text-sm">Your name</label>
          <input className="w-full mt-2 px-3 py-2 border rounded" />
          <label className="text-sm mt-3">Message</label>
          <textarea className="w-full mt-2 px-3 py-2 border rounded h-28" />
          <div className="mt-4 flex justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
          </div>
        </form>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-8 text-center text-xs text-gray-400">© {new Date().getFullYear()} Iraguha Codes Academy • Built with ❤️</div>
    </footer>
  );
}

function Footer() {
  return (
    <div className="bg-gray-900 text-white py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm">Iraguha Codes Academy</div>
        <div className="text-sm">Follow us on social — coming soon</div>
      </div>
    </div>
  );
}

function CourseModal({ course, onClose }) {
  if (!course) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white rounded-xl p-6 z-10 max-w-xl w-full shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-xl font-bold">{course.title}</h4>
            <p className="text-sm text-gray-500">{course.level} • {course.lessons} lessons</p>
          </div>
          <button onClick={onClose} className="text-gray-400">✕</button>
        </div>
        <p className="mt-4 text-gray-600">{course.description}</p>
        <div className="mt-6 flex gap-2">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Enroll</button>
          <a className="px-4 py-2 rounded border">Preview syllabus</a>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [openSignup, setOpenSignup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={() => setOpenSignup(false)}></div>
            <motion.div initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 20 }} className="relative bg-white rounded-xl p-6 z-10 max-w-md w-full shadow-lg">
              <h3 className="text-lg font-bold">Join Iraguha Codes Academy</h3>
              <p className="text-sm text-gray-500 mt-2">Sign up to join the next cohort — scholarships available.</p>
              <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <input placeholder="Full name" className="px-3 py-2 border rounded" />
                <input placeholder="Email address" className="px-3 py-2 border rounded" />
                <div className="flex items-center gap-2 mt-2">
                  <input type="checkbox" id="agree" /> <label htmlFor="agree" className="text-sm">I agree to be contacted about courses</label>
                </div>
                <div className="flex justify-end">
                  <button onClick={() => setOpenSignup(false)} className="px-4 py-2 bg-indigo-600 text-white rounded">Join</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{selectedCourse && <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />}</AnimatePresence>
    </div>
  );
}
