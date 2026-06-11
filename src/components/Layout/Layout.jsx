import CustomNavbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <CustomNavbar />

      <Outlet />

      <Footer />
    </>
  );
}

export default Layout;