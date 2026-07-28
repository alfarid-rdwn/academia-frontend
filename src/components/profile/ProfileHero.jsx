import { UserRound } from "lucide-react";
import { motion } from "framer-motion";

function ProfileHero() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="
                bg-gradient-to-r
                from-indigo-700
                via-violet-600
                to-fuchsia-600
                rounded-3xl
                shadow-xl
                overflow-hidden
                relative
                px-10
                py-10
                flex
                items-center
                justify-between
            "
        >
            {/* Left */}

            <div className="flex items-center gap-6">
                <div
                    className="
                        w-20
                        h-20
                        rounded-3xl
                        bg-white/20
                        backdrop-blur-md
                        flex
                        items-center
                        justify-center
                    "
                >
                    <UserRound
                        size={38}
                        className="text-white"
                    />
                </div>

                <div>
                    <p className="uppercase tracking-[6px] text-white/70 text-sm">
                        ACCOUNT CENTER
                    </p>

                    <h1 className="text-5xl font-bold text-white mt-2">
                        My Profile
                    </h1>

                    <p className="text-white/80 mt-3 text-lg">
                        Manage your personal information and account security.
                    </p>
                </div>
            </div>

            {/* Right Decoration */}

            <div className="hidden lg:block opacity-10">
                <UserRound
                    size={180}
                    className="text-white"
                />
            </div>
        </motion.div>
    );
}

export default ProfileHero;