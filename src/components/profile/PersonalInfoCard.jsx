import { motion } from "framer-motion";
import {
    UserRound,
    Mail,
    GraduationCap,
    ShieldCheck,
    Save,
} from "lucide-react";

function PersonalInfoCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="
                bg-white
                rounded-3xl
                border
                border-slate-200
                shadow-sm
                p-8
            "
        >
            <div className="flex items-center justify-between mb-8">

                <div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        Personal Information
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Manage your academic profile information.
                    </p>

                </div>

                <div
                    className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-indigo-100
                        flex
                        items-center
                        justify-center
                    "
                >
                    <UserRound
                        className="text-indigo-600"
                        size={24}
                    />
                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                    <label className="text-sm font-medium text-slate-600">
                        Full Name
                    </label>

                    <div className="relative mt-2">

                        <UserRound
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="text"
                            defaultValue="Alfarid Ridwan"
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                pl-12
                                pr-4
                                py-4
                                outline-none
                                focus:border-indigo-500
                                focus:ring-2
                                focus:ring-indigo-200
                                transition
                            "
                        />

                    </div>

                </div>

                <div>

                    <label className="text-sm font-medium text-slate-600">
                        Email Address
                    </label>

                    <div className="relative mt-2">

                        <Mail
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="email"
                            defaultValue="alfarid@example.com"
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                pl-12
                                pr-4
                                py-4
                                outline-none
                                focus:border-indigo-500
                                focus:ring-2
                                focus:ring-indigo-200
                                transition
                            "
                        />

                    </div>

                </div>

                <div>

                    <label className="text-sm font-medium text-slate-600">
                        Student ID
                    </label>

                    <div className="relative mt-2">

                        <GraduationCap
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="text"
                            defaultValue="23051204012"
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                pl-12
                                pr-4
                                py-4
                                outline-none
                                focus:border-indigo-500
                                focus:ring-2
                                focus:ring-indigo-200
                                transition
                            "
                        />

                    </div>

                </div>

                <div>

                    <label className="text-sm font-medium text-slate-600">
                        Study Program
                    </label>

                    <div className="relative mt-2">

                        <GraduationCap
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="text"
                            defaultValue="Computer Science"
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                pl-12
                                pr-4
                                py-4
                                outline-none
                                focus:border-indigo-500
                                focus:ring-2
                                focus:ring-indigo-200
                                transition
                            "
                        />

                    </div>

                </div>

                <div className="md:col-span-2">

                    <label className="text-sm font-medium text-slate-600">
                        Role
                    </label>

                    <div className="relative mt-2">

                        <ShieldCheck
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="text"
                            value="Student"
                            disabled
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                bg-slate-100
                                text-slate-500
                                pl-12
                                pr-4
                                py-4
                                cursor-not-allowed
                            "
                        />

                    </div>

                </div>

            </div>

            <div className="flex justify-end mt-10">

                <button
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-2xl
                        bg-gradient-to-r
                        from-indigo-600
                        to-violet-600
                        px-8
                        py-4
                        text-white
                        font-semibold
                        shadow-lg
                        shadow-indigo-500/25
                        hover:scale-105
                        transition
                    "
                >
                    <Save size={18} />

                    Save Changes
                </button>

            </div>

        </motion.div>
    );
}

export default PersonalInfoCard;