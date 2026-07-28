import {
    GraduationCap,
    User,
    Mail,
    Lock,
    ArrowRight,
    Eye,
    EyeOff,
    Moon,
} from "lucide-react";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../../services/registerService";

function RegisterPage() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const data = await register(form);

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
                "Register failed."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-[#F7F8FF] relative overflow-hidden">

            {/* Background */}

            <div className="absolute w-[500px] h-[500px] bg-indigo-200 rounded-full blur-3xl opacity-30 -left-32 top-20"></div>

            <div className="absolute w-[400px] h-[400px] bg-blue-200 rounded-full blur-3xl opacity-20 right-0 top-0"></div>

            {/* Dark Mode */}

            <button
                type="button"
                className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center"
            >
                <Moon size={22}/>
            </button>

            <div className="flex flex-col items-center justify-center min-h-screen">

                {/* Logo */}

                <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-xl">

                    <GraduationCap
                        color="white"
                        size={36}
                    />

                </div>

                <h1 className="mt-8 text-6xl font-bold text-slate-900">

                    Academia

                </h1>

                <p className="mt-3 text-gray-500 text-xl">

                    Create your student account.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10 w-[480px] bg-white rounded-[30px] shadow-xl p-8"
                >

                    {/* Name */}

                    <label className="font-medium">

                        Full Name

                    </label>

                    <div className="mt-2 h-14 bg-slate-100 rounded-xl flex items-center px-4">

                        <User
                            className="text-gray-400"
                            size={20}
                        />

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className="ml-3 flex-1 bg-transparent outline-none"
                            required
                        />

                    </div>

                    {/* Email */}

                    <label className="font-medium mt-6 block">

                        Email

                    </label>

                    <div className="mt-2 h-14 bg-slate-100 rounded-xl flex items-center px-4">

                        <Mail
                            className="text-gray-400"
                            size={20}
                        />

                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="example@email.com"
                            className="ml-3 flex-1 bg-transparent outline-none"
                            required
                        />

                    </div>

                    {/* Password */}

                    <label className="font-medium mt-6 block">

                        Password

                    </label>

                    <div className="mt-2 h-14 bg-slate-100 rounded-xl flex items-center px-4">

                        <Lock
                            className="text-gray-400"
                            size={20}
                        />

                        <input
                            name="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="ml-3 flex-1 bg-transparent outline-none"
                            required
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                            className="text-gray-400 hover:text-indigo-600 transition"
                        >

                            {
                                showPassword
                                    ? <EyeOff size={20}/>
                                    : <Eye size={20}/>
                            }

                        </button>

                    </div>

                    {/* Confirm Password */}

                    <label className="font-medium mt-6 block">

                        Confirm Password

                    </label>

                    <div className="mt-2 h-14 bg-slate-100 rounded-xl flex items-center px-4">

                        <Lock
                            className="text-gray-400"
                            size={20}
                        />

                        <input
                            name="password_confirmation"
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            value={form.password_confirmation}
                            onChange={handleChange}
                            placeholder="Repeat password"
                            className="ml-3 flex-1 bg-transparent outline-none"
                            required
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                            className="text-gray-400 hover:text-indigo-600 transition"
                        >

                            {
                                showConfirmPassword
                                    ? <EyeOff size={20}/>
                                    : <Eye size={20}/>
                            }

                        </button>

                    </div>

                    {/* Submit */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-8 w-full h-14 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition disabled:opacity-50"
                    >

                        {
                            loading
                                ? "Creating Account..."
                                : "Create Account"
                        }

                        <ArrowRight size={20}/>

                    </button>

                </form>

                <p className="mt-8 text-gray-500">

                    Already have an account?

                    <Link
                        to="/login"
                        className="ml-2 text-indigo-600 font-semibold hover:underline"
                    >

                        Sign In

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default RegisterPage;