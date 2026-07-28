import {

    ClipboardList,
    Clock3,
    CheckCircle2,
    AlertTriangle,

} from "lucide-react";

function AssignmentOverview({

    total,
    dueToday,
    completed,
    overdue,

}) {

    const cards = [

        {

            title:"Total",

            value:total,

            icon:ClipboardList,

            color:"indigo",

        },

        {

            title:"Due Today",

            value:dueToday,

            icon:Clock3,

            color:"orange",

        },

        {

            title:"Completed",

            value:completed,

            icon:CheckCircle2,

            color:"green",

        },

        {

            title:"Overdue",

            value:overdue,

            icon:AlertTriangle,

            color:"red",

        }

    ];

    return (

        <div className="grid grid-cols-4 gap-6">

            {

                cards.map((card)=>{

                    const Icon=card.icon;

                    return(

                        <div

                            key={card.title}

                            className="
                                bg-white
                                rounded-3xl
                                p-6
                                shadow-sm
                                border
                                hover:shadow-lg
                                transition
                            "

                        >

                            <div className="flex justify-between">

                                <div>

                                    <p className="text-slate-500">

                                        {card.title}

                                    </p>

                                    <h2 className="text-4xl font-bold mt-2">

                                        {card.value}

                                    </h2>

                                </div>

                                <div
                                    className={`
                                        w-14
                                        h-14
                                        rounded-2xl
                                        flex
                                        items-center
                                        justify-center
                                        bg-${card.color}-100
                                    `}
                                >

                                    <Icon
                                        className={`
                                            text-${card.color}-600
                                        `}
                                    />

                                </div>

                            </div>

                        </div>

                    )

                })

            }

        </div>

    )

}

export default AssignmentOverview;