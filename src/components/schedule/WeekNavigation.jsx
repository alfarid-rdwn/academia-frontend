import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

function WeekNavigation({

    selectedDay = "Monday",

    onSelectDay,

    onPrevious,

    onNext,

}) {

    console.log(typeof onSelectDay);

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

            <div className="flex items-center justify-between">

                {/* Previous */}

                <button

                    onClick={onPrevious}

                    className="
                        flex
                        items-center
                        gap-2
                        px-5
                        py-3
                        rounded-2xl
                        bg-slate-100
                        hover:bg-indigo-100
                        hover:text-indigo-600
                        transition
                    "

                >

                    <ChevronLeft size={18}/>

                    Previous

                </button>

                {/* Days */}

                <div className="flex gap-3 flex-wrap justify-center">

                    {

                        days.map((day)=>(

                            <motion.button

                                key={day}

                                whileHover={{
                                    y:-2
                                }}

                                whileTap={{
                                    scale:.95
                                }}

                                onClick={()=>
                                    onSelectDay(day)
                                }

                                className={`
                                    px-6
                                    py-3
                                    rounded-full
                                    font-medium
                                    transition-all
                                    ${
                                        selectedDay===day
                                        ?
                                        "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg"
                                        :
                                        "bg-slate-100 hover:bg-slate-200 text-slate-600"
                                    }
                                `}
                            >

                                {day.slice(0,3)}

                            </motion.button>

                        ))

                    }

                </div>

                {/* Next */}

                <button

                    onClick={onNext}

                    className="
                        flex
                        items-center
                        gap-2
                        px-5
                        py-3
                        rounded-2xl
                        bg-slate-100
                        hover:bg-indigo-100
                        hover:text-indigo-600
                        transition
                    "

                >

                    Next

                    <ChevronRight size={18}/>

                </button>

            </div>

        </div>

    );

}

export default WeekNavigation;