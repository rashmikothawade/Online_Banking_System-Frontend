
import axios from 'axios';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';

function AddAccount() {

    let { register, handleSubmit, setValue } = useForm();
    let id = useParams();
    let navigate = useNavigate();

    async function getPerson() {
        let res = await axios.get(
            "http://localhost:8080/customer/" + id.customerId
        );

        for (let s in res.data) {
            setValue(s, res.data[s]);
        }
    }

    async function onCreate(data) {
        try {
            await axios.post(
                "http://localhost:8080/account/" + id.customerId,
                data
            );

            alert("Account Created Successfully...!!");
            navigate("/dashboard/"+id.customerId);

        } catch (error) {
            alert("Account Creation Failed!");
            console.log(error);
        }
    }

    useEffect(() => {
        getPerson();
    }, []);

    return (
        <div className="container-fluid min-vh-100 bg-light py-5">

            <div className="container">

                {/* Page Heading */}
                <div className="mb-4">
                    <h2 className="fw-bold text-primary">
                        Create New Account
                    </h2>
                    <p className="text-secondary">
                        Open a new bank account with Finora Bank of India.
                    </p>
                </div>

                <div className="row justify-content-center">

                    <div className="col-lg-8 col-md-10">

                        <div className="card border-0 shadow rounded-4">

                            <div className="card-header bg-primary text-white p-4 rounded-top-4">
                                <h4 className="mb-1 fw-bold">
                                    <i className="bi bi-bank me-2"></i>
                                    Account Application
                                </h4>
                                <small>
                                    Fill in the details to create your account
                                </small>
                            </div>

                            <div className="card-body p-4 p-md-5">

                                {/* Customer Information */}
                                <h5 className="fw-bold text-dark mb-3">
                                    Customer Information
                                </h5>

                                <div className="row mb-4">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light"
                                            {...register('firstName')}
                                            readOnly
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light"
                                            {...register('lastName')}
                                            readOnly
                                        />
                                    </div>

                                </div>

                                <hr className="my-4" />

                                {/* Account Details */}
                                <h5 className="fw-bold text-dark mb-3">
                                    Account Details
                                </h5>

                                <form onSubmit={handleSubmit(onCreate)}>

                                    {/* Account Type */}
                                    <div className="mb-4">

                                        <label className="form-label fw-semibold">
                                            Account Type
                                        </label>

                                        <div className="d-flex flex-wrap gap-3">

                                            <label className="border rounded-3 p-3 flex-fill">
                                                <input
                                                    type="radio"
                                                    className="form-check-input me-2"
                                                    {...register('accountType', {
                                                        required: true
                                                    })}
                                                    value="saving"
                                                />
                                                <i className="bi bi-piggy-bank text-primary me-2"></i>
                                                Savings Account
                                            </label>

                                            <label className="border rounded-3 p-3 flex-fill">
                                                <input
                                                    type="radio"
                                                    className="form-check-input me-2"
                                                    {...register('accountType', {
                                                        required: true
                                                    })}
                                                    value="current"
                                                />
                                                <i className="bi bi-wallet2 text-primary me-2"></i>
                                                Current Account
                                            </label>

                                        </div>

                                    </div>

                                    {/* Initial Balance */}
                                    <div className="mb-4">

                                        <label className="form-label fw-semibold">
                                            Initial Balance
                                        </label>

                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text bg-light">
                                                ₹
                                            </span>

                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Enter initial deposit"
                                                {...register('balance', {
                                                    required: true,
                                                    min: 0
                                                })}
                                            />
                                        </div>

                                    </div>

                                    {/* Buttons */}
                                    <div className="d-flex justify-content-end gap-3 mt-5">

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary px-4 py-2"
                                            onClick={() => navigate(-1)}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary px-4 py-2 fw-semibold"
                                        >
                                            <i className="bi bi-check-circle me-2"></i>
                                            Create Account
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default AddAccount;
