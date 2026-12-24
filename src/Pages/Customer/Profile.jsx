
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from "axios";

function Profile() {

    let { customerId } = useParams();
    let [customer, setCustomer] = useState();

    useEffect(() => {

        axios.get("http://localhost:8080/customer/" + customerId)
            .then(response => setCustomer(response.data))
            .catch(error => console.log(error));

    }, []);


    if (!customer) {
        return (
            <div className="container text-center mt-5">
                <h4>Please login first!</h4>
                <Link to="/login" className="btn btn-primary mt-3">
                    Go to Login
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Page Heading */}
            <div className="mb-4">
                <h2 className="text-primary fw-bold">My Profile</h2>
                <p className="text-muted">
                    View your personal information
                </p>
            </div>

            <div className="card shadow border-0 rounded-4">

                {/* Profile Header */}
                <div className="card-header bg-primary text-white p-4 rounded-top-4">
                    <div className="d-flex align-items-center">

                        <div
                            className="bg-white text-primary rounded-circle d-flex justify-content-center align-items-center me-3"
                            style={{ width: "70px", height: "70px", fontSize: "28px" }}
                        >
                            <i className="bi bi-person-fill"></i>
                        </div>

                        <div>
                            <h4 className="mb-1">
                                {customer.firstName} {customer.lastName}
                            </h4>
                            <p className="mb-0">{customer.email}</p>
                        </div>

                    </div>
                </div>

                {/* Profile Details */}
                <div className="card-body p-4">

                    <h5 className="text-primary mb-4">
                        Personal Information
                    </h5>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">First Name</label>
                            <input className="form-control" value={customer.firstName || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Last Name</label>
                            <input className="form-control" value={customer.lastName || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Email</label>
                            <input className="form-control" value={customer.email || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Mobile Number</label>
                            <input className="form-control" value={customer.mobileNo || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Date Of Birth</label>
                            <input className="form-control" value={customer.dob || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Gender</label>
                            <input className="form-control" value={customer.gender || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Aadhar No</label>
                            <input className="form-control" value={customer.aadharNo || ""} readOnly />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Pan No</label>
                            <input className="form-control" value={customer.panNo || ""} readOnly />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Address</label>
                            <input className="form-control" value={customer.address || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">Pincode</label>
                            <input className="form-control" value={customer.pincode || ""} readOnly />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label text-muted">State</label>
                            <input className="form-control" value={customer.state || ""} readOnly />
                        </div>

                    </div>

                    <div className="mt-3">

    {/* Create Account and Dashboard Buttons */}
    <div className="d-flex justify-content-start gap-3 mb-3 flex-wrap">

        <Link
            to={`/addAccount/${customer.customerId}`}
            className="btn btn-success px-4"
        >
            <i className="bi bi-plus-circle me-2"></i>
            Create New Account
        </Link>

        <Link
            to={`/dashboard/${customer.customerId}`}
            className="btn btn-info text-white px-4"
        >
            <i className="bi bi-speedometer2 me-2"></i>
            Customer Dashboard
        </Link>

    </div>

    {/* Update Profile Button */}
    <div className="text-end">
        <Link
            to={`/update-profile/${customer.customerId}`}
            className="btn btn-primary px-4"
        >
            <i className="bi bi-pencil-square me-2"></i>
            Update Profile
        </Link>
    </div>

</div>

                </div>
            </div>

        </div>
    );
}

export default Profile;