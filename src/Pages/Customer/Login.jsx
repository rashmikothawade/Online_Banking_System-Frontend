
import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
    let { register, handleSubmit } = useForm();
    let navigate = useNavigate();

   async function onLogin(data) {

    try {
        const response = await axios.post(
            "http://localhost:8080/customer/login",
            data
        );

        alert("Login Successfully!");

        if (response.data.role === "ADMIN") {
            navigate("/admin/dashboard");
        } else {
            navigate("/dashboard/" + response.data.customerId);
        }

    } catch (error) {
        alert("Invalid Email or Password!");
    }
}

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-4">
            <div className="card shadow-lg border-0 rounded-4" style={{ width: "100%", maxWidth: "420px" }}>

                <div className="card-header bg-primary text-white text-center py-4 rounded-top-4">
                    <h3 className="fw-bold mb-1">Finora Bank</h3>
                    <p className="mb-0">Customer Login</p>
                </div>

                <div className="card-body p-4">
                    <form onSubmit={handleSubmit(onLogin)}>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Email Address</label>
                            <input
                                type="email"
                                className="form-control form-control-lg"
                                placeholder="Enter your email"
                                {...register("email", { required: true })}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control form-control-lg"
                                placeholder="Enter your password"
                                {...register("password", { required: true })}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg w-100 fw-semibold">
                            Login
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <span className="text-muted">Don't have an account? </span>
                        <a href="/register" className="text-primary fw-semibold text-decoration-none">
                            Register Here
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
