import { BookOpen, PlusCircle } from "lucide-react";

function AssignmentEmpty({ onCreate }) {
    return (
        <div
            className="
                bg-white
                rounded-3xl
                border
                border-dashed
                border-slate-300
                p-14
                flex
                flex-col
                items-center
                justify-center
                text-center
            "
        >
            <div
                className="
                    w-20
                    h-20
                    rounded-full
                    bg-indigo-100
                    flex
                    items-center
                    justify-center
                    mb-6
                "
            >
                <BookOpen
                    size={38}
                    className="text-indigo-600"
                />
            </div>

            <h2 className="text-2xl font-bold">
                No Assignment Found
            </h2>

            <p className="text-slate-500 mt-3 max-w-md">
                You don't have any assignments yet.
                Create your first assignment to start tracking deadlines.
            </p>

            {onCreate && (
                <button
                    onClick={onCreate}
                    className="
                        mt-8
                        flex
                        items-center
                        gap-2
                        bg-indigo-600
                        hover:bg-indigo-700
                        text-white
                        px-6
                        py-3
                        rounded-xl
                        transition
                    "
                >
                    <PlusCircle size={18} />
                    Create Assignment
                </button>
            )}
        </div>
    );
}

export default AssignmentEmpty;