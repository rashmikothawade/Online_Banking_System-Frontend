import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

function UpdateProfile() {
  let{register,handleSubmit,setValue,formState:{errors}}=useForm();
    let id=useParams();
    let navigate =useNavigate();

    useEffect(()=>{
        axios.get('http://localhost:8080/customer/'+id.customerId)
        .then((res)=>{
            console.log(res.data);
            for(let s in res.data){
                setValue(s,res.data[s])
            }
        }).catch((errors)=>console.error(errors))
    },[]);

    function onUpdate(data){
        axios.put('http://localhost:8080/customer/update/'+id.customerId,data);
       alert("Data Updated Successfully..!!");
        navigate('/profile/'+id.customerId)
    }

  return (
    <>
     <div className="container my-5">

            <div className="row justify-content-center">

                <div className="col-lg-10">

                    <div className="card shadow border-0">

                        <div className="card-header text-white text-center p-3"
                            style={{ backgroundColor: "#123b70" }}>

                            <h3>
                                <i className="bi bi-bank2 me-2"></i>
                                MyBank Registration
                            </h3>

                            <p className="mb-0">
                                Create your customer account
                            </p>

                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={handleSubmit(onUpdate)}>

                                <h5 className="text-primary mb-3">
                                    Personal Information
                                </h5>

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter First Name"
                                            {...register('firstName')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter Last Name"
                                            {...register('lastName')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-control"
                                            placeholder="Enter Email"
                                            {...register('email')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Password</label>
                                        <input type="password" className="form-control"
                                            placeholder="Enter Password"
                                            {...register('password')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Mobile No</label>
                                        <input type="tel" className="form-control"
                                            placeholder="Enter Mobile Number"
                                            {...register('mobileNo')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Date Of Birth</label>
                                        <input type="date" className="form-control"
                                            {...register('dob')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">PAN Number</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter PAN Number"
                                            {...register('panNo')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Aadhar Number</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter Aadhar Number"
                                            {...register('aadharNo')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label d-block">Gender</label>

                                        <div className="form-check form-check-inline">
                                            <input type="radio" value="Male"
                                                className="form-check-input"
                                                {...register('gender')} />
                                            <label className="form-check-label">Male</label>
                                        </div>

                                        <div className="form-check form-check-inline">
                                            <input type="radio" value="Female"
                                                className="form-check-input"
                                                {...register('gender')} />
                                            <label className="form-check-label">Female</label>
                                        </div>
                                    </div>

                                </div>

                                <hr className="my-4" />

                                <h5 className="text-primary mb-3">
                                    Address Information
                                </h5>

                                <div className="row g-3">

                                    <div className="col-12">
                                        <label className="form-label">Address</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter Address"
                                            {...register('address')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Pincode</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter Pincode"
                                            {...register('pincode')} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">City</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter City"
                                            {...register('city')} />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label">State</label>

                                        <select className="form-select"
                                            {...register('state')}>

                                            <option value="">Select Your State</option>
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
                                            <option>Uttarakhand</option>
                                            <option>West Bengal</option>

                                        </select>
                                    </div>

                                </div>

                                <div className="text-center mt-4">

                                    <button type="submit"
                                        className="btn btn-primary btn-lg px-5"
                                        style={{ backgroundColor: "#123b70" }}>

                                        <i className="bi bi-person-plus me-2"></i>
                                        Update

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </>
  )
}

export default UpdateProfile