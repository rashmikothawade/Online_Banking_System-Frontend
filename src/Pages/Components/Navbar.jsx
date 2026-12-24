
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../../assets/logo.jpg";

function Navbar() {

    const navigate = useNavigate();

    // Check customer login
    const customer = JSON.parse(localStorage.getItem("customer"));

    function logout() {
        localStorage.removeItem("customer");
        navigate("/login");
    }

    

    return (

        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">

            <div className="container">

                {/* Bank Logo */}

                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img
                        src={logo}
                        alt="Finora Bank Logo"
                        width="45"
                        height="45"
                        className="me-2"
                    />

                    <span className="fw-bold text-primary fs-4">
                        Finora Bank Of India
                    </span>
                </Link>

                {/* Mobile Button */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#bankNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="bankNavbar">

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        {customer ? (

                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/dashboard">
                                        Dashboard
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/profile">
                                        <i className="bi bi-person-circle me-1"></i>
                                        {customer.firstName}
                                    </Link>
                                </li>

                                <li className="nav-item ms-lg-3">
                                    <button
                                        className="btn btn-danger"
                                        onClick={logout}
                                    >
                                        <i className="bi bi-box-arrow-right me-1"></i>
                                        Logout
                                    </button>
                                </li>
                            </>

                        ) : (

                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/">
                                        Home
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/aboutus">
                                        About Us
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/contact">
                                        Contact Us
                                    </Link>
                                </li>

                                <li className="nav-item ms-lg-3">
                                    <Link className="btn btn-outline-primary" to="/login">
                                        Customer Login
                                    </Link>
                                </li>
                            </>

                        )}

                    </ul>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
