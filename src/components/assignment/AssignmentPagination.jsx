import { ChevronLeft, ChevronRight } from "lucide-react";

function AssignmentPagination({
    currentPage,
    lastPage,
    onPrevious,
    onNext,
}) {
    if (lastPage <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-5 mt-10">

            <button
                onClick={onPrevious}
                disabled={currentPage === 1}
                className="
                    flex
                    items-center
                    gap-2
                    px-5
                    py-3
                    rounded-xl
                    border
                    bg-white
                    hover:bg-slate-50
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    transition
                "
            >
                <ChevronLeft size={18} />
                Previous
            </button>

            <div className="px-5 py-3 rounded-xl bg-indigo-50 font-semibold text-indigo-700">
                Page {currentPage} of {lastPage}
            </div>

            <button
                onClick={onNext}
                disabled={currentPage === lastPage}
                className="
                    flex
                    items-center
                    gap-2
                    px-5
                    py-3
                    rounded-xl
                    border
                    bg-white
                    hover:bg-slate-50
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    transition
                "
            >
                Next
                <ChevronRight size={18} />
            </button>

        </div>
    );
}

export default AssignmentPagination;