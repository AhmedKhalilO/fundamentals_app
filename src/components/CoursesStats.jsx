function CoursesStats({ courses }) {

    const totalCourses = courses.length;

    const freeCourses = courses.filter((course)=> (course.price ?? 0) === 0).length;
    const paidCourses = courses.filter((course)=> course.price ?? 0 > 0).length;
    const specialCourses = courses.filter((course)=> (course.isSpecial ?? true) == true).length;
    return (
        <div className="courses-stats">
            <div>Total Courses : {totalCourses}</div>
            <div>Free Courses : {freeCourses}</div>
            <div>Paid Courses : {paidCourses}</div>
            <div>Special Courses : {specialCourses}</div>

        </div>
    );
}

export default CoursesStats;