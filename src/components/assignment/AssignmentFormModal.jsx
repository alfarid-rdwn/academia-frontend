import { useEffect, useState } from "react";
import {
    X,
    Save,
    ClipboardList,
} from "lucide-react";

import api from "../../services/api";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

function AssignmentFormModal({

    open,
    onClose,
    onSuccess,
    assignment,
    courses = [],

}) {

    const isEditing = Boolean(assignment);

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        course_id: "",
        title: "",
        description: "",
        due_date: "",
        status: "Pending",

    });

    useEffect(() => {

        if (!open) return;

        if (assignment) {

            setFormData({

                course_id: assignment.course_id ?? "",

                title: assignment.title ?? "",

                description: assignment.description ?? "",

                due_date: assignment.due_date
                    ? assignment.due_date.substring(0, 16)
                    : "",

                status: assignment.status ?? "Pending",

            });

        } else {

            setFormData({

                course_id: "",
                title: "",
                description: "",
                due_date: "",
                status: "Pending",

            });

        }

    }, [assignment, open]);

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setLoading(true);

            const payload = {

                ...formData,

                course_id: Number(formData.course_id),

            };

            if (isEditing) {

                await api.put(

                    `/assignments/${assignment.id}`,

                    payload

                );

            } else {

                payload.status = "Pending";

                await api.post(

                    "/assignments",

                    payload

                );

            }

            await Swal.fire({

                icon: "success",

                title: isEditing
                    ? "Assignment Updated"
                    : "Assignment Created",

                timer: 1500,

                showConfirmButton: false,

            });

            onSuccess?.();

            onClose?.();

        }

        catch (error) {

            console.error(error);

            Swal.fire({

                icon: "error",

                title: "Failed",

                text:
                    error.response?.data?.message ??
                    "Failed to save assignment.",

            });

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <AnimatePresence>

            {open && (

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
                            scale: .92,
                            y: 30,
                        }}

                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}

                        exit={{
                            opacity: 0,
                            scale: .92,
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

                                    <ClipboardList size={26} />

                                </div>

                                <div>

                                    <h2
                                        className="
                                            text-2xl
                                            font-bold
                                            text-slate-800
                                        "
                                    >

                                        {isEditing
                                            ? "Edit Assignment"
                                            : "New Assignment"}

                                    </h2>

                                    <p
                                        className="
                                            mt-1
                                            text-slate-500
                                        "
                                    >

                                        Fill in the assignment information.

                                    </p>

                                </div>

                            </div>

                            <button

                                type="button"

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

                                <label
                                    className="
                                        block
                                        mb-2
                                        font-semibold
                                        text-slate-700
                                    "
                                >

                                    Course

                                </label>

                                <select

                                    value={formData.course_id}

                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            course_id: Number(e.target.value),
                                        }))
                                    }

                                    required

                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        px-5
                                        py-3.5
                                        outline-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "

                                >

                                    <option
                                        value=""
                                        disabled
                                    >
                                        Select Course
                                    </option>

                                    {courses.map((course) => (

                                        <option
                                            key={course.id}
                                            value={course.id}
                                        >

                                            {course.course_code}
                                            {" — "}
                                            {course.course_name}

                                        </option>

                                    ))}

                                </select>

                            </div>

                            {/* Title */}

                            <div>

                                <label
                                    className="
                                        block
                                        mb-2
                                        font-semibold
                                        text-slate-700
                                    "
                                >

                                    Assignment Title

                                </label>

                                <input

                                    type="text"

                                    required

                                    value={formData.title}

                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            title: e.target.value,
                                        }))
                                    }

                                    placeholder="Example: Database Final Project"

                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        px-5
                                        py-3.5
                                        outline-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "

                                />

                            </div>

                            {/* Description */}

                            <div>

                                <label
                                    className="
                                        block
                                        mb-2
                                        font-semibold
                                        text-slate-700
                                    "
                                >

                                    Description

                                </label>

                                <textarea

                                    rows={5}

                                    value={formData.description}

                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            description: e.target.value,
                                        }))
                                    }

                                    placeholder="Write assignment details..."

                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-slate-200
                                        bg-slate-50
                                        px-5
                                        py-3.5
                                        outline-none
                                        resize-none
                                        transition
                                        focus:border-indigo-500
                                        focus:ring-4
                                        focus:ring-indigo-100
                                    "

                                />

                            </div>

                                                        {/* Due Date & Status */}

                                                        <div className="grid md:grid-cols-2 gap-6">

{/* Due Date */}

<div>

    <label
        className="
            block
            mb-2
            font-semibold
            text-slate-700
        "
    >

        Due Date

    </label>

    <input

        type="datetime-local"

        required

        value={formData.due_date}

        onChange={(e) =>
            setFormData((prev) => ({
                ...prev,
                due_date: e.target.value,
            }))
        }

        className="
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            px-5
            py-3.5
            outline-none
            transition
            focus:border-indigo-500
            focus:ring-4
            focus:ring-indigo-100
        "

    />

</div>

{/* Status (Only Edit Mode) */}

{isEditing && (

    <div>

        <label
            className="
                block
                mb-2
                font-semibold
                text-slate-700
            "
        >

            Status

        </label>

        <select

            value={formData.status}

            onChange={(e) =>
                setFormData((prev) => ({
                    ...prev,
                    status: e.target.value,
                }))
            }

            className="
                w-full
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                px-5
                py-3.5
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
            "

        >

            <option value="Pending">
                Pending
            </option>

            <option value="Completed">
                Completed
            </option>

        </select>

    </div>

)}

</div>

{/* Footer */}

<div
className="
    flex
    justify-end
    gap-4
    pt-6
    border-t
    border-slate-200
"
>

<button

    type="button"

    onClick={onClose}

    disabled={loading}

    className="
        px-7
        py-3
        rounded-2xl
        border
        border-slate-300
        font-semibold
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
        px-7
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
        disabled:cursor-not-allowed
    "

>

    <Save size={18} />

    {loading
        ? "Saving..."
        : isEditing
            ? "Update Assignment"
            : "Create Assignment"}

</button>

</div>

</form>

</motion.div>

</motion.div>

)}

</AnimatePresence>

);

}

export default AssignmentFormModal;