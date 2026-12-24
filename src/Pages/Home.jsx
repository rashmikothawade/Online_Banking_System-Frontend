import React from "react";
import Login from "./Customer/Login";

function Home() {
    return (
        <div className="container-fluid min-vh-100 bg-light">
            <div className="row min-vh-100 align-items-center">

                {/* Left Side - Welcome Section */}
                <div className="col-lg-7 col-md-6 px-4 py-3">

                    <h1 className="text-primary fw-bold display-5 mb-3">
                        Finora Bank Of India
                    </h1>

                    <h2 className="fw-semibold mb-2">
                        Welcome to Finora Bank
                    </h2>

                    <p className="text-secondary fs-5 mb-3">
                        Your trusted banking partner. Experience secure,
                        simple and convenient banking services anytime,
                        anywhere.
                    </p>

                    <div>
                        <span className="badge bg-primary p-2 me-2">
                            Secure Banking
                        </span>

                        <span className="badge bg-success p-2">
                            Easy Transactions
                        </span>
                    </div>

                </div>

                {/* Right Side - Login Form */}
                <div className="col-lg-5 col-md-6 px-4 py-3">
                    <Login />
                </div>

            </div>
        </div>
    );
}

export default Home;