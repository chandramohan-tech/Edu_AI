import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCountUp } from "../hooks/useAnimations";
import Skeleton from "../components/Skeleton";

function AnimatedStat({ value }) {
    const animated = useCountUp(value, 1100);
    return <>{animated}</>;
}

function Courses() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    function loadCourses() {

        axios.get("https://edu-ai-7ip7.onrender.com/api/courses/")
            .then(function (response) {
                setCourses(response.data);
            })
            .catch(function (error) {
                console.log(error);
            })
            .finally(function () {
                setLoading(false);
            });
    }

    useEffect(function () {
        loadCourses();
    }, []);

    function startLearning(course) {

        navigate("/course-learning", {
            state: {
                course: course
            }
        });
    }

    return (
        <div className="dashboard hero-orchestrated">

            <div className="dashboard-header card-lift">

                <div>
                    <p className="small-title hero-pill">
                        STUDENT LEARNING
                    </p>

                    <h1 className="hero-headline">
                        My Courses 📚
                    </h1>

                    <p className="hero-subtext">
                        Continue your learning journey with EduAI.
                    </p>
                </div>

                <div className="header-icon floating-element hero-card-enter">
                    🤖
                </div>

            </div>


            <div className="stats hero-card-enter">

                <div className="new-stat purple-stat card-lift">

                    <span className="new-stat-icon">
                        📚
                    </span>

                    <div>
                        <p>Total Courses</p>
                        <h2><AnimatedStat value={courses.length} /></h2>
                    </div>

                </div>

            </div>


            {loading ? (
                <div className="courses-grid">
                    <Skeleton height="240px" borderRadius="20px" />
                    <Skeleton height="240px" borderRadius="20px" />
                    <Skeleton height="240px" borderRadius="20px" />
                </div>
            ) : (
                <div className="courses-grid">

                    {courses.map(function (course) {

                        return (

                            <div
                                className="modern-card course-card card-lift"
                                key={course.id}
                            >

                                <div className="card-title">

                                    <div>
                                        <p className="small-title">
                                            COURSE
                                        </p>

                                        <h2>
                                            {course.name}
                                        </h2>
                                    </div>

                                    <span className="round-icon">
                                        📖
                                    </span>

                                </div>

                                <p>
                                    {course.description}
                                </p>


                                <div className="progress-info">

                                    <span>
                                        Progress
                                    </span>

                                    <strong>
                                        {course.progress}%
                                    </strong>

                                </div>


                                <div className="modern-progress">

                                    <div
                                        className="quiz-progress-bar-animated"
                                        style={{
                                            width: `${course.progress}%`
                                        }}
                                    ></div>

                                </div>


                                <button
                                    className="primary-button btn-shine"
                                    onClick={() =>
                                        startLearning(course)
                                    }
                                >
                                    {course.progress === 100
                                        ? "✓ Completed"
                                        : "Continue Learning →"}
                                </button>

                            </div>

                        );

                    })}

                </div>
            )}

        </div>
    );
}

export default Courses;
