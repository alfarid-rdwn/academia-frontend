import {
    Search,
    Filter,
    ArrowUpDown,
    BookOpen,
    Plus,
} from "lucide-react";

function AssignmentToolbar({

    search,
    setSearch,

    courseFilter,
    setCourseFilter,

    statusFilter,
    setStatusFilter,

    sort,
    setSort,

    courses,

    canCreate,

    onAdd,

}) {

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                border
                border-slate-100
                p-6
                mt-8
            "
        >

            {/* Search */}

            <div className="mb-6">

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        h-14
                        px-5
                        rounded-2xl
                        bg-slate-50
                        border
                        border-slate-200
                        focus-within:ring-2
                        focus-within:ring-indigo-500
                        focus-within:border-indigo-500
                        transition
                    "
                >

                    <Search
                        size={20}
                        className="text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Search assignment..."
                        className="
                            flex-1
                            bg-transparent
                            outline-none
                            text-slate-700
                            placeholder:text-slate-400
                        "
                    />

                </div>

            </div>

            {/* Filters */}

            <div
                className="
                    flex
                    flex-wrap
                    justify-between
                    items-center
                    gap-4
                "
            >

                <div
                    className="
                        flex
                        flex-wrap
                        gap-3
                    "
                >

                    {/* Course */}

                    <div className="relative">

                        <BookOpen
                            size={16}
                            className="
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <select

                            value={courseFilter}

                            onChange={(e) =>
                                setCourseFilter(e.target.value)
                            }

                            className="
                                appearance-none
                                pl-10
                                pr-8
                                py-3
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                focus:ring-2
                                focus:ring-indigo-500
                                outline-none
                                min-w-[190px]
                            "

                        >

                            <option value="">
                                All Courses
                            </option>

                            {

                                courses.map((course) => (

                                    <option
                                        key={course.id}
                                        value={course.id}
                                    >

                                        {course.course_name}

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    {/* Status */}

                    <div className="relative">

                        <Filter
                            size={16}
                            className="
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <select

                            value={statusFilter}

                            onChange={(e) =>
                                setStatusFilter(e.target.value)
                            }

                            className="
                                appearance-none
                                pl-10
                                pr-8
                                py-3
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                focus:ring-2
                                focus:ring-indigo-500
                                outline-none
                                min-w-[170px]
                            "

                        >

                            <option value="">
                                All Status
                            </option>

                            <option value="Pending">
                                Pending
                            </option>

                            <option value="Submitted">
                                Submitted
                            </option>

                            <option value="Completed">
                                Completed
                            </option>

                        </select>

                    </div>

                    {/* Sort */}

                    <div className="relative">

                        <ArrowUpDown
                            size={16}
                            className="
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <select

                            value={sort}

                            onChange={(e) =>
                                setSort(e.target.value)
                            }

                            className="
                                appearance-none
                                pl-10
                                pr-8
                                py-3
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                focus:ring-2
                                focus:ring-indigo-500
                                outline-none
                                min-w-[180px]
                            "

                        >

                            <option value="">
                                Default Sort
                            </option>

                            <option value="title">
                                Title A-Z
                            </option>

                            <option value="-title">
                                Title Z-A
                            </option>

                            <option value="due_date">
                                Due Date ↑
                            </option>

                            <option value="-due_date">
                                Due Date ↓
                            </option>

                        </select>

                    </div>

                </div>

                {

                    canCreate && (

                        <button

                            onClick={onAdd}

                            className="
                                flex
                                items-center
                                gap-2
                                px-6
                                h-12
                                rounded-2xl
                                bg-gradient-to-r
                                from-indigo-600
                                to-violet-600
                                text-white
                                font-semibold
                                shadow-md
                                hover:shadow-xl
                                hover:scale-105
                                transition-all
                            "

                        >

                            <Plus size={18}/>

                            Add Assignment

                        </button>

                    )

                }

            </div>

        </div>

    );

}

export default AssignmentToolbar;