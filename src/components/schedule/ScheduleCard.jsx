import {
    BookOpen,
    CalendarDays,
    Clock3,
    MapPin,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import { motion } from "framer-motion";

function ScheduleCard({
    schedule,
    user,
    onView,
    onEdit,
    onDelete,
}) {

    const dayColor = {
        Monday: "bg-blue-100 text-blue-700",
        Tuesday: "bg-indigo-100 text-indigo-700",
        Wednesday: "bg-violet-100 text-violet-700",
        Thursday: "bg-purple-100 text-purple-700",
        Friday: "bg-emerald-100 text-emerald-700",
        Saturday: "bg-amber-100 text-amber-700",
        Sunday: "bg-rose-100 text-rose-700",
    };

    return (

        <motion.div

            layout

            whileHover={{
                y: -6,
                scale: 1.01,
            }}

            transition={{
                duration: .25,
            }}

            className="
                bg-white
                rounded-3xl
                border
                border-slate-200
                shadow-sm
                hover:shadow-xl
                hover:border-indigo-300
                transition-all
                p-7
            "

        >

            {/* Header */}

            <div className="flex justify-between items-start">

                <div>

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-slate-500
                        "
                    >

                        <BookOpen size={16} />

                        {schedule.course?.course_code}

                    </div>

                    <h2
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            text-slate-800
                        "
                    >

                        {schedule.course?.course_name}

                    </h2>

                </div>

                <span
                    className={`
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        font-semibold
                        ${dayColor[schedule.day] || "bg-slate-100 text-slate-700"}
                    `}
                >

                    {schedule.day}

                </span>

            </div>

            {/* Information */}

            <div className="mt-7 space-y-4">

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <Clock3
                        size={18}
                        className="text-indigo-600"
                    />

                    <div>

                        <p
                            className="
                                text-xs
                                text-slate-400
                            "
                        >

                            Time

                        </p>

                        <h4
                            className="
                                font-semibold
                                text-slate-700
                            "
                        >

                            {schedule.start_time}
                            {" - "}
                            {schedule.end_time}

                        </h4>

                    </div>

                </div>

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <MapPin
                        size={18}
                        className="text-rose-500"
                    />

                    <div>

                        <p
                            className="
                                text-xs
                                text-slate-400
                            "
                        >

                            Room

                        </p>

                        <h4
                            className="
                                font-semibold
                                text-slate-700
                            "
                        >

                            {schedule.room}

                        </h4>

                    </div>

                </div>

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <CalendarDays
                        size={18}
                        className="text-emerald-600"
                    />

                    <div>

                        <p
                            className="
                                text-xs
                                text-slate-400
                            "
                        >

                            Lecturer

                        </p>

                        <h4
                            className="
                                font-semibold
                                text-slate-700
                            "
                        >

                            {schedule.course?.lecturer}

                        </h4>

                    </div>

                </div>

            </div>

            {/* Footer */}

            <div
                className="
                    mt-7
                    pt-6
                    border-t
                    flex
                    justify-between
                    items-center
                "
            >

                <div className="flex gap-3">

                    {/* View */}

                    <button

                        onClick={() => onView?.(schedule)}

                        className="
                            w-11
                            h-11
                            rounded-xl
                            bg-slate-100
                            hover:bg-indigo-100
                            hover:text-indigo-600
                            transition
                            flex
                            items-center
                            justify-center
                        "

                    >

                        <Eye size={18} />

                    </button>

                    {/* Lecturer/Admin */}

                    {(user?.role === "lecturer" ||

                        user?.role === "admin") && (

                        <>

                            <button

                                onClick={() => onEdit?.(schedule)}

                                className="
                                    w-11
                                    h-11
                                    rounded-xl
                                    bg-slate-100
                                    hover:bg-yellow-100
                                    hover:text-yellow-600
                                    transition
                                    flex
                                    items-center
                                    justify-center
                                "

                            >

                                <Pencil size={18} />

                            </button>

                            <button

                                onClick={() => onDelete?.(schedule)}

                                className="
                                    w-11
                                    h-11
                                    rounded-xl
                                    bg-slate-100
                                    hover:bg-red-100
                                    hover:text-red-600
                                    transition
                                    flex
                                    items-center
                                    justify-center
                                "

                            >

                                <Trash2 size={18} />

                            </button>

                        </>

                    )}

                </div>

                <div
                    className="
                        px-5
                        py-2
                        rounded-xl
                        bg-indigo-50
                        text-indigo-700
                        text-sm
                        font-semibold
                    "
                >

                    {schedule.course?.credits} Credits

                </div>

            </div>

        </motion.div>

    );

}

export default ScheduleCard;