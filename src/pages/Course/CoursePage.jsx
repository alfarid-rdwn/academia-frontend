import { useEffect, useState } from "react";
import api from "../../services/api";

import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";

function CoursePage() {

    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [lastPage, setLastPage] = useState(1);

    const [search, setSearch] = useState("");

    const [sort, setSort] = useState("");

    const [semester, setSemester] = useState("");
    
            const [credits, setCredits] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const isEditing = editingId !== null;

    const [formData, setFormData] = useState({
        course_code: "",
        course_name: "",
        lecturer: "",
        credits: "",
        semester: "",
        class: ""
    });

    async function fetchCourses() {

        try {
    
            setLoading(true);
    
            const response = await api.get("/courses", {
                params: {
                    search,
                    page: currentPage,
                    sort,
                    semester,
                    credits
                }
            });
    
            setCourses(response.data.data);
    
            setLastPage(response.data.meta.last_page);
    
        } catch (error) {
    
            console.error(error);
    
        } finally {
    
            setLoading(false);
    
        }
    
    }

    async function createCourse() {

        try {
    
            await api.post("/courses", formData);
    
            setCurrentPage(1);
    
            setShowForm(false);
    
            setEditingId(null);
    
            setFormData({
                course_code: "",
                course_name: "",
                lecturer: "",
                credits: "",
                semester: "",
                class: ""
            });
    
            alert("Course created successfully.");
    
        } catch (error) {
    
            console.error(error);
    
            alert("Failed to create course.");
    
        }
    
    }
    


    function editCourse(course) {

        setEditingId(course.id);
    
        setShowForm(true);
    
        setFormData({
            course_code: course.course_code,
            course_name: course.course_name,
            lecturer: course.lecturer,
            credits: course.credits,
            semester: course.semester,
            class: course.class
        });
    
    }


    async function updateCourse() {

        try {
    
            await api.put(`/courses/${editingId}`, formData);
    
            setCurrentPage(1);
    
            setEditingId(null);
    
            setShowForm(false);
    
            setFormData({
                course_code: "",
                course_name: "",
                lecturer: "",
                credits: "",
                semester: "",
                class: ""
            });
    
            alert("Course updated successfully.");
    
        } catch (error) {
    
            console.error(error);
    
            alert("Failed to update course.");
    
        }
    
    }

    async function deleteCourse(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this course?"
        );
    
        if (!confirmDelete) return;
    
        try {
    
            await api.delete(`/courses/${id}`);
    
            if (currentPage > 1) {
                setCurrentPage(1);
            } else {
                fetchCourses();
            }
    
            alert("Course deleted successfully.");
    
        } catch (error) {
    
            console.error(error);
    
            alert("Failed to delete course.");
    
        }
    
    }

    useEffect(() => {
        fetchCourses();
    }, [
        search,
        currentPage,
        sort,
        semester,
        credits
    ]);

    return (

        <div style={{ display: "flex" }}>

            <Sidebar />

            <div style={{ flex: 1 }}>

                <Navbar />

                <div style={{ padding: "30px" }}>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "20px"
                    }}
                >


                        <h1>Courses</h1>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                alignItems: "center"
                        }}
                
                >   

<input
    type="text"
    placeholder="Search course..."
    value={search}
    onChange={(e) => {

        setSearch(e.target.value);

        setCurrentPage(1);

    }}
    style={{
        padding: "8px",
        width: "220px"
    }}
/>

<select
    value={sort}
    onChange={(e) => {

        setSort(e.target.value);

        setCurrentPage(1);

    }}
    style={{
        padding: "8px"
    }}
>

    <option value="">Default</option>

    <option value="course_code">
        Course Code (A-Z)
    </option>

    <option value="-course_code">
        Course Code (Z-A)
    </option>

    <option value="course_name">
        Course Name (A-Z)
    </option>

    <option value="-course_name">
        Course Name (Z-A)
    </option>

    <option value="credits">
        Credits (Low-High)
    </option>

    <option value="-credits">
        Credits (High-Low)
    </option>

    <option value="semester">
        Semester (Low-High)
    </option>

    <option value="-semester">
        Semester (High-Low)
    </option>

