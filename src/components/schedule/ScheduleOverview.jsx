import {
    BookOpen,
    CalendarCheck,
    Clock3,
    Target,
} from "lucide-react";

import { motion } from "framer-motion";

function ScheduleOverview({

    totalClasses,

    todayClasses,

    weeklyHours,

    attendance,

}) {

    const cards = [

        {
            title: "Total Classes",
            value: totalClasses,
            icon: BookOpen,
            color: "from-indigo-500 to-violet-600",
            bg: "bg-indigo-50",
        },

        {
            title: "Today's Classes",
            value: todayClasses,
            icon: CalendarCheck,
            color: "from-blue-500 to-cyan-500",
            bg: "bg-blue-50",
        },

        {
            title: "Weekly Hours",
            value: `${weeklyHours} hrs`,
            icon: Clock3,
            color: "from-orange-500 to-amber-500",
            bg: "bg-orange-50",
        },

        {
            title: "Attendance",
            value: `${attendance}%`,
            icon: Target,
            color: "from-emerald-500 to-green-600",
            bg: "bg-emerald-50",
        },

    ];

    return (

        <div
            className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-4
                gap-6
                mt-8
            "
        >

            {

                cards.map((card, index) => {

                    const Icon = card.icon;

                    return (

                        <motion.div

                            key={card.title}

                            initial={{
                                opacity: 0,
                                y: 20,
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                            }}

                            transition={{
                                delay: index * .08,
                            }}

                            whileHover={{
                                y: -8,
                                scale: 1.02,
                            }}

                            className="
                                bg-white
                                rounded-3xl
                                shadow-md
                                hover:shadow-xl
                                border
                                border-slate-100
                                p-6
                                transition-all
                            "

                        >

                            <div className="flex justify-between">

                                <div>

                                    <p
                                        className="
                                            text-sm
                                            text-slate-500
                                        "
                                    >

                                        {card.title}

                                    </p>

                                    <h2
                                        className="
                                            mt-3
                                            text-4xl
                                            font-bold
                                            text-slate-800
                                        "
                                    >

                                        {card.value}

                                    </h2>

                                </div>

                                <div
                                    className={`
                                        w-16
                                        h-16
                                        rounded-2xl
                                        ${card.bg}
                                        flex
                                        items-center
                                        justify-center
                                    `}
                                >

                                    <div
                                        className={`
                                            w-12
                                            h-12
                                            rounded-xl
                                            bg-gradient-to-r
                                            ${card.color}
                                            flex
                                            items-center
                                            justify-center
                                            text-white
                                        `}
                                    >

                                        <Icon size={24}/>

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                    );

                })

            }

        </div>

    );

}

export default ScheduleOverview;