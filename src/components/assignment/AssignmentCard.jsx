import {
    CalendarDays,
    BookOpen,
    Eye,
    Pencil,
    Upload,
    CheckCircle2,
    Trash2,
} from "lucide-react";

import { motion } from "framer-motion";

function AssignmentCard({
    assignment,
    user,
    onView,
    onEdit,
    onDelete,
    onSubmit,
}) {

    const statusConfig = {
        pending: {
            label: "Pending",
            className:
                "bg-amber-100 text-amber-700",
        },

        submitted: {
            label: "Submitted",
            className:
                "bg-blue-100 text-blue-700",
        },

        completed: {
            label: "Completed",
            className:
                "bg-emerald-100 text-emerald-700",
        },
    };

    const key =
        assignment.status?.toLowerCase() ??
        "pending";

    const status =
        statusConfig[key] ??
        statusConfig.pending;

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

                        {assignment.course?.course_name}

                    </div>

                    <h2
                        className="
                            mt-3
                            text-2xl
                            font-bold
                            text-slate-800
                        "
                    >

                        {assignment.title}

                    </h2>

                </div>

                <span
                    className={`
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        font-semibold
                        ${status.className}
                    `}
                >

                    {status.label}

                </span>

            </div>

            {/* Description */}

            <p
                className="
                    mt-5
                    text-slate-500
                    leading-7
                    line-clamp-3
                    min-h-[72px]
                "
            >

                {assignment.description ||
                    "No description provided."}

            </p>

            {/* Info */}

            <div
                className="
                    mt-6
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    bg-slate-50
                    px-5
                    py-4
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <CalendarDays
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

                            Due Date

                        </p>

                        <h4
                            className="
                                font-semibold
                                text-slate-700
                            "
                        >

                            {assignment.due_date}

                        </h4>

                    </div>

                </div>

            </div>

            {/* Footer */}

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
            onClick={() => onView?.(assignment)}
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
            <Eye size={18}/>
        </button>

        {/* Lecturer / Admin */}

        {(user?.role === "lecturer" || user?.role === "admin") && (
            <>
                <button
                    onClick={() => onEdit?.(assignment)}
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
                    <Pencil size={18}/>
                </button>

                <button
                    onClick={() => onDelete?.(assignment)}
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
                    <Trash2 size={18}/>
                </button>
            </>
        )}

    </div>

    {/* Student */}

    {user?.role === "student" && (

        key === "completed"

        ? (

            <div
                className="
                    flex
                    items-center
                    gap-2
                    px-5
                    py-3
                    rounded-2xl
                    bg-emerald-100
                    text-emerald-700
                    font-semibold
                "
            >
                <CheckCircle2 size={18}/>
                Completed
            </div>

        )

        : (

            <button
                onClick={() => onSubmit?.(assignment)}
                className="
                    px-6
                    py-3
                    rounded-2xl
                    bg-indigo-600
                    hover:bg-indigo-700
                    text-white
                    font-semibold
                    flex
                    items-center
                    gap-2
                    transition
                "
            >
                <Upload size={18}/>
                Submit
            </button>

        )

    )}

</div>

        </motion.div>

    );

}

export default AssignmentCard;