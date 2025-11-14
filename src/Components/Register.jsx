import { useContext, useState } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { createUser, updateUserProfile } = useContext(AuthContext);
    const handleRegister = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        const photo = e.target.photo.value;
        // console.log(name, email, password, terms);
        setErrorMessage('');
        if (!terms) {
            setErrorMessage('Please accept our terms and conditions');
            return;
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
        if (!passwordRegex.test(password)) {
            setErrorMessage('Password should be Uppercase,Lowercase,Number,Special Character and 6 character or long');
            return;
        }
        createUser(email, password)
            .then((result) => {
                // console.log(result.user);
                e.target.reset();
                navigate('/');
                updateUserProfile({ displayName: name, photoURL:photo })
                    .then(() => {
                        navigate('/');
                    })
                    // .catch(error => console.log(error));
            })
            .catch(error => {
                // console.log('ERROR', error.message);
                setErrorMessage("Provide a valid email address")
            })
    }

    return (
        <div className="card w-full max-w-sm mx-auto shrink-0 shadow-2xl mt-16 border-t">
            <form className="card-body" onSubmit={handleRegister}>
                <h1 className="text-3xl font-bold  mb-5">Register Now !</h1>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">Name</span>
                    </label>
                    <input type="text" name='name' placeholder="name" className="input input-bordered" required />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">PhotoURL</span>
                    </label>
                    <input type="text" name='photo' placeholder="photo(URL)" className="input input-bordered" required />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">Email</span>
                    </label>
                    <input type="email" name='email' placeholder="email" className="input input-bordered" required />
                </div>
                <div className="form-control relative">
                    <label className="label">
                        <span className="label-text font-semibold">Password </span>
                    </label>
                    <input type={showPassword ? 'text' : 'password'} name='password' placeholder="password" className="input input-bordered" required />
                    <button onClick={() => setShowPassword(!showPassword)} className="btn btn-xs absolute right-4 bottom-3">{
                        showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye />
                    }</button>
                </div>
                <div className="form-control mt-4">
                    <label className="cursor-pointer justify-start gap-2 label">
                        <input type="checkbox" name="terms" defaultChecked className="checkbox checkbox-accent" />
                        <span className="label-text font-semibold">Accepts our terms and condition</span>
                    </label>
                </div>
                <div className="form-control ">
                    <button className="btn btn-primary">Register</button>
                </div>
            </form>
            <div className="text-center text-red-600 w-full">
                {
                    errorMessage && <p>{errorMessage}</p>
                }
            </div>
        </div>
    );
};

export default Register;