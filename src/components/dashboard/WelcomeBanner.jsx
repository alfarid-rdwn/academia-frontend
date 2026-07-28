import {
    GraduationCap,
    BookOpen,
    Sparkles,
    ClipboardList,
    Clock3,
} from "lucide-react";

import { getRemainingTime } from "../../utils/classStatus";

function WelcomeBanner({

    user,

    totalCourses,

    totalAssignments,

    nextClass,

}) {

    const hour = new Date().getHours();

    let greeting = "Good Evening";

    if (hour < 12) {

        greeting = "Good Morning";

    } else if (hour < 17) {

        greeting = "Good Afternoon";

    }

    return (

        <div
            className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-gradient-to-r
                from-indigo-700
                via-indigo-600
                to-violet-600
                p-10
                shadow-xl
                shadow-indigo-500/20
                hover:-translate-y-1
                transition-all
                duration-300
            "
        >

            {/* Background Glow */}

            <div
                className="
                    absolute
                    -right-24
                    -top-24
                    w-72
                    h-72
                    rounded-full
                    bg-white/10
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    left-1/2
                    bottom-0
                    w-64
                    h-64
                    rounded-full
                    bg-violet-400/20
                    blur-3xl
                "
            />

            {/* Decorative Icons */}

            <GraduationCap
                size={120}
                className="
                    absolute
                    right-12
                    top-10
                    text-white/10
                    rotate-12
                "
            />

            <BookOpen
                size={90}
                className="
                    absolute
                    right-36
                    bottom-8
                    text-white/10
                    -rotate-12
                "
            />

            <Sparkles
                size={70}
                className="
                    absolute
                    right-56
                    top-16
                    text-white/20
                "
            />

            {/* Content */}

            <div className="relative z-10 max-w-3xl">

                <p className="text-white/80 text-lg">

                    {greeting}

                </p>

                <h1
                    className="
                        mt-2
                        text-4xl
                        font-bold
                        text-white
                    "
                >

                    Welcome back,

                    <span className="ml-2">

                        {user?.name || "Student"} 👋

                    </span>

                </h1>

                <p
                    className="
                        mt-4
                        text-lg
                        text-indigo-100
                        leading-relaxed
                    "
                >

                    Ready to continue your learning journey?

                    Stay focused and finish today's goals.

                </p>

                {/* Quick Stats */}

                <div className="flex flex-wrap gap-4 mt-8">

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            px-5
                            py-3
                            rounded-full
                            bg-white/10
                            backdrop-blur-md
                            border
                            border-white/10
                        "
                    >

                        <BookOpen size={18}/>

                        <span className="text-white">

                            {totalCourses} Courses

                        </span>

                    </div>

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            px-5
                            py-3
                            rounded-full
                            bg-white/10
                            backdrop-blur-md
                            border
                            border-white/10
                        "
                    >

                        <ClipboardList size={18}/>

                        <span className="text-white">

                            {totalAssignments} Assignments

                        </span>

                    </div>

                    {

                        nextClass && (

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    px-5
                                    py-3
                                    rounded-full
                                    bg-white/10
                                    backdrop-blur-md
                                    border
                                    border-white/10
                                "
                            >

                                <Clock3 size={18}/>

                                <span className="text-white">

                                    Next Class {getRemainingTime(nextClass.start_time)}

                                </span>

                            </div>

                        )

                    }

                </div>

            </div>

        </div>

    );

}

export default WelcomeBanner;