import { AnimatePresence, motion } from "framer-motion";

import AssignmentCard from "./AssignmentCard";
import AssignmentEmpty from "./AssignmentEmpty";

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

function AssignmentList({
    assignments = [],
    loading = false,
    user,
    onView,
    onEdit,
    onDelete,
    onSubmit,
}) {

    if (loading) {
        return (
            <div className="mt-10 text-center text-slate-500">
                Loading assignments...
            </div>
        );
    }

    if (assignments.length === 0) {
        return (
            <AssignmentEmpty />
        );
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="
                mt-8
                grid
                grid-cols-1
                lg:grid-cols-2
                xl:grid-cols-2
                gap-6
            "
        >
            <AnimatePresence>
                {assignments.map((assignment) => (
                    <AssignmentCard
                        key={assignment.id}
                        assignment={assignment}
                        user={user}
                        onView={onView}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onSubmit={onSubmit}
                    />
                ))}
            </AnimatePresence>
        </motion.div>
    );
}

export default AssignmentList;