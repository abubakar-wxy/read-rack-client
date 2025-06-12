import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import { validatePassword } from '../utilities/utilityFunctions';

const Registration = () => {

    const handleRegistration = (e) => {
        e.preventDefault()
        const form = e.target;

        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        const passwordValidation = validatePassword(password)

        if (passwordValidation === null) {
            
        }
    }

    return (
        <div className="flex justify-center min-h-screen items-center mt-[-80px]">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Register your account
                </h2>
                <form className="card-body">
                    <fieldset className="fieldset">
                        {/* Name  */}
                        <label className="label">Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input"
                            placeholder="Name"
                            required
                        />

                        {/* Photo URl  */}
                        <label className="label">Photo URl </label>
                        <input
                            name="photo"
                            type="text"
                            className="input"
                            placeholder="Photo URl"
                            required
                        />

                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />

                        {/* password  */}
                        <label className="label">Password</label>
                        <div className="relative">
                            <input
                                name="password"
                                // type={showPassword ? "text" : "password"}
                                className="input"
                                placeholder="Password"
                                required
                            />
                            <span
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer z-10"
                                // onClick={() => setShowPassword(!showPassword)}
                                onMouseDown={(e) => e.preventDefault()}
                            >
                                {/* {showPassword ? (
                                    <FiEyeOff size={20} />
                                ) : (
                                    <FiEye size={20} />
                                )} */}
                            </span>
                        </div>

                        {/* {nameError && (
                            <p className="text-xs text-error">{nameError}</p>
                        )} */}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Register
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Already Have An Account ?{" "}
                            <Link className="text-[#3C7EC5] font-bold" to="/login">
                                Login
                            </Link>
                        </p>
                    </fieldset>
                    <div className="space-y-3 mt-5">
                        <span
                            // onClick={() => handleGoogleSignIn()}
                            className="btn btn-secondary btn-outline w-full"
                        >
                            <FcGoogle size={24} /> Login with Google
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Registration;