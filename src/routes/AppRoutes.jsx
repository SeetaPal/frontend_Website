import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout/Layout";

// Pages
import Home from "../pages/Home/Home";


// Register ========================
import Login from "../pages/Register/Login";
import Register from "../pages/Register/Register";
import ForgotPassword from "../pages/Register/ForgotPassword";
import VerifyOtp from "../pages/Register/VerifyOtp";
import ResetPassword from "../pages/Register/ResetPassword.jsx";


import CategoriesPage from "../pages/Categories/CategoriesPage.jsx";
import CategoryDetail from "../pages/Categories/CategoryDetail.jsx";

import EnrollmentsPage from "../pages/Enrollments/EnrollmentsPage.jsx";

import InstructorsPage from "../pages/Instructors/InstructorsPage.jsx";
import InstructorDetail from "../pages/Instructors/InstructorDetail.jsx";

import CoursesPage from "../pages/Courses/CoursesPage";

import CourseDetail from "../pages/Courses/CourseDetail.jsx";

import BlogStyle1 from "../pages/Blog/BlogStyle1";
import BlogStyle2 from "../pages/Blog/BlogStyle2";
import BlogStandard from "../pages/Blog/BlogStandard";
import BlogDetails from "../pages/Blog/BlogDetails";

import ContactUs from "../pages/Contact/ContactUs";
import ContactMe from "../pages/Contact/ContactMe";

export default function WebsiteRoutes() {
  return (
    <Routes>

      {/* WRAPPER LAYOUT */}
      <Route element={<Layout />}>

        {/* HOME */}
        <Route path="/" element={<Home />} />


            {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />


        {/* CATEGORIES */}
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/category/:id" element={<CategoryDetail />} />

        {/* ENROLLMENTS */}
        <Route path="/my-enrollments" element={<EnrollmentsPage />} />

        {/* INSTRUCTORS */}
        <Route path="/instructors" element={<InstructorsPage />} />
        <Route path="/instructors/:id" element={<InstructorDetail />} />

        {/* COURSES */}
<Route
  path="/courses"
  element={<CoursesPage />}
/>
<Route
  path="/CourseDetail/:id"
  element={<CourseDetail />}
/>
        {/* BLOG */}
        <Route path="/blog-style1" element={<BlogStyle1 />} />
        <Route path="/blog-style2" element={<BlogStyle2 />} />
        <Route path="/blog-standard" element={<BlogStandard />} />
        <Route path="/blog-details" element={<BlogDetails />} />

        {/* CONTACT */}
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/contact-me" element={<ContactMe />} />

      </Route>

    </Routes>
  );
}