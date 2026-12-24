
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';

function Withdraw() {

    const { register, setValue, handleSubmit, watch, resetField } = useForm();

    const { customerId, accountNumber } = useParams();

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const balance = watch("balance");

    async function getAccount() {

        try {
            let res = await axios.get(
                "http://localhost:8080/account/getByAccountNumber/" + accountNumber
            );

            for (let props in res.data) {
                setValue(props, res.data[props]);
            }

        } catch (errors) {
            setError("Unable to fetch account details.");
            console.log(errors);
        }
    }

    useEffect(() => {

        if (accountNumber) {
            getAccount();
        } else {
            setError("Please select a valid account.");
        }

    }, [accountNumber]);

    async function onWithdraw(data) {

        setMessage("");
        setError("");

        try {

            await axios.post(
                "http://localhost:8080/transaction/withdraw/"
                + accountNumber + "/" + data.withdraw
            );

            let res = await axios.get(
                "http://localhost:8080/account/getByAccountNumber/"
                + accountNumber
            );

            for (let props in res.data) {
                setValue(props, res.data[props]);
            }

            setMessage(
                "₹ " + Number(data.withdraw).toLocaleString("en-IN", {
                    minimumFractionDigits: 2
                }) + " withdrawn successfully!|New Balance: ₹ " +
                Number(res.data.balance).toLocaleString("en-IN", {
                    minimumFractionDigits: 2
                })
            );

            resetField("withdraw");

        } catch (errors) {

            setError(
                errors.response?.data?.message ||
                "Withdrawal failed. Please try again."
            );

            console.log(errors);

        }
    }

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-8 col-md-10">

                    <div className="card border-0 shadow rounded-4">

                        {/* Heading */}

                        <div className="card-header bg-primary text-white text-center py-3 rounded-top-4">

                            <h3 className="mb-0 fw-bold">
                                <i className="bi bi-cash-stack me-2"></i>
                                Withdraw Amount
                            </h3>

                        </div>

                        <div className="card-body p-4 p-md-5">

                            <form onSubmit={handleSubmit(onWithdraw)}>

                                {/* Account Number */}

                                <div className="row align-items-center mb-4">

                                    <div className="col-md-5">
                                        <label className="form-label fw-semibold">
                                            Account Number
                                        </label>
                                    </div>

                                    <div className="col-md-7">

                                        <input
                                            type="text"
                                            className="form-control bg-light"
                                            readOnly
                                            {...register("accountNumber")}
                                        />

                                    </div>

                                </div>

                                {/* Current Balance */}

                                <div className="row align-items-center mb-4">

                                    <div className="col-md-5">
                                        <label className="form-label fw-semibold">
                                            Current Balance
                                        </label>
                                    </div>

                                    <div className="col-md-7">

                                        <div className="form-control bg-light fw-bold text-success">

                                            ₹ {Number(balance || 0).toLocaleString("en-IN", {
                                                minimumFractionDigits: 2
                                            })}

                                        </div>

                                    </div>

                                </div>

                                {/* Withdraw Amount */}

                                <div className="row align-items-center mb-4">

                                    <div className="col-md-5">
                                        <label className="form-label fw-semibold">
                                            Amount to Withdraw
                                        </label>
                                    </div>

                                    <div className="col-md-7">

                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="Enter withdrawal amount"
                                            step="0.01"
                                            {...register("withdraw", {
                                                required: "Please enter withdrawal amount",
                                                valueAsNumber: true,
                                                min: {
                                                    value: 1,
                                                    message: "Amount must be greater than zero"
                                                }
                                            })}
                                        />

                                    </div>

                                </div>

                                {/* Buttons */}

                                <div className="d-flex justify-content-between align-items-center gap-3 mt-4 flex-wrap">

                                    <Link
                                        to={`/dashboard/${customerId}`}
                                        className="btn btn-outline-primary rounded-pill px-4 py-2"
                                    >
                                        <i className="bi bi-arrow-left me-2"></i>
                                        Back to Dashboard
                                    </Link>

                                    <button
                                        type="submit"
                                        className="btn btn-danger btn-lg px-5 fw-semibold"
                                        disabled={!accountNumber}
                                    >
                                        <i className="bi bi-wallet2 me-2"></i>
                                        Withdraw
                                    </button>

                                </div>

                                {/* Success Message */}

                                {message && (
                                    <div className="alert alert-success text-center mt-4 fw-semibold">

                                        <i className="bi bi-check-circle-fill me-2"></i>

                                        {message.split("|")[0]}

                                        <hr />

                                        {message.split("|")[1]}

                                    </div>
                                )}

                                {/* Error Message */}

                                {error && (
                                    <div className="alert alert-danger text-center mt-3">
                                        {error}
                                    </div>
                                )}

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Withdraw;
