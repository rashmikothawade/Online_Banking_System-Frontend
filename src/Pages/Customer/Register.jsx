import { useForm } from "react-hook-form"

function Register() {
    let { register, handleSubmit } = useForm();
    
    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2>Registration Form</h2>
                Fisrt Name : <input type="text" {...register('firstName')}/><br /><br />
                Last Name : <input type="text" {...register('lastName')}/><br /><br />
                Email : <input type="email"{...register('email')} /><br /><br />
                Password : <input type="password"{...register('password')} /><br /><br />
                Mobile No : <input type="number" {...register('mobileNo')} /><br /><br />
                Date Of Birth : <input type="date" {...register('dob')} /><br /><br />
                PAN Number : <input type="text" {...register('pan')} /><br /><br />
                Aadhar Number : <input type="number" {...register('aadhar')} /><br /><br />
                Gender : <input type="radio" value={'Male'} {...register('gender')}/>Male
                <input type="radio" value={'Female'} {...register('gender')}/>Female<br /><br />
                Role : <input type="text" {...register('role')}/><br /><br />
                Address : <input type="text" {...register('address')} /><br /><br />
                Pincode : <input type="text"{...register('pincode')} /><br /><br />
                City : <input type="text"{...register('city')}/><br /><br />
                State : <select {...register('state')}>
                    <option>Select Your State</option>
                    <option>Andhra Pradesh</option>
                    <option>Arunachal Pradesh</option>
                    <option>Assam</option>
                    <option>Bihar</option>
                    <option>Chhattisgarh</option>
                    <option>Goa</option>
                    <option>Gujarat</option>
                    <option>Haryana</option>
                    <option>Himachal Pradesh</option>
                    <option>Jharkhand</option>
                    <option>Karnataka</option>
                    <option>Kerala</option>
                    <option>Madhya Pradesh</option>
                    <option>Maharashtra</option>
                    <option>Manipur</option>
                    <option>Meghalaya</option>
                    <option>Mizoram</option>
                    <option>Nagaland</option>
                    <option>Odisha</option>
                    <option>Punjab</option>
                    <option>Rajasthan</option>
                    <option>Sikkim</option>
                    <option>Tamil Nadu</option>
                    <option>Telangana</option>
                    <option>Tripura</option>
                    <option>Uttar Pradesh</option>
                   <option> Uttarakhand</option>
                   <option> West Bengal</option>
                </select><br /><br />
                <button> Register </button>
                
            </form>
        </>
    )
}

export default Register