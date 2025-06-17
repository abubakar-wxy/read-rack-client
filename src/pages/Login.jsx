import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AuthProvider from "../contexts/AuthProvider";
import useAuth from "../hooks/useAuth";

const Login = () => {
    document.title = "Login | Explore Events";
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const { loginUser, setUser, signInWithGoogle, updateUser, user } =
        useAuth(AuthProvider);
    const location = useLocation();
    const navigate = useNavigate();

    // login with username and password
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;

        const email = form.email.value;
        const password = form.password.value;
        loginUser(email, password)
            .then((result) => {
                const user = result.user;
                setUser(user);
                navigate(`${location.state ? location.state : "/"}`);
                // console.log(user);
            })
            .catch((error) => {
                const errorCode = error.code;
                setError(errorCode);
            });
    };

    // sign in with google directly
    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then((result) => {
                const user = result.user;

                // Optional: update displayName or photoURL if needed
                updateUser({
                    displayName: user.displayName,
                    photoURL: user.photoURL,
                })
                    .then(() => {
                        setUser({
                            ...user,
                            displayName: user.displayName,
                            photoURL: user.photoURL,
                        });

                        // Navigate to previous or home
                        navigate(location.state ? location.state : "/");
                    })
                    .catch((error) => {
                        console.log("Profile update error:", error);
                        setUser(user);
                        navigate(location.state ? location.state : "/");
                    });

                console.log("Google login success:", user);
            })
            .catch((error) => {
                const errorCode = error.code;
                console.log("Google login failed:", errorCode);
            });
    };

    

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Login your account
                </h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            required
                        />
                        {/* passowrd  */}
                        <label className="label">Password</label>
                        <div className="relative">
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                className="input"
                                placeholder="Password"
                                required
                            />
                            <span
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer z-10"
                                onClick={() => setShowPassword(!showPassword)}
                                onMouseDown={(e) => e.preventDefault()}
                            >
                                {showPassword ? (
                                    <FiEyeOff size={20} />
                                ) : (
                                    <FiEye size={20} />
                                )}
                            </span>
                        </div>
                        <div>
                            <Link
                                // onClick={handleForgetPassword}
                                className="link link-hover"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {error && (
                            <p className="text-red-400 text-xs">{error}</p>
                        )}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Login
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Dont’t Have An Account ?{" "}
                            <Link
                                className="text-[#3C7EC5] font-bold"
                                to="/registration"
                            >
                                Register
                            </Link>
                        </p>
                    </fieldset>
                    <div className="space-y-3 mt-5">
                        <span
                            onClick={() => handleGoogleSignIn()}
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

export default Login;
