import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { courseAPI } from "../services/api";

import {
  BookOpen,
  CheckCircle,
  Award,
  PlayCircle,
  ChevronRight,
  Activity,
  CalendarDays,
  Bell,
  Clock
} from "lucide-react";



export default function Dashboard() {


const [courses,setCourses]=useState([]);

const [loading,setLoading]=useState(true);



const user =
JSON.parse(
localStorage.getItem("user") || "{}"
);



useEffect(()=>{


courseAPI.getAll(user.id)

.then(res=>{

setCourses(res.data);

setLoading(false);

});


},[user.id]);






const enrolled =
courses.filter(
c=>c.enrolled
);


const completedCount =
enrolled.filter(
c=>c.completed
).length;






if(loading)

return (

<div className="loading-state">

Loading dashboard...

</div>

);








return(


<div className="dashboard-layout">



{/* LEFT SIDE */}


<div className="dashboard-overview">





<div className="welcome-banner glass-panel">


<div className="welcome-content">


<h1>

Welcome back,

<span className="gradient-text">

 {" "+user.name}!

</span>


</h1>



<p>

Keep learning and achieve your goals.
You have {enrolled.length-completedCount}
 courses in progress.

</p>



</div>





<div className="welcome-illustration">

<Activity

size={80}

color="var(--primary)"

opacity={0.2}

/>

</div>


</div>










<div className="stats-cards-grid">



<div className="stat-card glass-panel interactive">


<div className="stat-card-icon icon-blue">

<BookOpen size={24}/>

</div>


<div className="stat-card-details">


<span className="stat-card-count">

{enrolled.length}

</span>


<span className="stat-card-label">

Enrolled Courses

</span>


</div>


</div>








<div className="stat-card glass-panel interactive">


<div className="stat-card-icon icon-green">

<CheckCircle size={24}/>

</div>



<div>


<span className="stat-card-count">

{completedCount}

</span>


<span className="stat-card-label">

Completed Courses

</span>


</div>


</div>









<div className="stat-card glass-panel interactive">


<div className="stat-card-icon icon-purple">

<Award size={24}/>

</div>



<div>


<span className="stat-card-count">

{courses.length-enrolled.length}

</span>



<span className="stat-card-label">

Available Courses

</span>


</div>



</div>



</div>









<div className="dashboard-section">



<div className="section-header-flex">


<h2>

Continue Learning

</h2>



<Link

to="/courses"

className="link-primary"

>


Browse Catalog

<ChevronRight size={16}/>


</Link>



</div>








{
enrolled.length===0

?


<div className="empty-state glass-panel">


<BookOpen size={45}/>


<h3>

No courses yet

</h3>



<p>

Start learning today.

</p>



<Link

to="/courses"

className="btn-primary"

>

Explore Courses

</Link>



</div>



:




<div className="enrolled-list">



{


enrolled.map(course=>(



<Link

key={course.id}

to={`/courses/${course.id}`}

className="enrolled-item glass-panel interactive"

>



<div className="enrolled-icon">


<PlayCircle size={28}/>


</div>




<div className="enrolled-details">



<h4>

{course.title}

</h4>



<span className="enrolled-meta">


{course.type}

 • 

 {course.instructor}


</span>





<div className="progress-bar-container">



<div

className="progress-bar-fill"

style={{

width:
`${Math.round(
course.progressPercentage || 0
)}%`

}}

>


</div>


</div>





<span className="progress-text">


{
Math.round(
course.progressPercentage || 0
)
}% progress


</span>



</div>


</Link>



))

}



</div>


}





</div>




</div>










{/* RIGHT SIDE */}



<div className="dashboard-right">






{/* CALENDAR */}


<div className="calendar-card glass-panel">



<div className="calendar-header">


<h3>

<CalendarDays/>

Calendar

</h3>


</div>





<h4 className="calendar-month">

July 2026

</h4>





<div className="calendar-grid">


{

[
"Sun","Mon","Tue",
"Wed","Thu","Fri","Sat"

].map(d=>

<span key={d}>

{d}

</span>

)

}




{

Array.from(
{length:31},
(_,i)=>


<div

key={i}

className={
i+1===4
?
"calendar-date active-date"
:
"calendar-date"
}

>

{i+1}

</div>


)


}



</div>






<div className="event-list">



<div className="event-item">


<Clock size={18}/>


<div>

Java Quiz

<p>

10:00 AM

</p>


</div>


</div>





<div className="event-item">


<Clock size={18}/>


<div>

Project Submission

<p>

Tomorrow

</p>


</div>


</div>




</div>



</div>










{/* ANNOUNCEMENTS */}


<div className="announcement-card glass-panel">


<h3>

<Bell/>

Announcements

</h3>





<div className="notice">


🚀 New Course Available


<p>

React Advanced course added.

</p>


</div>






<div className="notice">


🏆 Certificate Update


<p>

Complete courses to unlock certificates.

</p>


</div>




</div>






</div>






</div>


);


}