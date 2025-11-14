import React, { useContext, useRef, useState } from 'react';
import { AuthContext } from '../Providers/AuthProvider';
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../Firebase.int';
const Login = () => {
    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const { signUser, logInWithGoogle } = useContext(AuthContext);
    const emailRef = useRef();
    const handleLogIn = (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;
        // console.log(email, password);
        setErrorMessage('');
        setSuccess(false);
        signUser(email, password)
            .then(result => {
                // console.log(result.user);
                e.target.reset();
                navigate('/');
                setSuccess(true);
            })
            .catch(error => {
                // console.log('ERROR', error.message);
                setErrorMessage(error.message);
                setSuccess(false);
            })
    }
    const handleGoogleLogIn = () => {
        logInWithGoogle()
            .then(result => {
                // console.log(result.user);
                navigate('/');
            })
            // .catch(error => console.log('Error', error.message));
    }
    const handleForgetPassword = () => {
        // console.log(emailRef.current.value);
        const email = emailRef.current.value;
        if (!email) {
            alert('Please provide a valid email address');
        }
        else {
            sendPasswordResetEmail(auth, email)
                .then(() => {
                    alert('Password reset your email ,Please check your email')
                })
                // .catch(error => console.log(error.message));
        }
    }
    return (
        <div className="hero  min-h-screen">
            <div className="card  w-full max-w-sm shrink-0 shadow-2xl border-t">
                <form className="card-body" onSubmit={handleLogIn}>
                    <h1 className="text-3xl font-bold">Login now!</h1>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input type="email" name='email' ref={emailRef} placeholder="email" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input type="password" name='password' placeholder="password" className="input input-bordered" required />
                        <label onClick={handleForgetPassword} className="label">
                            <a href="#" className="label-text-alt link link-hover font-semibold text-emerald-500">Forgot password?</a>
                        </label>
                    </div>
                    <div className="form-control mt-6">
                        <button className="btn btn-primary">Login</button>
                    </div>
                    <div>
                        <button className='w-full border-2 border-green-600 py-2 rounded-md flex justify-center items-center gap-3 font-semibold' onClick={handleGoogleLogIn}><span className='text-xl'><FcGoogle /></span>Login With Google</button>
                    </div>
                </form>
                <div className='text-center'>
                    {
                        errorMessage && <p className="text-red-600">{errorMessage}</p>
                    }
                </div>
                {
                    success && <p className='text-green-600'>LogIn successful</p>
                }
            </div>
        </div>
    );
};

export default Login;