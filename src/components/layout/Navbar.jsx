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
import { useRef } from "react";

import api from "../../services/api";
import { getCurrentUser } from "../../services/userService";

function Navbar({ showSearch = true }) {

    const location = useLocation();

    const [user, setUser] = useState(null);

    const [notifications, setNotifications] = useState([]);

    const [showNotification, setShowNotification] = useState(false);

    const notificationRef = useRef(null);

    useEffect(() => {

        fetchUser();

        fetchNotifications();

        const interval = setInterval(() => {

            fetchNotifications();
    
        }, 10000);
    
        return () => clearInterval(interval);

    }, []);

    useEffect(() => {

        function handleClickOutside(event) {
    
            if (
    
                notificationRef.current &&
    
                !notificationRef.current.contains(event.target)
    
            ) {
    
                setShowNotification(false);
    
            }
    
        }
    
        document.addEventListener("mousedown", handleClickOutside);
    
        return () =>
    
            document.removeEventListener(
    
                "mousedown",
    
                handleClickOutside
    
            );
    
    }, []);

    async function fetchUser() {

        try {

            const data = await getCurrentUser();

            setUser(data);

        }

        catch (error) {

            console.error(error);

        }

    }

    async function fetchNotifications() {

        try {
    
            const response = await api.get("/notifications");
    
            setNotifications(
                Array.isArray(response.data?.notifications_for_this_user)
                    ? response.data.notifications_for_this_user
                    : []
            );
    
        } catch (error) {
    
            console.error("Failed to fetch notifications:", error);
    
            setNotifications([]);
    
        }
    
    }

    async function markAsRead(id) {

        try {

            await api.patch(`/notifications/${id}/read`);

            fetchNotifications();

        }

        catch (error) {

            console.error(error);

        }

    }

    async function markAllRead() {

        try {

            await api.patch("/notifications/read-all");

            fetchNotifications();

        }

        catch (error) {

            console.error(error);

        }

    }

    const unreadCount = (notifications || []).filter(
    notification => !notification.is_read
).length;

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
                                "
                            />

                        </div>

                    )}

                    {/* Notification */}

                    <div
    ref={notificationRef}
    className="relative"
>

                        <button

                            onClick={() => {
                                fetchNotifications();
                                setShowNotification(!showNotification);
                            }}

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
                                transition
                                flex
                                items-center
                                justify-center
                            "

                        >

                            <Bell size={20}/>

                            {

                                unreadCount > 0 && (

                                    <span
                                        className="
                                            absolute
                                            -top-1
                                            -right-1
                                            min-w-[20px]
                                            h-5
                                            rounded-full
                                            bg-red-500
                                            text-white
                                            text-xs
                                            flex
                                            items-center
                                            justify-center
                                            px-1
                                        "
                                    >

                                        {unreadCount}

                                    </span>

                                )

                            }

                        </button>

                        {

                            showNotification && (

                                <div
                                    className="
                                        absolute
                                        right-0
                                        mt-3
                                        w-96
                                        bg-white
                                        rounded-2xl
                                        shadow-2xl
                                        border
                                        border-slate-200
                                        overflow-hidden
                                        z-50
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            justify-between
                                            items-center
                                            px-5
                                            py-4
                                            border-b
                                        "
                                    >

                                        <h3 className="font-bold">

                                            Notifications

                                        </h3>

                                        {

                                            notifications.length > 0 && (

                                                <button

                                                    onClick={markAllRead}

                                                    className="
                                                        text-indigo-600
                                                        text-sm
                                                        hover:underline
                                                    "
                                                >

                                                    Mark all read

                                                </button>

                                            )

                                        }

                                    </div>

                                    <div
                                        className="
                                            max-h-96
                                            overflow-y-auto
                                        "
                                    >

                                        {

                                            notifications.length === 0

                                            ? (

                                                <div className="p-8 text-center text-slate-500">

                                                    No notifications

                                                </div>

                                            )

                                            : (

                                                notifications.map(notification => (

                                                    <div

                                                        key={notification.id}

                                                        onClick={() =>

                                                            !notification.is_read &&

                                                            markAsRead(notification.id)

                                                        }

                                                        className={`
                                                            p-5
                                                            border-b
                                                            cursor-pointer
                                                            hover:bg-slate-50
                                                            transition
                                                            ${!notification.is_read
                                                                ? "bg-indigo-50"
                                                                : ""
                                                            }
                                                        `}
                                                    >

                                                        <h4 className="font-semibold text-slate-800">

                                                            {notification.title}

                                                        </h4>

                                                        <p className="text-sm text-slate-500 mt-1">

                                                            {notification.message}

                                                        </p>

                                                        <p className="text-xs text-slate-400 mt-2">

                                                            {new Date(notification.created_at).toLocaleString()}

                                                        </p>

                                                    </div>

                                                ))

                                            )

                                        }

                                    </div>

                                </div>

                            )

                        }

                    </div>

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
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <Moon size={20}/>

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

                            <h3 className="font-semibold text-slate-800">

                                {user?.name || "Student"}

                            </h3>

                            <p className="text-sm text-slate-500 capitalize">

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

                            alt="avatar"

                            className="
                                w-14
                                h-14
                                rounded-full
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