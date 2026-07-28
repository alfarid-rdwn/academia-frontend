import {
    CalendarDays,
    ArrowRight,
    AlertTriangle,
    BookOpen,
} from "lucide-react";

import { motion } from "framer-motion";

import AnimatedCard from "../common/AnimatedCard";

import { formatDueDate } from "../../utils/dateFormatter";

function UpcomingAssignment({ assignments = [] }) {

    if (assignments.length === 0) {

        return (

            <AnimatedCard

                delay={0.65}

                className="p-7"

            >

                <div className="flex justify-between items-center">

                    <div>

                        <h2 className="text-2xl font-bold">

                            Upcoming Assignments

                        </h2>

                        <p className="text-gray-500 text-sm mt-1">

                            Everything is completed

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

                <div
                    className="
                        py-16
                        flex
                        flex-col
                        items-center
                        justify-center
                    "
                >

                    <BookOpen
                        size={60}
                        className="text-slate-300"
                    />

                    <h3
                        className="
                            mt-6
                            text-xl
                            font-bold
                            text-slate-700
                        "
                    >

                        No Assignment

                    </h3>

                    <p className="mt-2 text-gray-500">

                        Great job! Everything is completed.

                    </p>

                </div>

            </AnimatedCard>

        );

    }

    const nearest = assignments[0];

    const others = assignments.slice(1);

    return (

        <AnimatedCard

            delay={0.65}

            className="overflow-hidden"

        >

            {/* Header */}

            <div className="flex justify-between items-center p-7">

                <div>

                    <h2 className="text-2xl font-bold">

                        Upcoming Assignments

                    </h2>

                    <p className="text-gray-500 text-sm mt-1">

                        {assignments.length} Pending Assignment

                    </p>

                </div>

                <button
                    className="
                        flex
                        items-center
                        gap-2
                        text-indigo-600
                        font-semibold
                        hover:text-indigo-700
                        transition
                    "
                >

                    View All

                    <ArrowRight size={18}/>

                </button>

            </div>

            {/* Featured */}

            <div className="px-7 pb-6">

                <motion.div

                    whileHover={{
                        scale: 1.02,
                    }}

                    transition={{
                        duration: 0.25,
                    }}

                    className="
                        rounded-3xl
                        bg-gradient-to-r
                        from-red-500
                        via-orange-500
                        to-amber-500
                        text-white
                        p-6
                        shadow-lg
                    "

                >

                    <div className="flex justify-between">

                        <div>

                            <p className="text-sm opacity-80">

                                🔥 Nearest Deadline

                            </p>

                            <h3
                                className="
                                    text-2xl
                                    font-bold
                                    mt-2
                                    leading-tight
                                "
                            >

                                {nearest.title}

                            </h3>

                        </div>

                        <AlertTriangle size={34}/>

                    </div>

                    <div className="mt-8">

                        <p className="opacity-80 text-sm">

                            Due Date

                        </p>

                        <h4 className="font-semibold text-lg mt-1">

                            {formatDueDate(nearest.due_date)}

                        </h4>

                    </div>

                    <span
                        className="
                            inline-block
                            mt-7
                            px-4
                            py-2
                            rounded-full
                            bg-white/20
                            backdrop-blur
                            text-sm
                            font-semibold
                        "
                    >

                        HIGH PRIORITY

                    </span>

                </motion.div>

            </div>

            {/* Other Assignments */}

            <div className="pb-3">

                {

                    others.map((assignment, index) => (

                        <motion.div

                            key={assignment.id}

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
                                x: 6,
                            }}

                            className="
                                flex
                                justify-between
                                items-center
                                px-7
                                py-5
                                border-t
                                hover:bg-slate-50
                                transition-all
                            "

                        >

                            <div className="flex gap-4">

                                <div
                                    className="
                                        w-11
                                        h-11
                                        rounded-2xl
                                        bg-indigo-100
                                        flex
                                        items-center
                                        justify-center
                                    "
                                >

                                    <BookOpen
                                        size={20}
                                        className="text-indigo-600"
                                    />

                                </div>

                                <div>

                                    <h4
                                        className="
                                            font-semibold
                                            text-slate-800
                                        "
                                    >

                                        {assignment.title}

                                    </h4>

                                    <p
                                        className="
                                            text-sm
                                            text-gray-500
                                            mt-1
                                        "
                                    >

                                        {formatDueDate(
                                            assignment.due_date
                                        )}

                                    </p>

                                </div>

                            </div>

                            <span
                                className="
                                    px-3
                                    py-1.5
                                    rounded-full
                                    bg-indigo-100
                                    text-indigo-700
                                    text-xs
                                    font-semibold
                                    shadow-sm
                                "
                            >

                                Pending

                            </span>

                        </motion.div>

                    ))

                }

            </div>

        </AnimatedCard>

    );

}

export default UpcomingAssignment;