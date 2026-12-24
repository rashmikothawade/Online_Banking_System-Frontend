
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

function Dashboard() {

    let { customerId } = useParams();
    let navigate = useNavigate();

    let [customer, setCustomer] = useState({});
    let [account, setAccount] = useState([]);
    let [singleAccount, setSingleAccount] = useState({});
    let [selectedAccount, setSelectedAccount] = useState("");

    useEffect(() => {

        axios.get("http://localhost:8080/customer/" + customerId)
            .then(response => setCustomer(response.data))
            .catch(error => console.log(error));

        axios.get("http://localhost:8080/account/" + customerId)
            .then(accres => setAccount(accres.data))
            .catch(error => console.log(error));

    }, [customerId]);

    function getSingleAccount(accountNumber) {

        setSelectedAccount(String(accountNumber));

        axios.get("http://localhost:8080/account/getByAccountNumber/" + accountNumber)
            .then(accountRes => {
                setSingleAccount(accountRes.data);
            })
            .catch(error => console.log(error));
    }

    function logout() {
        alert("Are you want to logout?");
        navigate("/login");
    }

    return (

        <div className="container-fluid p-0">

            <div className="row g-0">

                {/* Sidebar */}

                <div
                    className="col-md-3 col-lg-2 bg-white shadow d-flex flex-column p-3"
                    style={{ height: "calc(100vh - 70px)", overflowY: "auto" }}
                >

                    <h5 className="text-primary fw-bold mb-4">
                        <i className="bi bi-grid me-2"></i>
                        Menu
                    </h5>

                    <div className="d-flex flex-column gap-3">

                        {/* Dashboard */}

                        <Link
                            to={"/dashboard/" + customerId}
                            className="text-decoration-none text-primary fw-semibold"
                        >
                            <i className="bi bi-speedometer2 me-2"></i>
                            Dashboard
                        </Link>

                        {/* Deposit */}

                        <Link
                            to={
                                singleAccount.accountNumber
                                    ? `/deposit/${customerId}/${singleAccount.accountNumber}`
                                    : "#"
                            }
                            onClick={(e) => {
                                if (!singleAccount.accountNumber) {
                                    e.preventDefault();
                                    alert("Please select an account first!");
                                }
                            }}
                            className="text-decoration-none text-dark"
                        >
                            <i className="bi bi-wallet2 me-2 text-success"></i>
                            Deposit
                        </Link>

                        {/* Withdraw */}

                        <Link
                            to={
                                singleAccount.accountNumber
                                    ? `/withdraw/${customerId}/${singleAccount.accountNumber}`
                                    : "#"
                            }
                            onClick={(e) => {
                                if (!singleAccount.accountNumber) {
                                    e.preventDefault();
                                    alert("Please select an account first!");
                                }
                            }}
                            className="text-decoration-none text-dark"
                        >
                            <i className="bi bi-cash-stack me-2 text-primary"></i>
                            Withdraw
                        </Link>

                        {/* Transaction History */}

                        <Link
                            to={`/transactionHistory/${customerId}/${singleAccount.accountNumber}`}
                            className="text-decoration-none text-dark"
                            onClick={(e) => {
                                if (!singleAccount.accountNumber) {
                                    e.preventDefault();
                                    alert("Please select an account first!");
                                }
                            }}
                        >
                            <i className="bi bi-clock-history me-2 text-primary"></i>
                            Transaction History
                        </Link>

                        <hr className="my-1" />

                        {/* My Accounts */}

                        <h6 className="text-primary fw-semibold mb-1">
                            <i className="bi bi-bank me-2"></i>
                            My Accounts
                        </h6>

                        {account.map((acc) => (

                            <div className="form-check" key={acc.accountNumber}>

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="selectedAccount"
                                    value={acc.accountNumber}
                                    checked={selectedAccount === String(acc.accountNumber)}
                                    onChange={() => getSingleAccount(acc.accountNumber)}
                                />

                                <label className="form-check-label">
                                    {acc.accountType}
                                </label>

                                <p className="text-muted small ms-4 mb-2">
                                    {acc.accountNumber}
                                </p>

                            </div>

                        ))}

                        <hr className="my-1" />

                        {/* My Profile */}

                        <Link
                            to={"/profile/" + customerId}
                            className="text-decoration-none text-dark"
                        >
                            <i className="bi bi-person-circle me-2 text-primary"></i>
                            My Profile
                        </Link>

                    </div>

                    {/* Logout */}

                    <div className="mt-auto pt-4">

                        <hr />

                        <a
                            href="/login"
                            onClick={(e) => {
                                e.preventDefault();
                                logout();
                            }}
                            className="text-decoration-none text-danger fw-semibold"
                        >
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Logout
                        </a>

                    </div>

                </div>

                {/* Main Dashboard */}

                <div className="col-md-9 col-lg-10 p-3">

                    {/* Welcome Header */}

                    <div className="card border-0 shadow mb-3">

                        <div
                            className="card-body text-white p-3"
                            style={{ backgroundColor: "#153e70" }}
                        >

                            <h3 className="fw-bold mb-1">
                                Welcome, {customer.firstName} {customer.lastName}
                            </h3>

                            <p className="mb-0">
                                Welcome to Finora Bank Of India
                            </p>

                        </div>

                    </div>

                    {/* Account Details */}

                    <div className="card border-0 shadow mb-3">

                        <div className="card-body p-4">

                            <h5 className="text-primary fw-semibold mb-3">
                                <i className="bi bi-wallet2 me-2"></i>
                                Account Details
                            </h5>

                            {singleAccount.accountNumber ? (

                                <div className="row g-3">

                                    <div className="col-md-6">

                                        <p className="text-muted mb-1">
                                            Account Number
                                        </p>

                                        <h6>
                                            {singleAccount.accountNumber}
                                        </h6>

                                    </div>

                                    <div className="col-md-6">

                                        <p className="text-muted mb-1">
                                            Account Type
                                        </p>

                                        <h6>
                                            {singleAccount.accountType}
                                        </h6>

                                    </div>

                                    <div className="col-md-6">

                                        <p className="text-muted mb-1">
                                            Available Balance
                                        </p>

                                        <h4 className="text-success fw-bold">
                                            ₹ {singleAccount.balance}
                                        </h4>

                                    </div>

                                    <div className="col-md-6">

                                        <p className="text-muted mb-1">
                                            Account Status
                                        </p>

                                        <span className="badge bg-success">
                                            {singleAccount.accountStatus}
                                        </span>

                                    </div>

                                </div>

                            ) : (

                                <div className="alert alert-info mb-0">
                                    Please select an account from the sidebar
                                    to view its details.
                                </div>

                            )}

                        </div>

                    </div>

                    {/* Withdraw and Deposit */}

                    <div className="d-flex gap-3">

                        <button
                            onClick={() => navigate(`/withdraw/${customerId}/${singleAccount.accountNumber}`)}
                            className="btn btn-primary px-4"
                            disabled={!singleAccount.accountNumber}
                        >
                            <i className="bi bi-arrow-up-right me-2"></i>
                            Withdraw
                        </button>

                        <button
                            onClick={() => navigate(`/deposit/${customerId}/${singleAccount.accountNumber}`)}
                            className="btn btn-success px-4"
                            disabled={!singleAccount.accountNumber}
                        >
                            <i className="bi bi-arrow-down-left me-2"></i>
                            Deposit
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
