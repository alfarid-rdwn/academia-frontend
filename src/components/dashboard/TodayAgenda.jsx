import {
    CalendarDays,
    Clock3,
    MapPin,
    CheckCircle2,
    PlayCircle,
    Circle,
    AlertCircle,
} from "lucide-react";

import { motion } from "framer-motion";

import AnimatedCard from "../common/AnimatedCard";

import { getClassStatus } from "../../utils/classStatus";

function TodayAgenda({ schedules = [] }) {

    const badgeColor = {

        indigo: "bg-indigo-100 text-indigo-700",

        yellow: "bg-yellow-100 text-yellow-700",

        green: "bg-green-100 text-green-700",

        red: "bg-red-100 text-red-700",

    };

    const timelineColor = {

        indigo: "bg-indigo-500",

        yellow: "bg-yellow-500",

        green: "bg-green-500",

        red: "bg-red-500",

    };

    const icons = {

        indigo: (
            <Circle
                size={22}
                className="text-indigo-600"
            />
        ),

        yellow: (
            <AlertCircle
                size={22}
                className="text-yellow-600"
            />
        ),

        green: (
            <PlayCircle
                size={22}
                className="text-green-600"
            />
        ),

        red: (
            <CheckCircle2
                size={22}
                className="text-red-600"
            />
        ),

    };

    return (

        <AnimatedCard
            delay={0.35}
            className="p-7"
        >

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h2 className="text-2xl font-bold">

                        Today's Agenda

                    </h2>

                    <p className="text-gray-500 text-sm mt-1">

                        Your class schedule for today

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

                    <CalendarDays
                        className="text-indigo-600"
                    />

                </div>

            </div>

            {/* Empty State */}

            {

                schedules.length === 0 && (

                    <div
                        className="
                            flex
                            flex-col
                            items-center
                            justify-center
                            py-20
                        "
                    >

                        <CalendarDays
                            size={60}
                            className="text-slate-300"
                        />

                        <h3
                            className="
                                mt-6
                                text-2xl
                                font-bold
                                text-slate-700
                            "
                        >

                            No Classes Today

                        </h3>

                        <p className="mt-2 text-gray-500">

                            Enjoy your free time and stay productive.

                        </p>

                    </div>

                )

            }

            {/* Timeline */}

            <div className="mt-8 space-y-6">

                {

                    schedules.map((schedule, index) => {

                        const status = getClassStatus(

                            schedule.start_time,

                            schedule.end_time

                        );

                        return (

                            <motion.div

                                key={schedule.id}

                                initial={{
                                    opacity: 0,
                                    x: -15,
                                }}

                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}

                                transition={{
                                    delay: index * 0.08,
                                }}

                                whileHover={{
                                    x: 8,
                                }}

                                className="
                                    flex
                                    gap-5
                                    rounded-2xl
                                    p-5
                                    hover:bg-slate-50
                                    transition-all
                                "

                            >

                                {/* Timeline */}

                                <div
                                    className="
                                        flex
                                        flex-col
                                        items-center
                                    "
                                >

                                    {icons[status.color]}

                                    {

                                        index !== schedules.length - 1 && (

                                            <div
                                                className={`
                                                    w-[2px]
                                                    flex-1
                                                    mt-2
                                                    opacity-30
                                                    ${timelineColor[status.color]}
                                                `}
                                            />

                                        )

                                    }

                                </div>

                                {/* Content */}

                                <div className="flex-1">

                                    <div className="flex justify-between items-start">

                                        <div>

                                            <h3
                                                className="
                                                    text-lg
                                                    font-semibold
                                                    text-slate-800
                                                "
                                            >

                                                {schedule.course.course_name}

                                            </h3>

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                    text-gray-500
                                                    text-sm
                                                    mt-3
                                                "
                                            >

                                                <Clock3 size={16} />

                                                {schedule.start_time}

                                                -

                                                {schedule.end_time}

                                            </div>

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                    text-gray-500
                                                    text-sm
                                                    mt-2
                                                "
                                            >

                                                <MapPin size={16} />

                                                {schedule.room}

                                            </div>

                                        </div>

                                        <span
                                            className={`
                                                px-4
                                                py-1.5
                                                rounded-full
                                                text-xs
                                                font-semibold
                                                shadow-sm
                                                ${badgeColor[status.color]}
                                            `}
                                        >

                                            {status.label}

                                        </span>

                                    </div>

                                    {/* Progress */}

                                    <div className="mt-5">

                                        <div
                                            className="
                                                h-2
                                                rounded-full
                                                bg-gray-100
                                                overflow-hidden
                                            "
                                        >

                                            <div
                                                className={`
                                                    h-full
                                                    rounded-full
                                                    transition-all
                                                    duration-1000
                                                    ease-out
                                                    ${timelineColor[status.color]}
                                                `}
                                                style={{
                                                    width: `${status.progress}%`,
                                                }}
                                            />

                                        </div>

                                        <p
                                            className="
                                                mt-2
                                                text-xs
                                                text-gray-500
                                            "
                                        >

                                            {status.remaining}

                                        </p>

                                    </div>

                                </div>

                            </motion.div>

                        );

                    })

                }

            </div>

        </AnimatedCard>

    );

}

export default TodayAgenda;