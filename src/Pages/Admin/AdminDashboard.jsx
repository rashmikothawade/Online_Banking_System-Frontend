import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";

function AdminDashboard() {

    let navigate = useNavigate();

    let [accounts, setAccounts] = useState([]);
    let [search, setSearch] = useState("");

   function logout() {
    let result = window.confirm("Are you sure you want to logout?");

    if (result === true) {
        navigate("/login");
    } else {
        return;
    }
}

    // Get All Accounts
    async function getAllAccounts() {
        try {
            let res = await axios.get("http://localhost:8080/admin/accounts");
            setAccounts(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getAllAccounts();
    }, []);

    // Filter By Customer Name or Account Number
    let filteredAccounts = accounts.filter((acc) => {

        let customerName =
            (acc.customer?.firstName || "") + " " +
            (acc.customer?.lastName || "");

        return (
            customerName.toLowerCase().includes(search.toLowerCase()) ||
            String(acc.accountNumber).includes(search.trim())
        );
    });

    return (
        <div className="container-fluid min-vh-100 bg-light">

            <div className="row">

                {/* Sidebar */}
                <div className="col-md-3 col-lg-2 bg-primary min-vh-100 p-4">

                    <h4 className="text-white fw-bold mb-4">
                        <i className="bi bi-bank me-2"></i>
                        Finora Admin
                    </h4>

                    <hr className="text-white" />

                    <div className="d-flex flex-column gap-4 mt-4">

                        <Link to="/admindashboard"
                            className="text-white text-decoration-none fw-semibold">
                            <i className="bi bi-speedometer2 me-2"></i>
                            Dashboard
                        </Link>

                        <Link to="/customerList"
                            className="text-white text-decoration-none fw-semibold">
                            <i className="bi bi-people me-2"></i>
                            All Customers
                        </Link>

                        <Link to="/accountList"
                            className="text-white text-decoration-none fw-semibold">
                            <i className="bi bi-wallet2 me-2"></i>
                            All Accounts
                        </Link>

                        <Link to="/allAccountTransactions"
                            className="text-white text-decoration-none fw-semibold">
                            <i className="bi bi-clock-history me-2"></i>
                            All Transactions
                        </Link>

                        <hr className="text-white" />

                        <button onClick={logout}
                            className="btn btn-outline-light text-start border-0">
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Logout
                        </button>

                    </div>

                </div>

                {/* Main Dashboard */}
                <div className="col-md-9 col-lg-10 p-4">

                    <div className="mb-4">
                        <h2 className="fw-bold text-primary">
                            Admin Dashboard
                        </h2>

                        <p className="text-muted">
                            Welcome to Finora Bank Administration Panel.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="card border-0 shadow-sm rounded-4 mb-4">

                        <div className="card-body p-4">

                            <h5 className="fw-bold mb-3">
                                <i className="bi bi-search text-primary me-2"></i>
                                Search Customer / Account
                            </h5>

                            <div className="input-group">

                                <span className="input-group-text bg-primary text-white">
                                    <i className="bi bi-search"></i>
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by customer name or account number..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => setSearch("")}
                                >
                                    Clear
                                </button>

                            </div>

                            {/* Search Results */}
                            {search.trim() !== "" && (

                                <div className="mt-4">

                                    <h6 className="fw-bold mb-3">
                                        Search Results ({filteredAccounts.length})
                                    </h6>

                                    <div className="table-responsive">

                                        <table className="table table-bordered table-hover align-middle text-center">

                                            <thead className="table-primary">
                                                <tr>
                                                    <th>Customer Name</th>
                                                    <th>Account Number</th>
                                                    <th>Account Type</th>
                                                    <th>Balance</th>
                                                    <th>Account Status</th>
                                                </tr>
                                            </thead>

                                            <tbody>

                                                {filteredAccounts.length > 0 ? (

                                                    filteredAccounts.map((acc, i) => (

                                                        <tr key={acc.accountNumber || i}>

                                                            <td>
                                                                {acc.customer?.firstName} {acc.customer?.lastName}
                                                            </td>

                                                            <td className="fw-semibold">
                                                                {acc.accountNumber}
                                                            </td>

                                                            <td>{acc.accountType}</td>

                                                            <td>₹{acc.balance}</td>

                                                            <td>
                                                                <span className={`badge ${acc.accountStatus === "ACTIVE" ? "bg-success" : "bg-danger"}`}>
                                                                    {acc.accountStatus}
                                                                </span>
                                                            </td>

                                                        </tr>

                                                    ))

                                                ) : (

                                                    <tr>
                                                        <td colSpan="5" className="text-muted py-3">
                                                            No Customer or Account Found!
                                                        </td>
                                                    </tr>

                                                )}

                                            </tbody>

                                        </table>

                                    </div>

                                </div>

                            )}

                        </div>
                    </div>

                    {/* Dashboard Cards */}
                    <div className="row g-4">

                        <div className="col-md-6 col-lg-4">

                            <div className="card border-0 shadow-sm rounded-4 h-100">

                                <div className="card-body p-4">

                                    <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block">
                                        <i className="bi bi-people-fill fs-2 text-primary"></i>
                                    </div>

                                    <h5 className="fw-bold mt-3">
                                        All Customers
                                    </h5>

                                    <p className="text-muted">
                                        View and manage all registered bank customers.
                                    </p>

                                    <Link to="/customerList" className="btn btn-primary">
                                        View Customers
                                        <i className="bi bi-arrow-right ms-2"></i>
                                    </Link>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-6 col-lg-4">

                            <div className="card border-0 shadow-sm rounded-4 h-100">

                                <div className="card-body p-4">

                                    <div className="bg-success bg-opacity-10 rounded-3 p-3 d-inline-block">
                                        <i className="bi bi-wallet-fill fs-2 text-success"></i>
                                    </div>

                                    <h5 className="fw-bold mt-3">
                                        All Accounts
                                    </h5>

                                    <p className="text-muted">
                                        View and manage customer bank accounts.
                                    </p>

                                    <Link to="/accountList" className="btn btn-success">
                                        View Accounts
                                        <i className="bi bi-arrow-right ms-2"></i>
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;