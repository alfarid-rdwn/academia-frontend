import { GraduationCap, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

import AnimatedCard from "../common/AnimatedCard";

import {
    getClassStatus,
    getRemainingTime,
    getProgress,
} from "../../utils/classStatus";

function NextClassCard({ schedules = [] }) {

    if (schedules.length === 0) {

        return (

            <AnimatedCard
                delay={0.25}
                className="p-8 h-full"
            >

                <h2 className="text-2xl font-bold">

                    Upcoming Class

                </h2>

                <p className="mt-5 text-gray-500">

                    No classes scheduled today.

                </p>

            </AnimatedCard>

        );

    }

    const nextClass = schedules[0];

    const status = getClassStatus(
        nextClass.start_time,
        nextClass.end_time
    );

    const colors = {

        indigo: {

            border: "border-indigo-600",

            iconBg: "bg-indigo-100",

            icon: "text-indigo-600",

            badge: "bg-indigo-100 text-indigo-700",

            progress: "from-indigo-500 to-blue-500",

            glow: "bg-indigo-200",

        },

        yellow: {

            border: "border-yellow-500",

            iconBg: "bg-yellow-100",

            icon: "text-yellow-600",

            badge: "bg-yellow-100 text-yellow-700",

            progress: "from-yellow-400 to-orange-500",

            glow: "bg-yellow-200",

        },

        green: {

            border: "border-green-600",

            iconBg: "bg-green-100",

            icon: "text-green-600",

            badge: "bg-green-100 text-green-700",

            progress: "from-green-500 to-emerald-500",

            glow: "bg-green-200",

        },

        red: {

            border: "border-red-500",

            iconBg: "bg-red-100",

            icon: "text-red-600",

            badge: "bg-red-100 text-red-700",

            progress: "from-red-500 to-rose-500",

            glow: "bg-red-200",

        },

    };

    const theme = colors[status.color];

    return (

        <AnimatedCard

            delay={0.25}

            className={`
                relative
                overflow-hidden
                border-l-4
                ${theme.border}
                p-7
            `}

        >

            {/* Background Glow */}

            <div
                className={`
                    absolute
                    -top-16
                    -right-16
                    w-52
                    h-52
                    rounded-full
                    blur-3xl
                    opacity-30
                    ${theme.glow}
                `}
            />

            <div className="relative z-10">

                {/* Header */}

                <div className="flex justify-between items-start">

                    <div
                        className={`
                            w-16
                            h-16
                            rounded-2xl
                            flex
                            items-center
                            justify-center
                            ${theme.iconBg}
                        `}
                    >

                        <motion.div

                            whileHover={{
                                rotate: -8,
                                scale: 1.08,
                            }}

                            transition={{
                                duration: 0.25,
                            }}

                        >

                            <GraduationCap

                                size={34}

                                className={theme.icon}

                            />

                        </motion.div>

                    </div>

                    <span
                        className={`
                            px-4
                            py-2
                            rounded-full
                            text-sm
                            font-semibold
                            shadow-sm
                            ${theme.badge}
                        `}
                    >

                        {status.label}

                    </span>

                </div>

                {/* Title */}

                <h2
                    className="
                        mt-7
                        text-xs
                        uppercase
                        tracking-[0.2em]
                        text-gray-500
                        font-semibold
                    "
                >

                    Next Class

                </h2>

                <h1
                    className="
                        mt-2
                        text-[30px]
                        font-bold
                        tracking-tight
                        leading-tight
                        text-slate-800
                    "
                >

                    {nextClass.course.course_name}

                </h1>

                {/* Details */}

                <div className="mt-7 space-y-3">

                    <div className="flex items-center gap-3 text-gray-500">

                        <MapPin size={18} />

                        <span>

                            {nextClass.room}

                        </span>

                    </div>

                    <div className="flex items-center gap-3 text-gray-500">

                        <Clock size={18} />

                        <span>

                            {nextClass.start_time}

                            {" - "}

                            {nextClass.end_time}

                        </span>

                    </div>

                </div>

                {/* Progress */}

                <div className="mt-8">

                    <div className="flex justify-between mb-3">

                        <span className="text-sm text-gray-500">

                            Starts In

                        </span>

                        <span className="font-semibold text-slate-700">

                            {getRemainingTime(
                                nextClass.start_time
                            )}

                        </span>

                    </div>

                    <div
                        className="
                            h-3
                            rounded-full
                            bg-gray-100
                            overflow-hidden
                        "
                    >

                        <div
                            className={`
                                h-full
                                rounded-full
                                bg-gradient-to-r
                                ${theme.progress}
                                transition-all
                                duration-1000
                                ease-out
                            `}
                            style={{
                                width: `${getProgress(
                                    nextClass.start_time,
                                    nextClass.end_time
                                )}%`,
                            }}
                        />

                    </div>

                </div>

            </div>

        </AnimatedCard>

    );

}

export default NextClassCard;