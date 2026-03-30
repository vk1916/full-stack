import React, { useState } from 'react'
import { loginAPICall, saveLoggedInUser, storeToken } from '../service/AuthService';
import { useNavigate } from 'react-router-dom';

const LoginComponent = () => {
    // 🌟 Ahiya 'username' ni jagyae 'usernameOrEmail' karyu che (Backend sathe match karva)
    const [usernameOrEmail, setUsernameOrEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigator = useNavigate();

    async function handleLoginForm(e){
        e.preventDefault();
        setError('');

        if(!usernameOrEmail || !password){
            setError("Please enter both username and password.");
            return;
        }

        // 🌟 Ahiya pan usernameOrEmail pass karyu che
        await loginAPICall(usernameOrEmail, password).then(() => {
            // Success: Store token and user info
            const token = 'Basic ' + window.btoa(usernameOrEmail + ":" + password);
            storeToken(token);
            saveLoggedInUser(usernameOrEmail);
            
            // Redirect to Employee List
            navigator("/employees");
            window.location.reload();
        }).catch(error => {
            console.error(error);
            setError("Invalid Username or Password!"); 
        })
    }

    return (
        <div className='container mt-5'>
            <div className='row justify-content-center'>
                <div className='col-md-5'>
                    <div className='card shadow-lg border-0 rounded-4 bg-dark text-white p-4'>
                        <h3 className='text-center mb-4 fw-bold'>🔐 EMS Login</h3>
                        
                        {error && <div className='alert alert-danger py-2 small text-center'>{error}</div>}
                        
                        <form>
                            <div className='mb-3'>
                                <label className='form-label small opacity-75'>Username or Email</label>
                                <input 
                                    type='text' 
                                    className='form-control bg-secondary text-white border-0 shadow-none' 
                                    placeholder='Enter admin'
                                    value={usernameOrEmail} 
                                    onChange={(e) => setUsernameOrEmail(e.target.value)} 
                                />
                            </div>

                            <div className='mb-4'>
                                <label className='form-label small opacity-75'>Password</label>
                                <input 
                                    type='password' 
                                    className='form-control bg-secondary text-white border-0 shadow-none' 
                                    placeholder='Enter 12345'
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                />
                            </div>

                            <button 
                                className='btn btn-primary w-100 fw-bold rounded-pill py-2 shadow-sm' 
                                onClick={(e) => handleLoginForm(e)}>
                                Login Now
                            </button>
                        </form>
                        
                        <p className='text-center mt-3 small text-muted'>
                            Default: admin / 12345
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginComponent