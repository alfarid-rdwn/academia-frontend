import { CalendarDays, Plus } from "lucide-react";
import { motion } from "framer-motion";

function ScheduleHero({

    totalClasses,

    canCreate,

    onAdd,

}) {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: -20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            className="
                relative
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-indigo-600
                via-violet-600
                to-fuchsia-600
                p-8
                text-white
                shadow-xl
            "

        >

            {/* Background Blur */}

            <div
                className="
                    absolute
                    -top-24
                    -right-20
                    w-72
                    h-72
                    rounded-full
                    bg-white/20
                    blur-3xl
                "
            />

            <div className="relative z-10 flex justify-between items-center">

                {/* Left */}

                <div>

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <div
                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-white/20
                                backdrop-blur-md
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <CalendarDays size={28} />

                        </div>

                        <div>

                            <h1
                                className="
                                    text-4xl
                                    font-bold
                                "
                            >

                                Class Schedule

                            </h1>

                            <p
                                className="
                                    mt-1
                                    text-indigo-100
                                "
                            >

                                Organize your weekly lectures efficiently.

                            </p>

                        </div>

                    </div>

                    <div
                        className="
                            mt-8
                            inline-flex
                            items-center
                            gap-3
                            rounded-2xl
                            bg-white/15
                            px-5
                            py-3
                        "
                    >

                        <span
                            className="
                                text-3xl
                                font-bold
                            "
                        >

                            {totalClasses}

                        </span>

                        <div>

                            <p
                                className="
                                    text-xs
                                    uppercase
                                    tracking-widest
                                    text-indigo-200
                                "
                            >

                                Total Classes

                            </p>

                            <p
                                className="
                                    text-sm
                                "
                            >

                                This Semester

                            </p>

                        </div>

                    </div>

                </div>

                {/* Right */}

            {canCreate && (
                <motion.button

                    whileHover={{
                        scale: 1.05,
                    }}

                    whileTap={{
                        scale: 0.95,
                    }}
                    
                    onClick={onAdd}

                    className="
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        bg-white
                        px-6
                        py-4
                        text-indigo-700
                        font-semibold
                        shadow-lg
                    "

                >

                    <Plus size={20} />

                    Add Schedule


                </motion.button>
            )}
            </div>

        </motion.div>

    );

}

export default ScheduleHero;