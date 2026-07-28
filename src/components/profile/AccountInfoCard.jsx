import {
    Mail,
    UserCheck,
    Calendar,
    ShieldCheck,
} from "lucide-react";

function AccountInfoCard() {

    const user =
        JSON.parse(localStorage.getItem("user")) || {};

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-sm
                border
                border-slate-200
                p-8
            "
        >

            <div className="mb-8">

                <h2 className="text-2xl font-bold text-slate-800">

                    Account Information

                </h2>

                <p className="text-slate-500 mt-1">

                    Basic information about your Academia account.

                </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

                <div className="flex items-start gap-4">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-xl
                            bg-indigo-100
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <Mail
                            className="text-indigo-600"
                            size={22}
                        />

                    </div>

                    <div>

                        <p className="text-sm text-slate-500">

                            Email

                        </p>

                        <h3 className="font-semibold text-slate-800">

                            {user.email}

                        </h3>

                    </div>

                </div>

                <div className="flex items-start gap-4">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-xl
                            bg-green-100
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <UserCheck
                            className="text-green-600"
                            size={22}
                        />

                    </div>

                    <div>

                        <p className="text-sm text-slate-500">

                            Role

                        </p>

                        <h3 className="font-semibold capitalize">

                            {user.role}

                        </h3>

                    </div>

                </div>

                <div className="flex items-start gap-4">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-xl
                            bg-orange-100
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <Calendar
                            className="text-orange-600"
                            size={22}
                        />

                    </div>

                    <div>

                        <p className="text-sm text-slate-500">

                            Joined

                        </p>

                        <h3 className="font-semibold">

                            2025

                        </h3>

                    </div>

                </div>

                <div className="flex items-start gap-4">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-xl
                            bg-purple-100
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <ShieldCheck
                            className="text-purple-600"
                            size={22}
                        />

                    </div>

                    <div>

                        <p className="text-sm text-slate-500">

                            Account Status

                        </p>

                        <span
                            className="
                                inline-flex
                                mt-1
                                px-3
                                py-1
                                rounded-full
                                bg-green-100
                                text-green-700
                                text-sm
                                font-medium
                            "
                        >

                            Active

                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AccountInfoCard;