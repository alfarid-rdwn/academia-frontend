import {
    BookOpen,
    ClipboardList,
    CalendarDays,
    TrendingUp,
} from "lucide-react";

import AnimatedCard from "../common/AnimatedCard";

function TaskCard({

    totalAssignments = 0,

    totalCourses = 0,

    totalSchedules = 0,

}) {

    const cards = [

        {

            title: "Courses",

            subtitle: "Active this semester",

            value: totalCourses,

            color: "bg-indigo-500",

            bg: "bg-indigo-100",

            text: "text-indigo-600",

            icon: <BookOpen size={24} />

        },

        {

            title: "Assignments",

            subtitle: "Need your attention",

            value: totalAssignments,

            color: "bg-orange-500",

            bg: "bg-orange-100",

            text: "text-orange-600",

            icon: <ClipboardList size={24} />

        },

        {

            title: "Schedules",

            subtitle: "Planned this semester",

            value: totalSchedules,

            color: "bg-green-500",

            bg: "bg-green-100",

            text: "text-green-600",

            icon: <CalendarDays size={24} />

        }

    ];

    const total =

        totalCourses +

        totalAssignments +

        totalSchedules;

    const overall = Math.min(total, 100);

    return (

        <AnimatedCard
            delay={0.15}
            className="p-7"
        >

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h2 className="text-2xl font-bold">

                        Academic Overview

                    </h2>

                    <p className="text-gray-500 mt-1">

                        Your academic activity at a glance.

                    </p>

                </div>

                <div
                    className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-indigo-100
                        flex
                        justify-center
                        items-center
                    "
                >

                    <TrendingUp
                        className="text-indigo-600"
                    />

                </div>

            </div>

            {/* Statistics */}

            <div className="mt-8 space-y-7">

                {

                    cards.map((item) => (

                        <div key={item.title}>

                            <div className="flex justify-between items-center">

                                <div className="flex gap-4">

                                    <div
                                        className={`
                                            w-12
                                            h-12
                                            rounded-2xl
                                            flex
                                            items-center
                                            justify-center
                                            ${item.bg}
                                            ${item.text}
                                        `}
                                    >

                                        {item.icon}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold">

                                            {item.title}

                                        </h3>

                                        <p className="text-sm text-gray-500">

                                            {item.subtitle}

                                        </p>

                                    </div>

                                </div>

                                <h2 className="text-3xl font-bold text-slate-800">

                                    {item.value}

                                </h2>

                            </div>

                            <div
                                className="
                                    mt-4
                                    h-[6px]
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
                                        duration-700
                                        ${item.color}
                                    `}
                                    style={{
                                        width: `${Math.min(item.value * 10, 100)}%`,
                                    }}
                                />

                            </div>

                        </div>

                    ))

                }

            </div>

            {/* Divider */}

            <div className="border-t border-gray-100 mt-8 pt-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h3 className="font-semibold">

                            Overall Activity

                        </h3>

                        <p className="text-sm text-gray-500">

                            Semester progress

                        </p>

                    </div>

                    <span className="text-2xl font-bold text-indigo-600">

                        {overall}%

                    </span>

                </div>

                <div
                    className="
                        mt-4
                        h-2
                        rounded-full
                        bg-gray-100
                        overflow-hidden
                    "
                >

                    <div
                        className="
                            h-full
                            rounded-full
                            bg-gradient-to-r
                            from-indigo-500
                            via-violet-500
                            to-purple-500
                            transition-all
                            duration-700
                        "
                        style={{
                            width: `${overall}%`,
                        }}
                    />

                </div>

            </div>

        </AnimatedCard>

    );

}

export default TaskCard;