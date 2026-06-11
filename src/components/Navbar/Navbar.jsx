
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaSearch, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import dropdownImg from "../../assets/images/home-dropdown.webp";
import logo from "../../assets/images/logo.png";
import "./Navbar.css";
import AuthModal from "../AuthModal/AuthModal";
import { useState } from "react";


function CustomNavbar() {
    const [showAuth, setShowAuth] = useState(false);

    const handleOpen = () => setShowAuth(true);
    const handleClose = () => setShowAuth(false);

    return (
        <>
            {/* 🔝 TOP BAR */}
            <div className="topbar">
                <div className="top-left">
                    <span><FaPhoneAlt /> 5678904567</span>
                    <span><FaEnvelope /> info@edublink.co</span>
                </div>

                <div className="top-right">
                    <Link to="#" onClick={handleOpen}>
                        Login / Register
                    </Link>
                    <button className="apply-btn">Apply Now</button>
                </div>
            </div>

            {/* 🔽 NAVBAR */}
            <Navbar expand="lg" className="main-navbar">
                <Container>

                    {/* LOGO */}
                    <Navbar.Brand as={Link} to="/">
                        <img src={logo} alt="logo" className="logo" />
                    </Navbar.Brand>

                    <Navbar.Toggle />
                    <Navbar.Collapse>

                        <Nav className="mx-auto">

                            {/* HOME */}
                            <Nav.Link as={Link} to="/">
                                Home
                            </Nav.Link>



                            {/* CATEGORIES */}
                            <Nav.Link as={Link} to="/categories">
                                Categories
                            </Nav.Link>



                            {/* Instructor */}
                            <Nav.Link as={Link} to="/instructors">
                                Instructor
                            </Nav.Link>

                            {/* COURSES */}
                            <NavDropdown title="Courses" id="courses-dropdown">
                                <NavDropdown.Item as={Link} to="/courses">
                                    Courses
                                </NavDropdown.Item>

                               


                               





                            </NavDropdown>


                            {/* BLOG */}
                            <NavDropdown title="Blog" className="custom-dropdown">
                                <div className="dropdown-grid">
                                    <Link to="/blog-style1">Blog Style 1</Link>
                                    <Link to="/blog-style2">Blog Style 2</Link>
                                    <Link to="/blog-standard">Blog Standard</Link>
                                    <Link to="/blog-details">Blog Details</Link>
                                </div>
                            </NavDropdown>

                            {/* CONTACT */}
                            <NavDropdown title="Contact" className="custom-dropdown">
                                <div className="dropdown-grid">
                                    <Link to="/contact-us">Contact Us</Link>
                                    <Link to="/contact-me">Contact Me</Link>
                                </div>
                            </NavDropdown>

                        </Nav>

                        {/* RIGHT ICONS */}
                        <div className="nav-icons">
                            <FaSearch />
                            <FaShoppingCart />
                        </div>

                    </Navbar.Collapse>
                </Container>
            </Navbar>
            {/* 🔥 AUTH MODAL */}
            <AuthModal show={showAuth} handleClose={handleClose} />
        </>
    );
}

export default CustomNavbar;