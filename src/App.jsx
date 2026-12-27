import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Pages/Customer/Login'
import Register from './Pages/Customer/Register'
import Home from './Pages/Home'
import './App.css'
import Navbar from './Pages/Components/Navbar'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Profile from './Pages/Customer/Profile'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import Dashboard from './Pages/Customer/Dashboard'
import AddAccount from './Pages/Customer/AddAccount'
import UpdateProfile from './Pages/Customer/UpdateProfile'
import Withdraw from './Pages/Customer/Withdraw'
import Deposite from './Pages/Customer/Deposite'
import TransactionHistory from './Pages/Customer/TransactionHistory'
import CustomerList from './Pages/Admin/CustomerList'
import AccountList from './Pages/Admin/AccountList'
import TransactionList from './Pages/Admin/TransactionList'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/register' element={<Register />}></Route>
          {/* <Route path='/admin-login' element={<AdminLogin />} ></Route> */}
          <Route path='/contact' element={<Contact />}></Route>
          <Route path='/aboutus' element={<About />}></Route>
          <Route path='/profile/:customerId' element={<Profile />}></Route>
          <Route path='/admindashboard' element={<AdminDashboard />}></Route>
          <Route path='/dashboard/:customerId' element={<Dashboard />}></Route>
          <Route path='/addAccount/:customerId' element={<AddAccount />}></Route>
          <Route path='/update-profile/:customerId' element={<UpdateProfile />}></Route>

          <Route path="/deposit/:customerId/:accountNumber" element={<Deposite />} />
          <Route path="/withdraw/:customerId/:accountNumber" element={<Withdraw />} />
          <Route path='/transactionHistory/:customerId/:accountNumber' element={<TransactionHistory />}></Route>
          <Route path="/customerList" element={<CustomerList/>} />
          <Route path='/accountList' element={<AccountList/>}></Route>
          <Route path='/allAccountTransactions' element={<TransactionList/>}></Route>
          
        </Routes>
      </BrowserRouter>


    </>
  )
}

export default App
