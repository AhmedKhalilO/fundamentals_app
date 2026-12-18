//import "./course-card.css";
import { useState } from "react";

function CourseCard({ id, title = "unknow", lessons, price = 0, challenges = "false", isSpecial = "false", description = null, children }) {


  const lessonsText = lessons === undefined ? "This Course No Lessons" : ` Lessons number is ${lessons}`;

  const [isVisible, setVisibility] = useState(false);

  return (
    <div className="course-card" id={`card-${id}`}>
      <h3>{title}</h3>
      <p className="lessons-count">{lessonsText}</p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} DT</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "Has challenges"}</span>
      </div>

      {/*   {isSpecial ?<span>Special Course</span> : null } */}
      {isSpecial && <span className="special">Special</span>}

      {description !== null &&
        <button type="button" onClick={() => setVisibility(!isVisible)}> {isVisible ? "Hide Description" : "Show Description"} </button>
      }
      {isVisible && <p>{description}</p>}

      {children}

    </div>
  );

}

export default CourseCard;