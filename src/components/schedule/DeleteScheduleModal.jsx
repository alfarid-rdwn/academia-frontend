import { AnimatePresence, motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";

function DeleteScheduleModal({

    open,

    schedule,

    loading,

    onClose,

    onConfirm,

}) {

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
                    z-50
                    bg-black/40
                    flex
                    items-center
                    justify-center
                "

            >

                <motion.div

                    initial={{
                        scale: .9,
                        opacity: 0,
                    }}

                    animate={{
                        scale: 1,
                        opacity: 1,
                    }}

                    exit={{
                        scale: .9,
                        opacity: 0,
                    }}

                    className="
                        w-full
                        max-w-md
                        bg-white
                        rounded-3xl
                        shadow-2xl
                        overflow-hidden
                    "

                >

                    <div className="p-8 text-center">

                        <div
                            className="
                                w-20
                                h-20
                                rounded-full
                                bg-red-100
                                mx-auto
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <TriangleAlert
                                size={36}
                                className="text-red-600"
                            />

                        </div>

                        <h2
                            className="
                                mt-6
                                text-2xl
                                font-bold
                            "
                        >

                            Delete Schedule

                        </h2>

                        <p
                            className="
                                mt-3
                                text-slate-500
                                leading-7
                            "
                        >

                            Are you sure you want to delete

                            <span className="font-semibold">

                                {" "}
                                {schedule?.course?.course_name}

                            </span>

                            ?

                        </p>

                    </div>

                    <div
                        className="
                            flex
                            gap-4
                            p-6
                            border-t
                            bg-slate-50
                        "
                    >

                        <button

                            onClick={onClose}

                            disabled={loading}

                            className="
                                flex-1
                                h-12
                                rounded-xl
                                border
                                font-semibold
                            "

                        >

                            Cancel

                        </button>

                        <button

                            onClick={onConfirm}

                            disabled={loading}

                            className="
                                flex-1
                                h-12
                                rounded-xl
                                bg-red-600
                                hover:bg-red-700
                                text-white
                                font-semibold
                                transition
                            "

                        >

                            {

                                loading

                                    ? "Deleting..."

                                    : "Delete"

                            }

                        </button>

                    </div>

                </motion.div>

            </motion.div>

        </AnimatePresence>

    );

}

export default DeleteScheduleModal;