</select>

<select
    value={semester}
    onChange={(e) => {

        setSemester(e.target.value);

        setCurrentPage(1);

    }}
>

    <option value="">All Semester</option>

    <option value="Semester 1">Semester 1</option>
    <option value="Semester 2">Semester 2</option>
    <option value="Semester 3">Semester 3</option>
    <option value="Semester 4">Semester 4</option>
    <option value="Semester 5">Semester 5</option>
    <option value="Semeseter 6">Semester 6</option>
    <option value="Semester 7">Semester 7</option>
    <option value="Semester 8">Semester 8</option>

</select>


<select
    value={credits}
    onChange={(e) => {

        setCredits(e.target.value);

        setCurrentPage(1);

    }}
>

    <option value="">All Credits</option>

    <option value="2">2 Credits</option>
    <option value="3">3 Credits</option>
    <option value="4">4 Credits</option>

</select>


                        <button onClick={() => setShowForm(true)}>
                            + Add Course
                        </button>

                    </div>

                </div>

                    {
                        showForm && (

                            <div
                                style={{
                                    border: "1px solid #ddd",
                                    padding: "20px",
                                    marginBottom: "20px",
                                    borderRadius: "8px"
                                }}
                            >

                                <h3>
                                    {isEditing ? "Edit Course" : "Add Course"}  
                                </h3>

                                <input
                                    placeholder="Course Code"
                                    value={formData.course_code}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            course_code: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <input
                                    placeholder="Course Name"
                                    value={formData.course_name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            course_name: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <input
                                    placeholder="Lecturer"
                                    value={formData.lecturer}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            lecturer: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <input
                                    type="number"
                                    placeholder="Credits"
                                    value={formData.credits}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            credits: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <input
                                    placeholder="Semester"
                                    value={formData.semester}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            semester: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <input
                                    placeholder="Class"
                                    value={formData.class}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            class: e.target.value
                                        })
                                    }
                                />

                                <br /><br />

                                <button
                                    onClick={() => {

                                         if (isEditing) {
                                             updateCourse();
                                        } else {
                                             createCourse();
                                        }

                                }}
                        >
                            {isEditing ? "Update" : "Save"}
                        </button>

                                {" "}

                                <button onClick={() => setShowForm(false)}>
                                    Cancel
                                </button>

                            </div>

                        )
                    }

                    <table
                        border="1"
                        cellPadding="10"
                        width="100%"
                    >

                        <thead>

                            <tr>

                                <th>Code</th>
                                <th>Name</th>
                                <th>Lecturer</th>
                                <th>Credits</th>
                                <th>Semester</th>
                                <th>Class</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

    {loading ? (

        <tr>

            <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                Loading courses...
            </td>

        </tr>

    ) : courses.length === 0 ? (

        <tr>

            <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                No courses found.
            </td>

        </tr>

    ) : (

        courses.map((course) => (

            <tr key={course.id}>

                <td>{course.course_code}</td>
                <td>{course.course_name}</td>
                <td>{course.lecturer}</td>
                <td>{course.credits}</td>
                <td>{course.semester}</td>
                <td>{course.class}</td>

                <td>

                    <button onClick={() => editCourse(course)}>
                        Edit
                    </button>

                    {" "}

                    <button onClick={() => deleteCourse(course.id)}>
                        Delete
                    </button>

                </td>

            </tr>

        ))

    )}

</tbody>

                    </table>
                
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "15px",
                            marginTop: "20px"
                        }}
                    >

                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
            ← Previous
        </button>

                <span>
                    Page {currentPage} of {lastPage}
                </span>

        <button
            disabled={currentPage === lastPage}
            onClick={() => setCurrentPage(currentPage + 1)}
        >
        Next →
    </button>

</div>  


                </div>

            </div>

        </div>

    );

}

export default CoursePage;