function ScheduleSkeleton() {

    return (

        <div className="space-y-6 mt-8">

            {

                [...Array(4)].map((_, index)=>(

                    <div

                        key={index}

                        className="
                            h-44
                            rounded-3xl
                            bg-slate-200
                            animate-pulse
                        "

                    />

                ))

            }

        </div>

    );

}

export default ScheduleSkeleton;