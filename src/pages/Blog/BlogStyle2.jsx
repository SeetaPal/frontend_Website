
import React from "react";
import "./BlogStyle2.css";
import blog2Sidebar from "../../assets/images/blog1sidebar.png";
import blog7 from "../../assets/images/blog1.jpg";
import blog8 from "../../assets/images/blog2.jpg";
import blog9 from "../../assets/images/blog3.jpg";
import blog10 from "../../assets/images/blog4.jpg";
import blog11 from "../../assets/images/blog5.jpg";
import blog12 from "../../assets/images/blog6.jpg";
import shape15 from "../../assets/images/shape-15.png";
import { FaCalendarCheck , } from "react-icons/fa";
import CommonBanner from "../../components/CommonBanner"


const posts = [
   {
      img: blog7,
      cat: "Science",
      title: "Crafting Effective Learning Guide Line",
      date: "15 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

   {
      img: blog8,
      cat: "Science",
      title: "Crafting Effective Learning Guide Line",
      date: "15 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

   {
      img: blog9,
      cat: "Science",
      title: "Crafting Effective Learning Guide Line",
      date: "15 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

   {
      img: blog10,
      cat: "Science",
      title: "Crafting Effective Learning Guide Line",
      date: "15 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

   {
      img: blog11,
      cat: "Technology",
      title: "Exploring Learning Landscapes in Academic",
      date: "14 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

   {
      img: blog12,
      cat: "Science",
      title: "Crafting Effective Learning Guide Line",
      date: "15 Nov, 2023",
      desc: "Consectetur adipisicing elit, sed do eiusmod tempor inc idid unt..."
   },

];

export default function Blog2() {
   return (
      <>

         {/* Banner */}
       <CommonBanner
  title="Blog"
  breadcrumbs={[
    { label: "Home", path: "/" },
    { label: "Blog" }
  ]}
/>

      </>
   )
}