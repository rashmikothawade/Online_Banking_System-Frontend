
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AccountList() {

    let [account, setAccount] = useState([]);
    let [customer, setCustomer] = useState([]);

    async function allAccountList() {
        try {
            let res = await axios.get("http://localhost:8080/admin/accounts");
            setAccount(res.data);
            console.log(res.data);
        }
        catch (error) {
            console.log(error);
            alert("Unable to fetch accounts!");
        }
    }

    async function allCustomerList() {
        try {
            let res = await axios.get("http://localhost:8080/admin/customers");
            setCustomer(res.data);
            console.log(res.data);
        }
        catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        allAccountList();
        allCustomerList();
    }, []);

    return (
        <div className="container-fluid min-vh-100 bg-light py-4">

            <div className="container-fluid">

                {/* Heading */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                    <div>
                        <h2 className="fw-bold text-primary mb-1">
                            <i className="bi bi-bank me-2"></i>
                            All Accounts
                        </h2>

                        <p className="text-muted mb-0">
                            Manage all customer bank accounts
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

                {/* Statistics Cards */}
                <div className="row mb-4">

                    <div className="col-md-4 mb-3">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">

                                <div className="d-flex align-items-center">

                                    <div className="bg-primary bg-opacity-10 rounded-3 p-3 me-3">
                                        <i className="bi bi-wallet2 fs-3 text-primary"></i>
                                    </div>

                                    <div>
                                        <p className="text-muted mb-1">
                                            Total Accounts
                                        </p>

                                        <h3 className="fw-bold mb-0">
                                            {account.length}
                                        </h3>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">

                                <div className="d-flex align-items-center">

                                    <div className="bg-success bg-opacity-10 rounded-3 p-3 me-3">
                                        <i className="bi bi-people fs-3 text-success"></i>
                                    </div>

                                    <div>
                                        <p className="text-muted mb-1">
                                            Total Customers
                                        </p>

                                        <h3 className="fw-bold mb-0">
                                            {customer.length}
                                        </h3>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>

                </div>

                {/* Account Table */}
                <div className="card border-0 shadow-sm rounded-4">

                    <div className="card-header bg-white border-0 p-4">

                        <h5 className="fw-bold mb-0">
                            <i className="bi bi-list-ul me-2 text-primary"></i>
                            Account Details
                        </h5>

                    </div>

                    <div className="card-body p-0">

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">

                                    <tr>
                                        <th className="px-3 py-3">Customer ID</th>
                                        <th className="py-3">Account Number</th>
                                        <th className="py-3">Account Type</th>
                                        <th className="py-3">Account Holder</th>
                                        <th className="py-3">Mobile No</th>
                                        <th className="py-3">Balance</th>
                                        <th className="py-3 text-center" colSpan="2">
                                            Action
                                        </th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {account.length > 0 ? (

                                        account.map((acc) => (

                                            <tr key={acc.accountNumber}>

                                                <td className="px-3">
                                                    {acc.customer?.customerId}
                                                </td>

                                                <td className="fw-semibold">
                                                    {acc.accountNumber}
                                                </td>

                                                <td>
                                                    <span className="badge bg-primary bg-opacity-10 text-primary">
                                                        {acc.accountType}
                                                    </span>
                                                </td>

                                                <td className="fw-semibold">
                                                    {acc.customer?.firstName} {acc.customer?.lastName}
                                                </td>

                                                <td>
                                                    {acc.customer?.mobileNo}
                                                </td>

                                                <td className="fw-bold text-success">
                                                    ₹ {acc.balance}
                                                </td>

                                                <td className="text-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-success"
                                                        onClick={() => alert("Active API is not connected yet!")}
                                                    >
                                                        <i className="bi bi-check-circle me-1"></i>
                                                        Active
                                                    </button>
                                                </td>

                                                <td className="text-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => alert("Deactive API is not connected yet!")}
                                                    >
                                                        <i className="bi bi-x-circle me-1"></i>
                                                        Deactive
                                                    </button>
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td colSpan="8" className="text-center py-5">

                                                <i className="bi bi-inbox fs-1 text-muted"></i>

                                                <h6 className="text-muted mt-3">
                                                    No Accounts Found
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

export default AccountList;
