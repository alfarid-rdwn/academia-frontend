import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    FileText,
} from "lucide-react";

function AssignmentDetailModal({

    open,
    assignment,
    onClose,

}) {

    if (!open || !assignment) return null;

    const date = new Date(assignment.due_date);

    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    const formattedTime = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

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
                    bg-black/40
                    backdrop-blur-sm
                    flex
                    items-center
                    justify-center
                    p-6
                "

            >

                <motion.div

                    initial={{
                        opacity: 0,
                        y: 30,
                        scale: .95,
                    }}

                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}

                    exit={{
                        opacity: 0,
                        y: 30,
                        scale: .95,
                    }}

                    className="
                        w-full
                        max-w-2xl
                        bg-white
                        rounded-3xl
                        shadow-2xl
                        p-8
                    "

                >

                    <div className="flex justify-between items-start">

                        <div>

                            <h2 className="text-3xl font-bold">

                                {assignment.title}

                            </h2>

                            <p className="text-slate-500 mt-2">

                                Assignment Details

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="
                                w-11
                                h-11
                                rounded-xl
                                hover:bg-slate-100
                                flex
                                items-center
                                justify-center
                            "

                        >

                            <X size={20}/>

                        </button>

                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-8">

                        <div className="rounded-2xl bg-slate-50 p-5">

                            <div className="flex items-center gap-3">

                                <BookOpen className="text-indigo-600"/>

                                <span className="font-semibold">

                                    Course

                                </span>

                            </div>

                            <p className="mt-3 text-slate-600">

                                {assignment.course?.course_name}

                            </p>

                        </div>

                        <div className="rounded-2xl bg-slate-50 p-5">

                            <div className="flex items-center gap-3">

                                <CalendarDays className="text-indigo-600"/>

                                <span className="font-semibold">

                                    Due Date

                                </span>

                            </div>

                            <p className="mt-3 text-slate-600">

                                {formattedDate}

                            </p>

                            <p className="text-slate-500">

                                {formattedTime}

                            </p>

                        </div>

                        <div className="rounded-2xl bg-slate-50 p-5">

                            <div className="flex items-center gap-3">

                                <CheckCircle2 className="text-indigo-600"/>

                                <span className="font-semibold">

                                    Status

                                </span>

                            </div>

                            <p className="mt-3 capitalize text-slate-600">

                                {assignment.status}

                            </p>

                        </div>

                    </div>

                    <div className="mt-8 rounded-2xl bg-slate-50 p-6">

                        <div className="flex items-center gap-3">

                            <FileText className="text-indigo-600"/>

                            <span className="font-semibold">

                                Description

                            </span>

                        </div>

                        <p className="mt-4 leading-8 text-slate-600">

                            {

                                assignment.description ||

                                "No description provided."

                            }

                        </p>

                    </div>

                    <div className="mt-8 flex justify-end">

                        <button

                            onClick={onClose}

                            className="
                                px-7
                                py-3
                                rounded-2xl
                                bg-indigo-600
                                hover:bg-indigo-700
                                text-white
                                font-semibold
                            "

                        >

                            Close

                        </button>

                    </div>

                </motion.div>

            </motion.div>

        </AnimatePresence>

    );

}

export default AssignmentDetailModal;