import {
    GraduationCap,
    Mail,
    ArrowRight,
    ArrowLeft,
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";

import { forgotPassword } from "../../services/forgotPasswordService";

function ForgotPasswordPage() {

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");

    const [error, setError] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);

        setSuccess("");

        setError("");

        try {

            const response = await forgotPassword(email);

            setSuccess(

                response.message ??

                "Password reset link has been sent to your email."

            );

        }

        catch (err) {

            setError(

                err.response?.data?.message ??

                "Unable to send reset link."

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-[#F7F8FF] flex items-center justify-center">

            <div className="w-[470px] bg-white rounded-[30px] shadow-xl p-8">

                <div className="flex justify-center">

                    <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center">

                        <GraduationCap className="text-white"/>

                    </div>

                </div>

                <h1 className="text-4xl font-bold text-center mt-6">

                    Forgot Password

                </h1>

                <p className="text-gray-500 text-center mt-2">

                    Enter your email to receive a password reset link.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-8"
                >

                    <label className="font-medium">

                        Email Address

                    </label>

                    <div className="mt-2 h-14 bg-slate-100 rounded-xl flex items-center px-4">

                        <Mail className="text-gray-400"/>

                        <input

                            type="email"

                            value={email}

                            onChange={(e)=>setEmail(e.target.value)}

                            className="ml-3 flex-1 bg-transparent outline-none"

                            placeholder="student@university.edu"

                        />

                    </div>

                    {

                        error && (

                            <p className="text-red-500 mt-3">

                                {error}

                            </p>

                        )

                    }

                    {

                        success && (

                            <p className="text-green-600 mt-3">

                                {success}

                            </p>

                        )

                    }

                    <button

                        type="submit"

                        disabled={loading}

                        className="

                            w-full

                            mt-8

                            h-14

                            rounded-xl

                            bg-indigo-600

                            text-white

                            font-semibold

                            flex

                            justify-center

                            items-center

                            gap-2

                            hover:bg-indigo-700

                        "

                    >

                        {

                            loading

                            ?

                            "Sending..."

                            :

                            "Send Reset Link"

                        }

                        <ArrowRight size={20}/>

                    </button>

                </form>

                <Link

                    to="/login"

                    className="

                        mt-8

                        flex

                        justify-center

                        items-center

                        gap-2

                        text-indigo-600

                        font-semibold

                    "

                >

                    <ArrowLeft size={18}/>

                    Back to Login

                </Link>

            </div>

        </div>

    );

}

export default ForgotPasswordPage;