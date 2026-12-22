import { useForm } from "react-hook-form"

function Login() {
    let { register, handleSubmit } = useForm();
    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                Email : <input type="email"{...register('email')} /><br /><br />
                Password : <input type="password" {...register('password')} /><br/><br/>
                <button>Login</button><br/><br/>
            </form>
        </>
    )
}

export default Login