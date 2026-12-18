import { useState } from "react";
import CourseCard from "../components/courses/CourseCard";
import courses from "../data/courses";
import Stats from "../components/courses/CoursesStats";
import CoursesFilter from "../components/courses/CoursesFilter";
import "./courses.css";


function Courses() {

    const [search, setSearch] = useState("");

    const [typeFilter, setTypeFilter] = useState("all");

    const [specialOnly, setSpecialOnly] = useState(false);

    const allFilteredCourses = courses.filter((course) => {
        if (!course.title.toLowerCase().includes(search.toLowerCase())) {
            return false;
        }

        if (typeFilter === "free" && course.price !== 0) {
            return false;
        }

        if (typeFilter === "paid" && course.price === 0) {
            return false;
        }

        if (specialOnly && !course.isSpecial) {
            return false;
        }
        return true;
    });

    // const filteredCourses = courses.filter((course) =>
    //   course.title.toLowerCase().includes(search.toLowerCase()),
    // );

    // const typeFilterdCourses = filteredCourses.filter((course) => {
    //   if (typeFilter === "free") {
    //     return course.price === 0; // True || False And Function End
    //   }

    //   if (typeFilter === "paid") {
    //     return course.price > 0; // True || False And Function End
    //   }

    //   return true;
    // });

    const typeFilterdCourses = courses.filter((course) => {
        const matchesSearch = course.title
            .toLowerCase()
            .includes(search.toLowerCase());

        if (!matchesSearch) return false;
        if (typeFilter === "free") return course.price === 0;
        if (typeFilter === "paid") return course.price > 0;

        return true;
    });

    // function resetFilters() {
    //   setSearch("");
    //   setTypeFilter("all");
    //   setSpecialOnly(false);
    // }

    const displayedCourses = typeFilterdCourses.filter((course) => {
        if (specialOnly) {
            return course.isSpecial;
        }

        return true;
    });

    return (
        <>
            <Stats courses={allFilteredCourses} />

            <CoursesFilter search={search} setSearch={setSearch}
                typeFilter={typeFilter} setTypeFilter={setTypeFilter}
                specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} />

            <div className="courses" id="courses">
                {allFilteredCourses.map((course) => {
                    return <CourseCard key={course.id} {...course} />;
                })}
            </div>
         
       
        </>

    );
}

export default Courses;