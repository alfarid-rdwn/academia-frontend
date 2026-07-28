import { useEffect, useState } from "react";

import api from "../../services/api";

import MainLayout from "../../components/layout/MainLayout";

import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import TaskCard from "../../components/dashboard/TaskCard";
import NextClassCard from "../../components/dashboard/NextClassCard";
import TodayAgenda from "../../components/dashboard/TodayAgenda";
import UpcomingAssignment from "../../components/dashboard/UpcomingAssignment";
import AcademicStatus from "../../components/dashboard/AcademicStatus";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import PageWrapper from "../../components/common/PageWrapper";


function DashboardPage() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await api.get("/dashboard");

            setDashboard(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    if (!dashboard) {

        return (

            <MainLayout>

                <DashboardSkeleton />

            </MainLayout>

        );

    }

    return (

<MainLayout>

<PageWrapper>

    <WelcomeBanner
        user={JSON.parse(localStorage.getItem("user"))}
        totalCourses={dashboard.total_courses}
        totalAssignments={dashboard.total_assignments}
        nextClass={dashboard.today_schedules?.[0]}
    />

    {/* ROW 1 */}

    <div className="grid grid-cols-12 gap-6 mt-8">

        <div className="col-span-4">

            <TaskCard
                totalAssignments={dashboard.total_assignments}
                totalCourses={dashboard.total_courses}
                totalSchedules={dashboard.total_schedules}
            />

        </div>

        <div className="col-span-8">

            <NextClassCard
                schedules={dashboard.today_schedules}
            />

        </div>

    </div>

    {/* ROW 2 */}

    <div className="grid grid-cols-12 gap-6 mt-8">

        <div className="col-span-8">

            <TodayAgenda
                schedules={dashboard.today_schedules}
            />

        </div>

        <div className="col-span-4 flex flex-col gap-6">

            <AcademicStatus />

            <UpcomingAssignment
                assignments={dashboard.upcoming_assignments}
            />

        </div>

    </div>

</PageWrapper>

        </MainLayout>

    );

}

export default DashboardPage;