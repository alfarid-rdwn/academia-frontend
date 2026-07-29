import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    BookOpen,
    CalendarDays,
    Clock3,
    DoorOpen,
} from "lucide-react";
import toast from "react-hot-toast";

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
        if (schedule) {
            setForm({
                course_id: schedule.course_id ?? "",
                day: schedule.day ?? "Monday",
                start_time:
                    schedule.start_time?.substring(0, 5) ?? "",
                end_time:
                    schedule.end_time?.substring(0, 5) ?? "",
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
        const newErrors = {};

        if (!form.course_id)
            newErrors.course_id = "Course is required.";

        if (!form.day)
            newErrors.day = "Day is required.";

        if (!form.start_time)
            newErrors.start_time = "Start time is required.";

        if (!form.end_time)
            newErrors.end_time = "End time is required.";

        if (
            form.start_time &&
            form.end_time &&
            form.end_time <= form.start_time
        ) {
            newErrors.end_time =
                "End time must be after start time.";
        }

        if (!form.room.trim())
            newErrors.room = "Room is required.";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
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

            toast.success(
                isEdit
                    ? "Schedule updated successfully."
                    : "Schedule created successfully."
            );

            onSuccess?.();
            onClose?.();
        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ??
                    "Failed to save schedule."
            );
        } finally {
            setLoading(false);
        }
    }

    if (!open) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="
                    fixed
                    inset-0
                    z-50
                    bg-black/40
                    backdrop-blur-sm
                    flex
                    items-center
                    justify-center
                    p-6
                "
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{
                        scale: 0.95,
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        scale: 1,
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        scale: 0.95,
                        opacity: 0,
                        y: 20,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                    className="
                        w-full
                        max-w-2xl
                        rounded-3xl
                        bg-white
                        shadow-2xl
                        overflow-hidden
                    "
                >
                    {/* Header */}

                    <div
                        className="
                            flex
                            justify-between
                            items-center
                            px-8
                            py-6
                            border-b
                        "
                    >
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                {isEdit
                                    ? "Edit Schedule"
                                    : "Add Schedule"}
                            </h2>

                            <p className="mt-1 text-slate-500">
                                {isEdit
                                    ? "Update class schedule."
                                    : "Create new class schedule."}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                w-10
                                h-10
                                rounded-xl
                                hover:bg-slate-100
                                flex
                                items-center
                                justify-center
                            "
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Body */}

                    <div className="p-8 space-y-6">

                                        {/* Course */}

                                        <div>

<label className="block mb-2 font-semibold text-slate-700">

    <div className="flex items-center gap-2">

        <BookOpen size={18} />

        Course

    </div>

</label>

<select

    name="course_id"

    value={form.course_id}

    onChange={handleChange}

    className="
        w-full
        rounded-2xl
        border
        border-slate-300
        px-4
        py-3
        bg-white
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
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

{errors.course_id && (

    <p className="mt-2 text-sm text-red-500">

        {errors.course_id}

    </p>

)}

</div>

{/* Day */}

<div>

<label className="block mb-2 font-semibold text-slate-700">

    <div className="flex items-center gap-2">

        <CalendarDays size={18} />

        Day

    </div>

</label>

<select

    name="day"

    value={form.day}

    onChange={handleChange}

    className="
        w-full
        rounded-2xl
        border
        border-slate-300
        px-4
        py-3
        bg-white
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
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

{/* Time */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<div>

    <label className="block mb-2 font-semibold text-slate-700">

        <div className="flex items-center gap-2">

            <Clock3 size={18} />

            Start Time

        </div>

    </label>

    <input

        type="time"

        name="start_time"

        value={form.start_time}

        onChange={handleChange}

        className="
            w-full
            rounded-2xl
            border
            border-slate-300
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
        "

    />

    {errors.start_time && (

        <p className="mt-2 text-sm text-red-500">

            {errors.start_time}

        </p>

    )}

</div>

<div>

    <label className="block mb-2 font-semibold text-slate-700">

        <div className="flex items-center gap-2">

            <Clock3 size={18} />

            End Time

        </div>

    </label>

    <input

        type="time"

        name="end_time"

        value={form.end_time}

        onChange={handleChange}

        className="
            w-full
            rounded-2xl
            border
            border-slate-300
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
        "

    />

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

    <div className="flex items-center gap-2">

        <DoorOpen size={18} />

        Room

    </div>

</label>

<input

    type="text"

    name="room"

    value={form.room}

    onChange={handleChange}

    placeholder="Example: Lab A203"

    className="
        w-full
        rounded-2xl
        border
        border-slate-300
        px-4
        py-3
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
    "

/>

{errors.room && (

    <p className="mt-2 text-sm text-red-500">

        {errors.room}

    </p>

)}

</div>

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
                                px-8
                                py-3
                                rounded-2xl
                                bg-indigo-600
                                hover:bg-indigo-700
                                text-white
                                font-semibold
                                transition
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                min-w-[180px]
                            "
                        >

                            {loading
                                ? "Saving..."
                                : isEdit
                                    ? "Update Schedule"
                                    : "Create Schedule"}

                        </button>

                    </div>

                </motion.form>

            </motion.div>

        </AnimatePresence>

    );

}

export default ScheduleFormModal;