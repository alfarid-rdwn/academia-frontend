import { motion } from "framer-motion";
import {
    ShieldCheck,
    Lock,
    KeyRound,
    Save,
} from "lucide-react";

function SecurityCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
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
                        Account Security
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Update your password to keep your account secure.
                    </p>

                </div>

                <div
                    className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-emerald-100
                        flex
                        items-center
                        justify-center
                    "
                >
                    <ShieldCheck
                        size={24}
                        className="text-emerald-600"
                    />
                </div>

            </div>

            <div className="space-y-6">

                <div>

                    <label className="text-sm font-medium text-slate-600">
                        Current Password
                    </label>

                    <div className="relative mt-2">

                        <Lock
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input
                            type="password"
                            placeholder="Enter current password"
                            className="
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                pl-12
                                pr-4
                                py-4
                                outline-none
                                transition
                                focus:ring-2
                                focus:ring-emerald-200
                                focus:border-emerald-500
                            "
                        />

                    </div>

                </div>

                <div className="grid md:grid-cols-2 gap-6">

                    <div>

                        <label className="text-sm font-medium text-slate-600">
                            New Password
                        </label>

                        <div className="relative mt-2">

                            <KeyRound
                                size={18}
                                className="absolute left-4 top-4 text-slate-400"
                            />

                            <input
                                type="password"
                                placeholder="New password"
                                className="
                                    w-full
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    pl-12
                                    pr-4
                                    py-4
                                    outline-none
                                    transition
                                    focus:ring-2
                                    focus:ring-emerald-200
                                    focus:border-emerald-500
                                "
                            />

                        </div>

                    </div>

                    <div>

                        <label className="text-sm font-medium text-slate-600">
                            Confirm Password
                        </label>

                        <div className="relative mt-2">

                            <KeyRound
                                size={18}
                                className="absolute left-4 top-4 text-slate-400"
                            />

                            <input
                                type="password"
                                placeholder="Confirm new password"
                                className="
                                    w-full
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    pl-12
                                    pr-4
                                    py-4
                                    outline-none
                                    transition
                                    focus:ring-2
                                    focus:ring-emerald-200
                                    focus:border-emerald-500
                                "
                            />

                        </div>

                    </div>

                </div>

            </div>

            <div
                className="
                    mt-8
                    rounded-2xl
                    bg-emerald-50
                    border
                    border-emerald-200
                    p-4
                "
            >
                <p className="text-sm text-emerald-700">
                    For better security, use at least 8 characters including uppercase letters, lowercase letters, numbers, and symbols.
                </p>
            </div>

            <div className="flex justify-end mt-8">

                <button
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-2xl
                        bg-gradient-to-r
                        from-emerald-600
                        to-teal-600
                        px-8
                        py-4
                        text-white
                        font-semibold
                        shadow-lg
                        shadow-emerald-500/25
                        hover:scale-105
                        transition
                    "
                >
                    <Save size={18} />

                    Change Password
                </button>

            </div>

        </motion.div>
    );
}

export default SecurityCard;