import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react';

function TransactionList() {

    let [transaction, setTransaction] = useState([])

    async function getAllTransactions() {
        let res = await axios.get("http://localhost:8080/admin/transactionList");
        console.log(res.data);
        setTransaction(res.data)
    }

    useEffect(() => { getAllTransactions() }, [])

    return (
        <>
            <div className="container-fluid bg-light min-vh-100 p-4">

                <div className="container-fluid">

                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="fw-bold text-primary mb-1">
                                All Transactions
                            </h2>
                            <p className="text-muted mb-0">
                                View all banking transactions
                            </p>
                        </div>

                        <span className="badge bg-primary fs-6 px-3 py-2">
                            Total Transactions: {transaction.length}
                        </span>
                    </div>

                    <div className="card shadow-sm border-0 rounded-3">

                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0 fw-semibold">
                                Transaction Details
                            </h5>
                        </div>

                        <div className="card-body p-0">

                            <div className="table-responsive">

                                <table className="table table-hover table-bordered align-middle text-center mb-0">

                                    <thead className="table-primary">
                                        <tr>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="py-3">Transaction ID</th>
                                            <th className="py-3">Account Number</th>
                                            <th className="py-3">Transaction Type</th>
                                            <th className="py-3">Amount</th>
                                            <th className="py-3">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            transaction.map((tr, i) => (
                                                <tr key={i}>
                                                    <td>{tr.transactionDate}</td>
                                                    <td className="fw-semibold">{tr.transactionId}</td>

                                                    <td>{tr.accountNumber || "N/A"}</td>
                                                    <td>
                                                        <span className={`badge px-3 py-2 ${tr.transactionType === "CREDIT"
                                                                ? "bg-success"
                                                                : "bg-danger"
                                                            }`}>
                                                            {tr.transactionType}
                                                        </span>
                                                    </td>
                                                    <td className="fw-semibold text-dark">
                                                        ₹{tr.amount}
                                                    </td>
                                                    <td>
                                                        <span className={`badge ${tr.status === "SUCCESS" ? "bg-success" : "bg-danger"}`}>
                                                            {tr.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        }

                                        {
                                            transaction.length === 0 && (
                                                <tr>
                                                    <td colSpan="6" className="text-center py-4 text-muted">
                                                        No Transactions Found
                                                    </td>
                                                </tr>
                                            )
                                        }

                                    </tbody>

                                </table>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default TransactionList