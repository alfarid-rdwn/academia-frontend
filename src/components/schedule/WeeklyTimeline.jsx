import { motion, AnimatePresence } from "framer-motion";

import ScheduleCard from "./ScheduleCard";

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

function WeeklyTimeline({

    schedules = [],

    user,

    onView,

    onEdit,

    onDelete,

}) {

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

                {schedules.map((schedule) => (

                    <ScheduleCard

                        key={schedule.id}

                        schedule={schedule}

                        user={user}

                        onView={onView}

                        onEdit={onEdit}

                        onDelete={onDelete}

                    />

                ))}

            </AnimatePresence>

        </motion.div>

    );

}

export default WeeklyTimeline;