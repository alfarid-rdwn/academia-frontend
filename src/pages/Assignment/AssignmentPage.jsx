import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import api from "../../services/api";

import MainLayout from "../../components/layout/MainLayout";
import PageWrapper from "../../components/common/PageWrapper";

import AssignmentHero from "../../components/assignment/AssignmentHero";
import AssignmentToolbar from "../../components/assignment/AssignmentToolbar";
import AssignmentList from "../../components/assignment/AssignmentList";
import AssignmentPagination from "../../components/assignment/AssignmentPagination";
import AssignmentFormModal from "../../components/assignment/AssignmentFormModal";
import DeleteAssignmentModal from "../../components/assignment/DeleteAssignmentModal";
import AssignmentDetailModal from "../../components/assignment/AssignmentDetailModal";
import { pageMotion } from "../../animations/pageMotion";
import Swal from "sweetalert2";

function AssignmentPage() {

    const [assignments, setAssignments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [sort, setSort] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    const [showModal, setShowModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);

    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [detailModal, setDetailModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {

        fetchAssignments();

    }, [

        search,
        courseFilter,
        statusFilter,
        sort,
        currentPage,

    ]);

    useEffect(() => {

        fetchCourses();
        fetchUser();

    }, []);

    async function fetchAssignments() {

        try {

            setLoading(true);

            const response = await api.get("/assignments", {

                params: {

                    search,
                    course_id: courseFilter,
                    status: statusFilter,
                    sort,
                    page: currentPage,

                },

            });

            setAssignments(response.data.data);

            if (response.data.meta) {

                setLastPage(response.data.meta.last_page);

            }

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

    function handleDelete(assignment) {

        setSelectedAssignment(assignment);

        setDeleteModal(true);

    }

    async function confirmDelete() {

        if (!selectedAssignment) return;

        try {

            setDeleting(true);

            await api.delete(
                `/assignments/${selectedAssignment.id}`
            );

            await fetchAssignments();

            setDeleteModal(false);

            setSelectedAssignment(null);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setDeleting(false);

        }

    }

    async function handleSubmitAssignment(assignment) {

        const { value: file } = await Swal.fire({
    
            title: "Submit Assignment",
    
            text: "Enter your submission link or filename.",
    
            input: "text",
    
            inputPlaceholder:
                "https://drive.google.com/... atau tugas.pdf",
    
            showCancelButton: true,
    
            confirmButtonText: "Submit",
    
            cancelButtonText: "Cancel",
    
            confirmButtonColor: "#4F46E5",
    
            cancelButtonColor: "#94A3B8",
    
            reverseButtons: true,
    
            width: 520,
    
            inputValidator: (value) => {
    
                if (!value) {
    
                    return "Submission cannot be empty.";
    
                }
    
            }
    
        });
    
        if (!file) return;
    
        try {
    
            await api.post("/submissions", {
    
                assignment_id: assignment.id,
    
                submission_file: file,
    
            });
    
            await Swal.fire({
    
                icon: "success",
    
                title: "Assignment Submitted!",
    
                text: "Your assignment has been submitted successfully.",
    
                confirmButtonColor: "#4F46E5",
    
                timer: 1800,
    
                showConfirmButton: false,
    
            });
    
            fetchAssignments();
    
        }
    
        catch (error) {
    
            console.error(error);
    
            await Swal.fire({
    
                icon: "error",
    
                title: "Submission Failed",
    
                text:
                    error.response?.data?.message ??
                    "Something went wrong.",
    
                confirmButtonColor: "#EF4444",
    
            });
    
        }
    
    }

    const pending = assignments.filter(
        assignment =>
            assignment.status?.toLowerCase() === "pending"
    ).length;
    
    const completed = assignments.filter(
        assignment =>
            assignment.status?.toLowerCase() === "completed"
    ).length;
    
    const dueToday = assignments.filter((assignment) => {
    
        if (!assignment.due_date) return false;
    
        const today = new Date()
            .toISOString()
            .slice(0, 10);
    
        return assignment.due_date.slice(0, 10) === today;
    
    }).length;
    
    return (

        <MainLayout>

            <PageWrapper>

                <motion.div {...pageMotion}>

                    <AssignmentHero

                        total={assignments.length}

                        pending={pending}

                        completed={completed}

                        dueToday={dueToday}

                        canCreate={
                            user?.role === "admin" ||
                            user?.role === "lecturer"
                        }

                        onAdd={() => {

                            setSelectedAssignment(null);

                            setShowModal(true);

                        }}

                    />

                    <AssignmentToolbar

                        search={search}
                        setSearch={setSearch}

                        courseFilter={courseFilter}
                        setCourseFilter={setCourseFilter}

                        statusFilter={statusFilter}
                        setStatusFilter={setStatusFilter}

                        sort={sort}
                        setSort={setSort}

                        courses={courses}

                        canCreate={
                            user?.role === "admin" ||
                            user?.role === "lecturer"
                        }

                        onAdd={() => {

                            setSelectedAssignment(null);

                            setShowModal(true);

                        }}

                    />

                    <AssignmentList

                        assignments={assignments}

                        loading={loading}

                        user={user}

                        onView={(assignment) => {

                            setSelectedAssignment(assignment);

                            setDetailModal(true);

                        }}

                        onEdit={(assignment) => {

                            setSelectedAssignment(assignment);

                            setShowModal(true);

                        }}

                        onDelete={handleDelete}

                        onSubmit={handleSubmitAssignment}

                    />

                    <AssignmentPagination

                        currentPage={currentPage}

                        lastPage={lastPage}

                        onPrevious={() =>
                            setCurrentPage(page => page - 1)
                        }

                        onNext={() =>
                            setCurrentPage(page => page + 1)
                        }

                    />

                    <AssignmentFormModal

                        open={showModal}

                        assignment={selectedAssignment}

                        courses={courses}

                        onClose={() => {

                            setShowModal(false);

                            setSelectedAssignment(null);

                        }}

                        onSuccess={() => {

                            setShowModal(false);

                            fetchAssignments();

                        }}

                    />

                    <DeleteAssignmentModal

                        open={deleteModal}

                        assignment={selectedAssignment}

                        loading={deleting}

                        onClose={() => {

                            setDeleteModal(false);

                            setSelectedAssignment(null);

                        }}

                        onConfirm={confirmDelete}

                    />

<AssignmentDetailModal

open={detailModal}

assignment={selectedAssignment}

onClose={() => {

    setDetailModal(false);

    setSelectedAssignment(null);

}}

/>

                </motion.div>

            </PageWrapper>

        </MainLayout>

    );

}

export default AssignmentPage;