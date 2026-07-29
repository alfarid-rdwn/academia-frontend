import {
    ClipboardList,
    CalendarDays,
    TrendingUp,
} from "lucide-react";

import AnimatedCard from "../common/AnimatedCard";

function TaskCard({
    totalAssignments = 0,
    totalSchedules = 0,
}) {

    const cards = [
        {
            title: "Assignments",
            subtitle: "Your coursework",
            value: totalAssignments,
            color: "bg-orange-500",
            bg: "bg-orange-100",
            text: "text-orange-600",
            icon: <ClipboardList size={23} />,
        },

        {
            title: "Schedules",
            subtitle: "Classes this semester",
            value: totalSchedules,
            color: "bg-green-500",
            bg: "bg-green-100",
            text: "text-green-600",
            icon: <CalendarDays size={23} />,
        },
    ];

    const totalActivity =
        totalAssignments + totalSchedules;

    const overall =
        totalActivity > 0
            ? Math.min(totalActivity * 5, 100)
            : 0;

    return (
        <AnimatedCard
            delay={0.15}
            className="p-7 h-full"
        >

            {/* Header */}

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Academic Overview
                    </h2>

                    <p className="text-gray-500 mt-1">
                        Your academic activity at a glance.
                    </p>

                </div>

                <div
                    className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-indigo-100
                        flex
                        items-center
                        justify-center
                    "
                >

                    <TrendingUp
                        size={22}
                        className="text-indigo-600"
                    />

                </div>

            </div>

            {/* Statistics */}

            <div className="mt-8 space-y-6">

                {cards.map((item) => (

                    <div key={item.title}>

                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-4">

                                <div
                                    className={`
                                        w-11
                                        h-11
                                        rounded-xl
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

                                    <h3 className="font-semibold text-slate-800">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        {item.subtitle}
                                    </p>

                                </div>

                            </div>

                            <span className="text-3xl font-bold text-slate-800">
                                {item.value}
                            </span>

                        </div>

                        <div
                            className="
                                mt-3
                                h-1.5
                                rounded-full
                                bg-slate-100
                                overflow-hidden
                            "
                        >

                            <div
                                className={`
                                    h-full
                                    rounded-full
                                    ${item.color}
                                    transition-all
                                    duration-700
                                `}
                                style={{
                                    width: `${Math.min(
                                        item.value * 10,
                                        100
                                    )}%`,
                                }}
                            />

                        </div>

                    </div>

                ))}

            </div>

            {/* Overall Activity */}

            <div className="mt-8 pt-6 border-t border-slate-100">

                <div className="flex items-center justify-between">

                    <div>

                        <h3 className="font-semibold text-slate-800">
                            Overall Activity
                        </h3>

                        <p className="text-sm text-gray-500">
                            Current academic workload
                        </p>

                    </div>

                    <span className="text-xl font-bold text-indigo-600">
                        {overall}%
                    </span>

                </div>

                <div
                    className="
                        mt-3
                        h-2
                        rounded-full
                        bg-slate-100
                        overflow-hidden
                    "
                >

                    <div
                        className="
                            h-full
                            rounded-full
                            bg-gradient-to-r
                            from-indigo-500
                            to-violet-500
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