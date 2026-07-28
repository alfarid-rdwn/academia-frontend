import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    LogOut,
    GraduationCap,
    ChevronRight,
    UserRound,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { logout } from "../../services/authService";

function Sidebar() {

    const navigate = useNavigate();

    const menu = [
        {
            name: "Dashboard",
            icon: LayoutDashboard,
            path: "/dashboard",
        },
        {
            name: "Schedule",
            icon: CalendarDays,
            path: "/schedule",
        },
        {
            name: "Assignments",
            icon: ClipboardList,
            path: "/assignments",
        },
        {
            name: "Profile",
            icon: UserRound,
            path: "/profile",
        },

    ];


    const handleLogout = async () => {

        try {
    
            await logout();
    
            navigate("/login", { replace: true });
    
        } catch (error) {
    
            console.error(error);
    
            localStorage.removeItem("token");
            localStorage.removeItem("user");
    
            navigate("/login", { replace: true });
    
        }
    
    };

    return (

        <aside
            className="
                w-72
                min-h-screen
                bg-white
                border-r
                border-slate-200
                flex
                flex-col
                sticky
                top-0
            "
        >

            {/* Logo */}

            <motion.div

                initial={{ opacity: 0, y: -20 }}

                animate={{ opacity: 1, y: 0 }}

                transition={{ duration: .5 }}

                className="px-8 pt-8 pb-10"

            >

                <div className="flex items-center gap-4">

                    <div
                        className="
                            w-14
                            h-14
                            rounded-2xl
                            bg-gradient-to-br
                            from-indigo-600
                            via-violet-600
                            to-purple-600
                            flex
                            justify-center
                            items-center
                            shadow-lg
                            shadow-indigo-500/30
                        "
                    >

                        <GraduationCap
                            className="text-white"
                            size={28}
                        />

                    </div>

                    <div>

                        <h1 className="text-3xl font-bold">

                            Academia

                        </h1>

                        <p className="text-gray-500 text-sm">

                            Student Portal

                        </p>

                    </div>

                </div>

            </motion.div>

            {/* Menu */}

            <nav className="flex-1 px-5">

                <div className="space-y-2">

                    {

                        menu.map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <motion.div

                                    key={item.path}

                                    initial={{
                                        opacity: 0,
                                        x: -30
                                    }}

                                    animate={{
                                        opacity: 1,
                                        x: 0
                                    }}

                                    transition={{
                                        delay: index * .08
                                    }}

                                >

                                    <NavLink to={item.path}>

                                        {

                                            ({ isActive }) => (

                                                <div className="relative">

                                                    {

                                                        isActive && (

                                                            <motion.div

                                                                layoutId="sidebar-active"

                                                                className="
                                                                    absolute
                                                                    inset-0
                                                                    rounded-2xl
                                                                    bg-indigo-600
                                                                    shadow-lg
                                                                    shadow-indigo-500/25
                                                                "

                                                                transition={{
                                                                    type: "spring",
                                                                    stiffness: 350,
                                                                    damping: 30,
                                                                }}

                                                            />

                                                        )

                                                    }

                                                    {

                                                        isActive && (

                                                            <motion.div

                                                                layoutId="left-indicator"

                                                                className="
                                                                    absolute
                                                                    left-0
                                                                    top-3
                                                                    bottom-3
                                                                    w-1
                                                                    rounded-full
                                                                    bg-white
                                                                "

                                                            />

                                                        )

                                                    }

                                                    <motion.div

                                                        whileHover={{
                                                            x: 6
                                                        }}

                                                        whileTap={{
                                                            scale: .98
                                                        }}

                                                        className={`
                                                            relative
                                                            z-10
                                                            flex
                                                            items-center
                                                            justify-between
                                                            px-5
                                                            py-4
                                                            rounded-2xl
                                                            transition-all

                                                            ${
                                                                isActive
                                                                    ? "text-white"
                                                                    : "text-slate-600 hover:bg-slate-100"
                                                            }
                                                        `}

                                                    >

                                                        <div className="flex items-center gap-4">

                                                            <motion.div

                                                                animate={{
                                                                    scale: isActive ? 1.1 : 1
                                                                }}

                                                            >

                                                                <Icon size={21} />

                                                            </motion.div>

                                                            <span className="font-medium">

                                                                {item.name}

                                                            </span>

                                                        </div>

                                                        <ChevronRight
                                                            size={18}
                                                            className={
                                                                isActive
                                                                    ? "opacity-100"
                                                                    : "opacity-0 group-hover:opacity-100"
                                                            }
                                                        />

                                                    </motion.div>

                                                </div>

                                            )

                                        }

                                    </NavLink>

                                </motion.div>

                            );

                        })

                    }

                </div>

            </nav>

            {/* User */}

            <div className="p-5 border-t border-slate-200">

                <div
                    className="
                        bg-slate-50
                        rounded-2xl
                        p-4
                    "
                >

                    <div className="flex items-center gap-3">

                        <div
                            className="
                                w-12
                                h-12
                                rounded-full
                                bg-indigo-600
                                text-white
                                flex
                                justify-center
                                items-center
                                font-bold
                            "
                        >

                            A

                        </div>

                        <div>

                            <h3 className="font-semibold">

                                Alfarid

                            </h3>

                            <p className="text-sm text-gray-500">

                                Computer Science

                            </p>

                        </div>

                    </div>

                    <button
    onClick={handleLogout}
    className="
        mt-5
        w-full
        flex
        items-center
        justify-center
        gap-2
        rounded-xl
        border
        border-red-200
        py-3
        text-red-600
        hover:bg-red-50
        transition
    "
>

    <LogOut size={18} />

    Logout

</button>

                </div>

            </div>

        </aside>

    );

}

export default Sidebar;