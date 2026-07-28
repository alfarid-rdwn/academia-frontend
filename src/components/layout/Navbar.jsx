import {
    Search,
    Bell,
    Moon,
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    User,
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/userService";

function Navbar({ showSearch = true }) {

    const location = useLocation();

    const [user, setUser] = useState(null);

useEffect(() => {

    fetchUser();

}, []);

const fetchUser = async () => {

    try {

        const data = await getCurrentUser();

        setUser(data);

    } catch (error) {

        console.error(error);

    }

};

    const pages = {

        "/dashboard": {
            title: "Dashboard",
            subtitle: "Welcome back! Here's your academic overview.",
            icon: LayoutDashboard,
        },

        "/schedule": {
            title: "Schedule",
            subtitle: "Manage your weekly classes and stay organized.",
            icon: CalendarDays,
        },

        "/assignments": {
            title: "Assignments",
            subtitle: "Track deadlines and submit your coursework.",
            icon: ClipboardList,
        },

        "/profile": {
            title: "Profile",
            subtitle: "Manage your account and personal information.",
            icon: User,
        },

    };

    const current = pages[location.pathname] || {

        title: "Academia",

        subtitle: "Student Portal",

        icon: LayoutDashboard,

    };

    const Icon = current.icon;

    return (

        <header
            className="
                bg-[#F7F8FF]
                px-9
                pt-8
                pb-7
            "
        >

            <div
                className="
                    flex
                    justify-between
                    items-start
                "
            >

                {/* Left */}

                <div>

                    <div
                        className="
                            flex
                            items-center
                            gap-4
                        "
                    >

                        <div
                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-indigo-100
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <Icon
                                size={28}
                                className="text-indigo-600"
                            />

                        </div>

                        <div>

                            <h1
                                className="
                                    text-4xl
                                    font-bold
                                    text-slate-900
                                "
                            >

                                {current.title}

                            </h1>

                            <p
                                className="
                                    mt-1
                                    text-gray-500
                                "
                            >

                                {current.subtitle}

                            </p>

                        </div>

                    </div>

                </div>

                {/* Right */}

                <div
                    className="
                        flex
                        items-center
                        gap-5
                    "
                >

                    {showSearch && (

                        <div
                            className="
                                flex
                                items-center
                                gap-3
                                w-[420px]
                                h-14
                                px-5
                                rounded-2xl
                                bg-white
                                shadow-sm
                                border
                                border-slate-200
                                transition-all
                                duration-300
                                focus-within:ring-4
                                focus-within:ring-indigo-100
                                focus-within:border-indigo-500
                            "
                        >

                            <Search
                                size={20}
                                className="text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search..."
                                className="
                                    flex-1
                                    bg-transparent
                                    outline-none
                                    text-slate-700
                                    placeholder:text-slate-400
                                "
                            />

                        </div>

                    )}

                    {/* Notification */}

                    <button
                        className="
                            relative
                            w-12
                            h-12
                            rounded-xl
                            bg-white
                            border
                            border-slate-200
                            shadow-sm
                            hover:shadow-md
                            transition-all
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <Bell size={20} />

                        <span
                            className="
                                absolute
                                top-2
                                right-2
                                w-2.5
                                h-2.5
                                rounded-full
                                bg-red-500
                            "
                        />

                    </button>

                    {/* Dark Mode */}

                    <button
                        className="
                            w-12
                            h-12
                            rounded-xl
                            bg-white
                            border
                            border-slate-200
                            shadow-sm
                            hover:shadow-md
                            transition-all
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <Moon size={20} />

                    </button>

                    {/* Profile */}

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <div className="text-right">

                            <h3
                                className="
                                    font-semibold
                                    text-slate-800
                                "
                            >

                                {user?.name || "Student"}

                            </h3>

                            <p
                                className="
                                    text-sm
                                    text-slate-500
                                    capitalize
                                "
                            >

                                {user?.role || "Student"}

                            </p>

                        </div>

                        <img
                            src={
                                user?.avatar ||
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                    user?.name || "Student"
                                )}&background=4f46e5&color=fff`
                            }
                            alt="Avatar"
                            className="
                                w-14
                                h-14
                                rounded-full
                                object-cover
                                ring-4
                                ring-white
                                shadow-md
                            "
                        />

                    </div>

                </div>

            </div>

        </header>

    );

}

export default Navbar;