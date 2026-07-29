import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import api from "../../services/api";

import MainLayout from "../../components/layout/MainLayout";
import PageWrapper from "../../components/common/PageWrapper";

import ScheduleHero from "../../components/schedule/ScheduleHero";
import ScheduleOverview from "../../components/schedule/ScheduleOverview";
import WeekNavigation from "../../components/schedule/WeekNavigation";
import WeeklyTimeline from "../../components/schedule/WeeklyTimeline";

import ScheduleFormModal from "../../components/schedule/ScheduleFormModal";
import DeleteScheduleModal from "../../components/schedule/DeleteScheduleModal";

import ScheduleSkeleton from "../../components/schedule/ScheduleSkeleton";
import ScheduleEmpty from "../../components/schedule/ScheduleEmpty";

import { pageMotion } from "../../animations/pageMotion";

function SchedulePage() {

    const [schedules, setSchedules] = useState([]);
    const [courses, setCourses] = useState([]);
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [selectedDay, setSelectedDay] = useState("Monday");

    const [selectedSchedule, setSelectedSchedule] = useState(null);

    const [showFormModal, setShowFormModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    

    useEffect(() => {
        fetchSchedules();
        fetchCourses();
        fetchUser();
    }, []);

    async function fetchSchedules() {

        try {

            setLoading(true);

            const response = await api.get("/schedules");

            setSchedules(response.data.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    async function fetchCourses() {

        try {

            const response = await api.get("/courses");

            setCourses(response.data.data);

        } catch (error) {

            console.error(error);

        }

    }

    async function fetchUser() {

        try {

            const response = await api.get("/user");

            setUser(response.data);

        } catch (error) {

            console.error(error);

        }

    }

    async function handleDelete() {

        if (!selectedSchedule) return;

        try {

            await api.delete(`/schedules/${selectedSchedule.id}`);

            setShowDeleteModal(false);
            setSelectedSchedule(null);

            fetchSchedules();

        } catch (error) {

            console.error(error);

        }

    }

    const filteredSchedules = schedules.filter(
        (schedule) => schedule.day === selectedDay
    );

    const totalClasses = schedules.length;

    const todayName = new Date().toLocaleDateString("en-US", {
        weekday: "long",
    });

    const todayClasses = schedules.filter(
        (schedule) => schedule.day === todayName
    ).length;

    const weeklyHours = schedules.reduce((total, schedule) => {

        const start = new Date(`1970-01-01T${schedule.start_time}`);
        const end = new Date(`1970-01-01T${schedule.end_time}`);

        return total + ((end - start) / 1000 / 60 / 60);

    }, 0);

    const displayWeeklyHours =
        Number.isInteger(weeklyHours)
            ? weeklyHours
            : weeklyHours.toFixed(1);

            const days = [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ];
        
            function handlePrevious() {
        
                const index = days.indexOf(selectedDay);
            
                if (index > 0) {
            
                    setSelectedDay(days[index - 1]);
            
                }
            
            }
        
            function handleNext() {

                const index = days.indexOf(selectedDay);
            
                if (index < days.length - 1) {
            
                    setSelectedDay(days[index + 1]);
            
                }
            
            }

    return (

        <MainLayout>

            <PageWrapper>

                <motion.div {...pageMotion}>

                    <ScheduleHero
                        totalClasses={totalClasses}
                        canCreate={
                            user?.role === "admin" ||
                            user?.role === "lecturer"
                        }

                        onAdd={() => {

                            setSelectedSchedule(null);

                            setShowFormModal(true);

                        }}

                    />

                    <ScheduleOverview

                        totalClasses={totalClasses}
                        todayClasses={todayClasses}
                        weeklyHours={displayWeeklyHours}

                    />

                    <WeekNavigation

                        selectedDay={selectedDay}
                        onSelectDay={setSelectedDay}
                        onPrevious={handlePrevious}
                        onNext={handleNext}

                    />

                    {

                        loading ? (

                            <ScheduleSkeleton />

                        ) : filteredSchedules.length === 0 ? (

                            <ScheduleEmpty />

                        ) : (

                            <WeeklyTimeline

                                schedules={filteredSchedules}
                                user={user}

                                onView={(schedule) => {

                                    console.log(schedule);

                                }}

                                onEdit={(schedule) => {

                                    setSelectedSchedule(schedule);

                                    setShowFormModal(true);

                                }}

                                onDelete={(schedule) => {

                                    setSelectedSchedule(schedule);

                                    setShowDeleteModal(true);

                                }}

                            />

                        )

                    }

                    <ScheduleFormModal

                        open={showFormModal}

                        schedule={selectedSchedule}

                        courses={courses}

                        onClose={() => {

                            setShowFormModal(false);

                            setSelectedSchedule(null);

                        }}

                        onSuccess={() => {

                            fetchSchedules();

                            setShowFormModal(false);

                            setSelectedSchedule(null);

                        }}

                    />

                    <DeleteScheduleModal

                        open={showDeleteModal}

                        schedule={selectedSchedule}

                        onClose={() => {

                            setShowDeleteModal(false);

                            setSelectedSchedule(null);

                        }}

                        onConfirm={handleDelete}

                    />

                </motion.div>

            </PageWrapper>

        </MainLayout>

    );

}

export default SchedulePage;