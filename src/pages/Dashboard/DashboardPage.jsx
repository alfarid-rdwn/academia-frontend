import { useEffect, useState } from "react";

import api from "../../services/api";

import MainLayout from "../../components/layout/MainLayout";

import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import TaskCard from "../../components/dashboard/TaskCard";
import NextClassCard from "../../components/dashboard/NextClassCard";
import TodayAgenda from "../../components/dashboard/TodayAgenda";
import UpcomingAssignment from "../../components/dashboard/UpcomingAssignment";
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

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    return (

        <MainLayout>

            <PageWrapper>

                <WelcomeBanner
                    user={user}
                    totalAssignments={
                        dashboard.total_assignments
                    }
                    nextClass={
                        dashboard.today_schedules?.[0]
                    }
                />

                {/* ROW 1 */}

                <div className="grid grid-cols-12 gap-6 mt-8">

                    <div className="col-span-4">

                        <TaskCard
                            totalAssignments={
                                dashboard.total_assignments
                            }
                            totalSchedules={
                                dashboard.total_schedules
                            }
                            pendingAssignments={
                                dashboard.pending_assignments
                            }
                            completedAssignments={
                                dashboard.completed_assignments
                            }
                        />

                    </div>

                    <div className="col-span-8">

                        <NextClassCard
                            schedules={
                                dashboard.today_schedules
                            }
                        />

                    </div>

                </div>

                {/* ROW 2 */}

                <div className="grid grid-cols-12 gap-6 mt-8">

                    <div className="col-span-8">

                        <TodayAgenda
                            schedules={
                                dashboard.today_schedules
                            }
                        />

                    </div>

                    <div className="col-span-4">

                        <UpcomingAssignment
                            assignments={
                                dashboard.upcoming_assignments
                            }
                        />

                    </div>

                </div>

            </PageWrapper>

        </MainLayout>

    );

}

export default DashboardPage;