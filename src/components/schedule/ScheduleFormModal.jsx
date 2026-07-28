import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    CalendarDays,
    Clock3,
    DoorOpen,
    BookOpen,
    Save,
} from "lucide-react";

import api from "../../services/api";

function ScheduleFormModal({
    open,
    onClose,
    onSuccess,
    schedule = null,
    courses = [],
}) {
    const isEdit = Boolean(schedule);

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const [form, setForm] = useState({
        course_id: "",
        day: "Monday",
        start_time: "",
        end_time: "",
        room: "",
    });

    useEffect(() => {
        if (!open) return;

        if (schedule) {
            setForm({
                course_id: schedule.course_id ?? "",
                day: schedule.day ?? "Monday",
                start_time: schedule.start_time?.slice(0, 5) ?? "",
                end_time: schedule.end_time?.slice(0, 5) ?? "",
                room: schedule.room ?? "",
            });
        } else {
            setForm({
                course_id: "",
                day: "Monday",
                start_time: "",
                end_time: "",
                room: "",
            });
        }

        setErrors({});
    }, [schedule, open]);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function validate() {
        const err = {};

        if (!form.course_id)
            err.course_id = "Course is required.";

        if (!form.day)
            err.day = "Day is required.";

        if (!form.start_time)
            err.start_time = "Start time is required.";

        if (!form.end_time)
            err.end_time = "End time is required.";

        if (
            form.start_time &&
            form.end_time &&
            form.end_time <= form.start_time
        ) {
            err.end_time = "End time must be after start time.";
        }

        if (!form.room.trim())
            err.room = "Room is required.";

        setErrors(err);

        return Object.keys(err).length === 0;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validate()) return;

        try {
            setLoading(true);

            if (isEdit) {
                await api.put(
                    `/schedules/${schedule.id}`,
                    form
                );
            } else {
                await api.post(
                    "/schedules",
                    form
                );
            }

            onSuccess?.();
            onClose?.();
        } catch (error) {
            console.error(error);
            alert("Failed to save schedule.");
        } finally {
            setLoading(false);
        }
    }

    if (!open) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="
                    fixed
                    inset-0
                    z-[999]
                    flex
                    items-center
                    justify-center
                    bg-black/40
                    backdrop-blur-sm
                    p-6
                "
            >
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.92,
                        y: 30,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.92,
                        y: 30,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 20,
                    }}
                    className="
                        w-full
                        max-w-3xl
                        max-h-[90vh]
                        overflow-y-auto
                        rounded-[32px]
                        bg-white
                        shadow-2xl
                    "
                >
                    {/* Header */}

                    <div
                        className="
                            flex
                            items-center
                            justify-between
                            px-8
                            py-6
                            border-b
                            border-slate-200
                            bg-slate-50
                        "
                    >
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
                                    text-indigo-600
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                <CalendarDays size={26} />
                            </div>

                            <div>
                                <h2
                                    className="
                                        text-2xl
                                        font-bold
                                        text-slate-800
                                    "
                                >
                                    {isEdit
                                        ? "Edit Schedule"
                                        : "New Schedule"}
                                </h2>

                                <p
                                    className="
                                        text-slate-500
                                        mt-1
                                    "
                                >
                                    Fill in the class schedule information.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="
                                w-11
                                h-11
                                rounded-2xl
                                flex
                                items-center
                                justify-center
                                hover:bg-slate-200
                                transition
                            "
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Body */}

                    <form
                        onSubmit={handleSubmit}
                        className="
                            p-8
                            space-y-6
                        "
                    >
                                                {/* Course */}

                                                <div>
                            <label className="block mb-2 font-semibold text-slate-700">
                                Course
                            </label>

                            <div className="relative">
                                <BookOpen
                                    size={18}
                                    className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                    "
                                />

                                <select
                                    name="course_id"
                                    value={form.course_id}
                                    onChange={handleChange}
                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        pl-12
                                        pr-5
                                        py-3.5
                                        outline-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "
                                >
                                    <option value="">
                                        Select Course
                                    </option>

                                    {courses.map((course) => (
                                        <option
                                            key={course.id}
                                            value={course.id}
                                        >
                                            {course.course_code} — {course.course_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {errors.course_id && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.course_id}
                                </p>
                            )}
                        </div>

                        {/* Day */}

                        <div>
                            <label className="block mb-2 font-semibold text-slate-700">
                                Day
                            </label>

                            <div className="relative">
                                <CalendarDays
                                    size={18}
                                    className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                    "
                                />

                                <select
                                    name="day"
                                    value={form.day}
                                    onChange={handleChange}
                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        pl-12
                                        pr-5
                                        py-3.5
                                        outline-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "
                                >
                                    {[
                                        "Monday",
                                        "Tuesday",
                                        "Wednesday",
                                        "Thursday",
                                        "Friday",
                                        "Saturday",
                                        "Sunday",
                                    ].map((day) => (
                                        <option
                                            key={day}
                                            value={day}
                                        >
                                            {day}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {errors.day && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.day}
                                </p>
                            )}
                        </div>

                        {/* Time */}

                        <div className="grid md:grid-cols-2 gap-6">

                            <div>
                                <label className="block mb-2 font-semibold text-slate-700">
                                    Start Time
                                </label>

                                <div className="relative">
                                    <Clock3
                                        size={18}
                                        className="
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-slate-400
                                        "
                                    />

                                    <input
                                        type="time"
                                        name="start_time"
                                        value={form.start_time}
                                        onChange={handleChange}
                                        className="
                                            w-full
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-slate-50
                                            pl-12
                                            pr-5
                                            py-3.5
                                            outline-none
                                            transition
                                            focus:border-indigo-500
                                            focus:ring-4
                                            focus:ring-indigo-100
                                        "
                                    />
                                </div>

                                {errors.start_time && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.start_time}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block mb-2 font-semibold text-slate-700">
                                    End Time
                                </label>

                                <div className="relative">
                                    <Clock3
                                        size={18}
                                        className="
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-slate-400
                                        "
                                    />

                                    <input
                                        type="time"
                                        name="end_time"
                                        value={form.end_time}
                                        onChange={handleChange}
                                        className="
                                            w-full
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-slate-50
                                            pl-12
                                            pr-5
                                            py-3.5
                                            outline-none
                                            transition
                                            focus:border-indigo-500
                                            focus:ring-4
                                            focus:ring-indigo-100
                                        "
                                    />
                                </div>

                                {errors.end_time && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.end_time}
                                    </p>
                                )}
                            </div>

                        </div>

                        {/* Room */}

                        <div>
                            <label className="block mb-2 font-semibold text-slate-700">
                                Room
                            </label>

                            <div className="relative">
                                <DoorOpen
                                    size={18}
                                    className="
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                    "
                                />

                                <input
                                    type="text"
                                    name="room"
                                    value={form.room}
                                    onChange={handleChange}
                                    placeholder="Example: Lab A-203"
                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        pl-12
                                        pr-5
                                        py-3.5
                                        outline-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "
                                />
                            </div>

                            {errors.room && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.room}
                                </p>
                            )}
                        </div>

                                            {/* Footer */}

                    <div
                        className="
                            flex
                            justify-end
                            gap-4
                            px-8
                            py-6
                            border-t
                            border-slate-200
                            bg-slate-50
                        "
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="
                                px-6
                                py-3
                                rounded-2xl
                                border
                                border-slate-300
                                bg-white
                                font-semibold
                                text-slate-700
                                hover:bg-slate-100
                                transition
                                disabled:opacity-50
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                flex
                                items-center
                                gap-2
                                px-8
                                py-3
                                rounded-2xl
                                bg-gradient-to-r
                                from-indigo-600
                                to-violet-600
                                text-white
                                font-semibold
                                shadow-lg
                                hover:shadow-xl
                                hover:scale-[1.02]
                                transition-all
                                disabled:opacity-50
                                disabled:hover:scale-100
                                min-w-[190px]
                            "
                        >
                            <Save size={18} />

                            {loading
                                ? "Saving..."
                                : isEdit
                                    ? "Update Schedule"
                                    : "Create Schedule"}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    </AnimatePresence>
);

}

export default ScheduleFormModal;