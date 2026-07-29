import {
    Moon,
    GraduationCap,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { login } from "../../services/authService";

function LoginPage() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const data = await login(
                email,
                password
            );

            localStorage.setItem(
                "token",
                data.access_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.message ??
                "Login failed."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-[#F7F8FF] relative overflow-hidden">

            {/* Background */}

            <div
                className="
                    absolute
                    w-[500px]
                    h-[500px]
                    bg-indigo-200
                    rounded-full
                    blur-3xl
                    opacity-30
                    -left-32
                    top-20
                "
            />

            <div
                className="
                    absolute
                    w-[400px]
                    h-[400px]
                    bg-blue-200
                    rounded-full
                    blur-3xl
                    opacity-20
                    right-0
                    top-0
                "
            />

            {/* Dark Mode */}

            <button
                type="button"
                className="
                    absolute
                    top-8
                    right-8
                    w-14
                    h-14
                    rounded-full
                    bg-white
                    shadow-md
                    flex
                    items-center
                    justify-center
                "
            >

                <Moon size={22} />

            </button>

            <div
                className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    min-h-screen
                    py-12
                "
            >

                {/* Logo */}

                <div
                    className="
                        w-20
                        h-20
                        rounded-3xl
                        bg-indigo-600
                        flex
                        items-center
                        justify-center
                        shadow-xl
                    "
                >

                    <GraduationCap
                        color="white"
                        size={36}
                    />

                </div>

                {/* Title */}

                <h1
                    className="
                        mt-6
                        text-5xl
                        font-bold
                        text-slate-900
                    "
                >
                    Academia
                </h1>

                <p
                    className="
                        mt-2
                        text-gray-500
                        text-lg
                    "
                >
                    Focus on your studies, we'll handle the rest.
                </p>

                {/* Login Form */}

                <form
                    onSubmit={handleLogin}
                    className="
                        mt-8
                        w-[480px]
                        bg-white
                        rounded-[30px]
                        shadow-xl
                        p-8
                    "
                >

                    {/* Email */}

                    <label className="font-medium text-slate-700">
                        Email Address
                    </label>

                    <div
                        className="
                            mt-2
                            h-14
                            rounded-xl
                            bg-slate-100
                            flex
                            items-center
                            px-4
                            focus-within:ring-2
                            focus-within:ring-indigo-500
                            transition
                        "
                    >

                        <Mail
                            size={20}
                            className="text-gray-400"
                        />

                        <input
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="enter your email"
                            className="
                                ml-3
                                flex-1
                                bg-transparent
                                outline-none
                            "
                            required
                        />

                    </div>

                    {/* Password */}

                    <div className="flex justify-between mt-6">

                        <label className="font-medium text-slate-700">
                            Password
                        </label>

                        <Link
                            to="/forgot-password"
                            className="
                                text-sm
                                text-indigo-600
                                hover:underline
                            "
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    <div
                        className="
                            mt-2
                            h-14
                            rounded-xl
                            bg-slate-100
                            flex
                            items-center
                            px-4
                            focus-within:ring-2
                            focus-within:ring-indigo-500
                            transition
                        "
                    >

                        <Lock
                            size={20}
                            className="text-gray-400"
                        />

                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Password"
                            className="
                                ml-3
                                flex-1
                                bg-transparent
                                outline-none
                            "
                            required
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                            className="
                                text-gray-400
                                hover:text-indigo-600
                                transition
                            "
                        >

                            {showPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }

                        </button>

                    </div>

                    {/* Login Button */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            mt-8
                            w-full
                            h-14
                            rounded-xl
                            bg-gradient-to-r
                            from-indigo-600
                            to-violet-600
                            text-white
                            font-semibold
                            flex
                            items-center
                            justify-center
                            gap-2
                            hover:shadow-xl
                            hover:scale-[1.02]
                            transition-all
                            disabled:opacity-60
                            disabled:cursor-not-allowed
                        "
                    >

                        {loading
                            ? "Signing In..."
                            : "Login to Portal"
                        }

                        <ArrowRight size={20} />

                    </button>

                </form>

                {/* Register */}

                <p
                    className="
                        mt-6
                        text-slate-500
                    "
                >

                    New to Academia?

                    <Link
                        to="/register"
                        className="
                            ml-2
                            font-semibold
                            text-indigo-600
                            hover:underline
                        "
                    >
                        Create an account
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default LoginPage;