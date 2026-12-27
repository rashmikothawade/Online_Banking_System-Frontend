
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CustomerList() {

    let [customer, setCustomer] = useState([]);
    let navigate = useNavigate();

    async function allCustomerList() {
        try {
            let res = await axios.get("http://localhost:8080/admin/customers");
            setCustomer(res.data);
        }
        catch (error) {
            console.log(error);
            alert("Unable to fetch customers!");
        }
    }

    // async function deleteCustomer(customerId, firstName) {

    //     if (window.confirm("Do You Want to Delete Customer " + firstName + "?")) {

    //         try {
    //             await axios.delete("http://localhost:8080/admin/customer/" + customerId);

    //             alert("Customer Deleted Successfully!");

    //             // Refresh customer list
    //             setCustomer(customer.filter(ct => ct.customerId !== customerId));
    //         }
    //         catch (error) {
    //             console.log(error);
    //             alert("Unable to Delete Customer!");
    //         }
    //     }
    // }
    async function activateCustomer(customerId, firstName) {

        if (window.confirm("Do you want to activate " + firstName + "?")) {

            try {
                await axios.put(
                    "http://localhost:8080/admin/customer/activate/" + customerId
                );

                alert("Customer Activated Successfully!");

                setCustomer(
                    customer.map((ct) =>
                        ct.customerId === customerId
                            ? { ...ct, status: "ACTIVE" }
                            : ct
                    )
                );

            } catch (error) {
                console.log(error);
                alert("Unable to Activate Customer!");
            }
        }
    }

    async function deactivateCustomer(customerId, firstName) {

        if (window.confirm("Do you want to deactivate " + firstName + "?")) {

            try {
                await axios.put(
                    "http://localhost:8080/admin/customer/deactivate/" + customerId
                );

                alert("Customer Deactivated Successfully!");

                setCustomer(
                    customer.map((ct) =>
                        ct.customerId === customerId
                            ? { ...ct, status: "INACTIVE" }
                            : ct
                    )
                );

            } catch (error) {
                console.log(error);
                alert("Unable to Deactivate Customer!");
            }
        }
    }

    useEffect(() => {
        allCustomerList();
    }, []);

    return (
        <div className="container-fluid min-vh-100 bg-light py-4">

            <div className="container-fluid">

                {/* Heading */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                    <div>
                        <h2 className="fw-bold text-primary mb-1">
                            <i className="bi bi-people-fill me-2"></i>
                            All Customers
                        </h2>

                        <p className="text-muted mb-0">
                            Manage all registered bank customers
                        </p>
                    </div>

                    <Link
                        to="/admindashboard"
                        className="btn btn-outline-primary"
                    >
                        <i className="bi bi-arrow-left me-2"></i>
                        Back to Dashboard
                    </Link>

                </div>

                {/* Customer Count */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">

                        <div className="d-flex align-items-center">

                            <div className="bg-primary bg-opacity-10 rounded-3 p-3 me-3">
                                <i className="bi bi-person-check fs-3 text-primary"></i>
                            </div>

                            <div>
                                <h6 className="text-muted mb-1">
                                    Total Customers
                                </h6>

                                <h3 className="fw-bold mb-0">
                                    {customer.length}
                                </h3>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Customer Table */}
                <div className="card border-0 shadow-sm rounded-4">

                    <div className="card-header bg-white border-0 p-4">
                        <h5 className="fw-bold mb-0">
                            Customer Details
                        </h5>
                    </div>

                    <div className="card-body p-0">

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">
                                    <tr>
                                        <th className="px-3 py-3">Customer ID</th>
                                        <th className="py-3">Customer Name</th>
                                        <th className="py-3">Email</th>
                                        <th className="py-3">Mobile No</th>
                                        <th className="py-3">Address</th>
                                        <th className="py-3">Date Of Birth</th>
                                        <th className="py-3">Aadhar No</th>
                                        <th className="py-3">Pan No</th>
                                        <th className="py-3">Status</th>
                                        <th className="py-3 text-center" colSpan="2">Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {customer.length > 0 ? (

                                        customer.map((ct) => (

                                            <tr key={ct.customerId}>

                                                <td className="px-3 fw-semibold">
                                                    {ct.customerId}
                                                </td>

                                                <td className="fw-semibold">
                                                    {ct.firstName} {ct.lastName}
                                                </td>

                                                <td>{ct.email}</td>

                                                <td>{ct.mobileNo}</td>

                                                <td>
                                                    {ct.address}, {ct.city}, {ct.pincode}
                                                </td>

                                                <td>
                                                    {ct.dob ? new Date(ct.dob).toLocaleDateString() : ""}
                                                </td>

                                                <td>{ct.aadharNo}</td>

                                                <td>{ct.panNo}</td>

                                                <td>
                                                    <span className={`badge ${ct.status === "INACTIVE" ? "bg-danger" : "bg-success"}`}>
                                                        {ct.status || "ACTIVE"}
                                                    </span>
                                                </td>
                                                <td className="text-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() => navigate("/update-profile/" + ct.customerId)}
                                                    >
                                                        <i className="bi bi-pencil-square me-1"></i>
                                                        Update
                                                    </button>
                                                </td>

                                                <td className="text-center">
                                                    {ct.status === "INACTIVE" ? (
                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() => activateCustomer(ct.customerId, ct.firstName)}
                                                        >
                                                            Activate
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => deactivateCustomer(ct.customerId, ct.firstName)}
                                                        >
                                                            Deactivate
                                                        </button>
                                                    )}
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td colSpan="10" className="text-center py-5">
                                                <i className="bi bi-inbox fs-1 text-muted"></i>

                                                <h6 className="text-muted mt-3">
                                                    No Customers Found
                                                </h6>
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default CustomerList;