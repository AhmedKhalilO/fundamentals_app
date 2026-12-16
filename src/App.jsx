import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {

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

    if(specialOnly && !course.isSpecial){
      return false;
    }
    return true;
  });

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()),
  );

  const typeFilterdCourses = filteredCourses.filter((course) => {
    if (typeFilter === "free") {
      return course.price === 0; // True || False And Function End
    }

    if (typeFilter === "paid") {
      return course.price > 0; // True || False And Function End
    }

    return true;
  });

  const displayedCourses = typeFilterdCourses.filter((course) => {
    if (specialOnly) {
      return course.isSpecial;
    }

    return true;
  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={allFilteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)} />

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

            <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)} />
              Special Courses Only
            </label>

          </div>
        </div>

        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;
