import { Camera, UserRound } from "lucide-react";
import { motion } from "framer-motion";

function AvatarCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .45 }}
            className="
                bg-white
                rounded-3xl
                shadow-sm
                border
                border-slate-200
                p-8
            "
        >
            <div className="flex flex-col items-center">

                <div
                    className="
                        w-32
                        h-32
                        rounded-full
                        bg-gradient-to-br
                        from-indigo-600
                        via-violet-600
                        to-purple-600
                        flex
                        items-center
                        justify-center
                        shadow-lg
                    "
                >
                    <UserRound
                        size={58}
                        className="text-white"
                    />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-slate-800">
                    Ridwan
                </h2>

                <p className="text-slate-500 mt-1">
                    Computer Science Student
                </p>

                <p className="text-slate-400 text-sm mt-2">
                    ridwan@student.com
                </p>

                <button
                    className="
                        mt-8
                        inline-flex
                        items-center
                        gap-2
                        px-5
                        py-3
                        rounded-2xl
                        bg-indigo-600
                        text-white
                        hover:bg-indigo-700
                        transition
                    "
                >
                    <Camera size={18} />

                    Change Photo
                </button>

            </div>
        </motion.div>
    );
}

export default AvatarCard;