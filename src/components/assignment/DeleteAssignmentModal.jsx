import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X } from "lucide-react";

function DeleteAssignmentModal({
    open,
    assignment,
    onClose,
    onConfirm,
    loading = false,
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
                        scale: .9,
                        y: 20,
                    }}

                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}

                    exit={{
                        opacity: 0,
                        scale: .9,
                        y: 20,
                    }}

                    transition={{
                        duration: .2,
                    }}

                    className="
                        w-full
                        max-w-md
                        bg-white
                        rounded-3xl
                        shadow-2xl
                        p-8
                    "

                >

                    <div className="flex justify-between items-start">

                        <div
                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-red-100
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <Trash2
                                size={28}
                                className="text-red-600"
                            />

                        </div>

                        <button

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

                            <X size={18}/>

                        </button>

                    </div>

                    <h2 className="mt-6 text-2xl font-bold">

                        Delete Assignment

                    </h2>

                    <p className="mt-3 text-slate-500 leading-7">

                        Are you sure you want to delete

                        <span className="font-semibold text-slate-700">

                            {" "}
                            "{assignment?.title}"

                        </span>

                        ?

                        <br /><br />

                        This action cannot be undone.

                    </p>

                    <div className="mt-8 flex gap-4">

                        <button

                            onClick={onClose}

                            className="
                                flex-1
                                h-12
                                rounded-2xl
                                border
                                border-slate-300
                                hover:bg-slate-50
                                font-medium
                            "

                        >

                            Cancel

                        </button>

                        <button

                            disabled={loading}

                            onClick={onConfirm}

                            className="
                                flex-1
                                h-12
                                rounded-2xl
                                bg-red-600
                                hover:bg-red-700
                                disabled:opacity-60
                                text-white
                                font-semibold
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

export default DeleteAssignmentModal;