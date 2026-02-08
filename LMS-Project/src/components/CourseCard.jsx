function CourseCard({course}){
 return(
  <div style={{border:"1px solid #ccc",margin:"10px",padding:"10px"}}>
   <h3>{course.title}</h3>
   <p>{course.instructor}</p>
  </div>
 );
}
export default CourseCard;