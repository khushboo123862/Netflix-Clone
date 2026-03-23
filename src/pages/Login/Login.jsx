
import './Login.css'
import logo from '../../assets/logo.png'
import React, {useState} from 'react'


const Login = () => {

const [signState, setSignState] = useState("Sign In")



  return (
    <div className='login' style={{ backgroundImage: "url(/banner.webp)", backgroundSize:"cover",backgroundPosition:"center" , height:"100vh",padding:"50px"}}>
      <img src={logo} className='login-logo' alt='login-logo ' />
        <div className='login-form'>
          <h1>{signState}</h1>
          <form>
            {signState=== "Sign Up" && (<input type='text' placeholder='Name'/>)}
            <input type='text' placeholder='Name'/>
             <input type='email' placeholder='Email'/>
              <input type='password' placeholder='Password'/>
              <button>Sign Up</button>
              <div className='form-help'>
                <div className='remember'>
                  <input type='checkbox' style={{accentColor:"blue"}}/>
                  <label htmlFor=''>Remember Me</label>
                </div>
                <p>Need Help?</p>
              </div>
          </form>
          <div className='form-switch'>
            <p>New to Netflix? <span>Sign Up</span></p>
            <p>Already have account? <span>Sign In Now</span></p>
          </div>
        </div>
    </div>
  )
}

export default Login
