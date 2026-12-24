
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function TransactionHistory() {

    let acc = useParams();
let { customerId, accountNumber } = useParams();
    let [tr, setTr] = useState([]);

    async function transactions() {
        let res = await axios.get("http://localhost:8080/transaction/" + acc.accountNumber);
        setTr(res.data);
    }

    useEffect(() => {
        transactions();
    }, []);

    return (
        <div className="container-fluid min-vh-100 bg-light py-4">

            <div className="container">

                {/* Page Heading */}
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                    <div>
                        <h2 className="fw-bold text-primary mb-1">
                            <i className="bi bi-clock-history me-2"></i>
                            Transaction History
                        </h2>
                        <p className="text-muted mb-0">
                            View all your account transactions
                        </p>
                    </div>

                    <Link
                        to={`/dashboard/${customerId}`}
                        
                        className="btn btn-outline-primary"
                    >
                        <i className="bi bi-arrow-left me-2"></i>
                        Back to Dashboard
                    </Link>

                </div>

                {/* Account Number Card */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">

                    <div className="card-body p-4">

                        <div className="d-flex align-items-center">

                            <div className="bg-primary bg-opacity-10 rounded-3 p-3 me-3">
                                <i className="bi bi-bank fs-3 text-primary"></i>
                            </div>

                            <div>
                                <p className="text-muted mb-1">
                                    Account Number
                                </p>

                                <h5 className="fw-bold mb-0">
                                    {acc.accountNumber}
                                </h5>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Transaction Table */}
                <div className="card border-0 shadow-sm rounded-4">

                    <div className="card-header bg-white border-0 p-4">
                        <h5 className="fw-bold mb-0">
                            <i className="bi bi-list-ul me-2 text-primary"></i>
                            All Transactions
                        </h5>
                    </div>

                    <div className="card-body p-0">

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">
                                    <tr>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="py-3">Transaction ID</th>
                                        <th className="py-3">Status</th>
                                        <th className="py-3">Transaction Type</th>
                                        <th className="py-3">Amount</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {tr.length > 0 ? (

                                        tr.map((t, i) => (

                                            <tr key={i}>

                                                <td className="px-4 py-3">
                                                    {t.transactionDate}
                                                </td>

                                                <td className="py-3 fw-semibold">
                                                    {t.transactionId}
                                                </td>

                                                <td className="py-3">
                                                    <span className={`badge rounded-pill ${
                                                        t.status === "SUCCESS"
                                                            ? "bg-success"
                                                            : "bg-danger"
                                                    }`}>
                                                        {t.status}
                                                    </span>
                                                </td>

                                                <td className="py-3">
                                                    <span className={`badge ${
                                                        t.transactionType?.toLowerCase() === "credit"
                                                            ? "bg-success bg-opacity-10 text-success"
                                                            : "bg-danger bg-opacity-10 text-danger"
                                                    }`}>
                                                        {t.transactionType}
                                                    </span>
                                                </td>

                                                <td className="py-3 fw-bold">
                                                    ₹ {t.amount}
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td colSpan="5" className="text-center py-5">

                                                <i className="bi bi-inbox fs-1 text-muted"></i>

                                                <h6 className="text-muted mt-3">
                                                    No Transactions Found
                                                </h6>

                                                <p className="text-muted small mb-0">
                                                    Your transaction history will appear here.
                                                </p>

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

export default TransactionHistory;