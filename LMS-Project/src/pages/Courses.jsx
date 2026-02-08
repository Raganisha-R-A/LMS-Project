import courses from "../data/courses";
import CourseCard from "../components/CourseCard";

function Courses(){
 return(
  <div>
   <h2>All Courses</h2>
   {courses.map((c)=>(
    <CourseCard key={c.id} course={c}/>
   ))}
  </div>
 );
}

export default Courses;