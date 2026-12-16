import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";
import CoursesFilter from "./components/CoursesFilter";
import { Routes, Route } from "react-router";

//Import Pages 
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";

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
      <Header />
      <main>
        <Routes>
          <Route path="/about" element={<About/>} />
          <Route path="/courses" element={<Courses/>} />
          <Route path="/register" element={<Register/>} />

        </Routes>

        <Stats courses={allFilteredCourses} />

        <CoursesFilter search={search} setSearch={setSearch}
          typeFilter={typeFilter} setTypeFilter={setTypeFilter}
          specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} />

        {/* <div className="courses-search">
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

            <button type="button" onClick={() => {
              setSearch("");
              setTypeFilter("all");
              setSpecialOnly(false);
            }}
              disabled={search === "" && typeFilter === "all" && !specialOnly}>Reset</button>

          </div>
        </div> */}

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
