import {
    ClipboardList,
    Clock3,
    CheckCircle2,
    CalendarClock,
} from "lucide-react";

import { motion } from "framer-motion";

function AssignmentHero({

    total = 0,
    pending = 0,
    completed = 0,
    dueToday = 0,

}) {

    const stats = [

        {
            icon: ClipboardList,
            title: "Total",
            value: total,
            color: "bg-indigo-100 text-indigo-600",
        },

        {
            icon: Clock3,
            title: "Pending",
            value: pending,
            color: "bg-orange-100 text-orange-600",
        },

        {
            icon: CheckCircle2,
            title: "Completed",
            value: completed,
            color: "bg-green-100 text-green-600",
        },

        {
            icon: CalendarClock,
            title: "Due Today",
            value: dueToday,
            color: "bg-red-100 text-red-600",
        },

    ];

    return (

        <div
            className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-gradient-to-r
                from-indigo-600
                via-violet-600
                to-fuchsia-600
                px-8
                py-7
                shadow-xl
                text-white
            "
        >

            {/* Background Decoration */}

            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10">

                <p
                    className="
                        uppercase
                        tracking-[5px]
                        text-white/70
                        text-sm
                    "
                >

                    Assignment Center

                </p>

                <h1
                    className="
                        mt-3
                        text-4xl
                        xl:text-5xl
                        font-black
                    "
                >

                    Stay On Track 📚

                </h1>

                <p
                    className="
                        mt-4
                        max-w-2xl
                        text-white/80
                        leading-8
                    "
                >

                    Keep track of assignments, monitor deadlines,
                    submit coursework on time, and stay organized
                    throughout your semester.

                </p>

            </div>

            {/* Statistics */}

            <div
                className="
                    relative
                    z-10
                    mt-8
                    grid
                    grid-cols-2
                    xl:grid-cols-4
                    gap-5
                "
            >

                {

                    stats.map((item) => {

                        const Icon = item.icon;

                        return (

                            <motion.div

                                key={item.title}

                                whileHover={{
                                    y: -6,
                                    scale: 1.02,
                                }}

                                transition={{
                                    duration: .25,
                                }}

                                className="
                                    rounded-3xl
                                    border
                                    border-white/10
                                    bg-white/15
                                    backdrop-blur-xl
                                    p-5
                                "

                            >

                                <div
                                    className={`
                                        w-14
                                        h-14
                                        rounded-2xl
                                        flex
                                        items-center
                                        justify-center
                                        ${item.color}
                                    `}
                                >

                                    <Icon size={24} />

                                </div>

                                <p
                                    className="
                                        mt-5
                                        text-sm
                                        text-white/70
                                    "
                                >

                                    {item.title}

                                </p>

                                <h2
                                    className="
                                        mt-2
                                        text-4xl
                                        font-black
                                    "
                                >

                                    {item.value}

                                </h2>

                            </motion.div>

                        );

                    })

                }

            </div>

        </div>

    );

}

export default AssignmentHero;