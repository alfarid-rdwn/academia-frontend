function DashboardSkeleton() {

    return (

        <div className="animate-pulse space-y-6">

            <div className="h-40 rounded-3xl bg-gray-200"/>

            <div className="grid grid-cols-12 gap-6">

                <div className="col-span-4 h-64 rounded-3xl bg-gray-200"/>

                <div className="col-span-8 h-64 rounded-3xl bg-gray-200"/>

            </div>

            <div className="grid grid-cols-12 gap-6">

                <div className="col-span-8 h-[520px] rounded-3xl bg-gray-200"/>

                <div className="col-span-4 space-y-6">

                    <div className="h-64 rounded-3xl bg-gray-200"/>

                    <div className="h-64 rounded-3xl bg-gray-200"/>

                </div>

            </div>

        </div>

    );

}

export default DashboardSkeleton;