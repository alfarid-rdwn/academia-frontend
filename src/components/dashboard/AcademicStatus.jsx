import {
    GraduationCap,
    TrendingUp,
    BookOpen,
} from "lucide-react";

function AcademicStatus() {

    // Dummy data
    // Nanti tinggal diganti dari API

    const academic = {

        semester: 6,

        gpa: 3.82,

        attendance: 92,

        credits: 84,

        totalCredits: 144,

    };

    const creditPercentage =
        (academic.credits / academic.totalCredits) * 100;

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                border
                border-gray-100
                overflow-hidden
            "
        >

            {/* Header */}

            <div
                className="
                    bg-gradient-to-r
                    from-indigo-600
                    to-blue-600
                    px-6
                    py-5
                    text-white
                "
            >

                <div className="flex items-center gap-3">

                    <div
                        className="
                            w-12
                            h-12
                            rounded-2xl
                            bg-white/20
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <GraduationCap size={24} />

                    </div>

                    <div>

                        <h2 className="text-xl font-bold">

                            Academic Status

                        </h2>

                        <p className="text-indigo-100">

                            Semester {academic.semester}

                        </p>

                    </div>

                </div>

            </div>

            {/* Body */}

            <div className="p-6">

                {/* GPA */}

                <div className="flex justify-center">

                    <div
                        className="
                            w-32
                            h-32
                            rounded-full
                            border-[10px]
                            border-indigo-100
                            flex
                            flex-col
                            items-center
                            justify-center
                            bg-indigo-50
                        "
                    >

                        <h1
                            className="
                                text-4xl
                                font-bold
                                text-indigo-700
                            "
                        >

                            {academic.gpa}

                        </h1>

                        <span
                            className="
                                text-sm
                                text-gray-500
                            "
                        >

                            GPA

                        </span>

                    </div>

                </div>

                {/* Attendance */}

                <div className="mt-8">

                    <div className="flex justify-between">

                        <div className="flex items-center gap-2">

                            <TrendingUp
                                size={18}
                                className="text-green-600"
                            />

                            <span className="font-medium">

                                Attendance

                            </span>

                        </div>

                        <span
                            className="
                                font-bold
                                text-green-600
                            "
                        >

                            {academic.attendance}%

                        </span>

                    </div>

                    <div
                        className="
                            mt-3
                            h-3
                            bg-gray-100
                            rounded-full
                            overflow-hidden
                        "
                    >

                        <div
                            className="
                                h-full
                                rounded-full
                                bg-gradient-to-r
                                from-green-400
                                to-green-600
                            "
                            style={{
                                width: `${academic.attendance}%`
                            }}
                        />

                    </div>

                </div>

                {/* Credits */}

                <div className="mt-8">

                    <div className="flex justify-between">

                        <div className="flex items-center gap-2">

                            <BookOpen
                                size={18}
                                className="text-indigo-600"
                            />

                            <span className="font-medium">

                                Credits Earned

                            </span>

                        </div>

                        <span
                            className="
                                font-bold
                                text-indigo-600
                            "
                        >

                            {academic.credits} / {academic.totalCredits}

                        </span>

                    </div>

                    <div
                        className="
                            mt-3
                            h-3
                            bg-gray-100
                            rounded-full
                            overflow-hidden
                        "
                    >

                        <div
                            className="
                                h-full
                                rounded-full
                                bg-gradient-to-r
                                from-indigo-400
                                to-indigo-600
                            "
                            style={{
                                width: `${creditPercentage}%`
                            }}
                        />

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AcademicStatus;