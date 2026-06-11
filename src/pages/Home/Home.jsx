
// import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import CounterSection from "../../components/CounterSection/CounterSection";
import Categories from "../../components/Categories/Categories";
import AboutUs from "../../components/AboutUs/AboutUs";
import FeaturedCourses from "../../components/FeaturedCourses/FeaturedCourses";
import Testimonials from "../../components/Testimonials/Testimonials";
import Instructors from "../../components/Instructors/Instructors";
import CTA from "../../components/CTA/Cta";
import Partners from "../../components/Partners/Partners";
import LatestArticles from "../../components/LatestArticles/LatestArticles";



export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <Hero />
      <CounterSection />
      <Categories />
      <AboutUs />
      <FeaturedCourses />
      <Testimonials />
      <CTA />

      <Instructors />
      <Partners />
      <LatestArticles />
      {/* <Footer /> */}
      {/*
      <WhyChooseUs />
      <CTA />
      <Footer /> */}
    </>
  );
}