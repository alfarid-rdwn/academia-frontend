import { CalendarX2 } from "lucide-react";

function ScheduleEmpty() {

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-md
                py-24
                text-center
            "
        >

            <CalendarX2

                size={70}

                className="mx-auto text-slate-300"

            />

            <h3
                className="
                    mt-6
                    text-2xl
                    font-bold
                "
            >

                No Schedule Found

            </h3>

            <p
                className="
                    mt-2
                    text-slate-500
                "
            >

                Try another filter or create a new schedule.

            </p>

        </div>

    );

}

export default ScheduleEmpty;