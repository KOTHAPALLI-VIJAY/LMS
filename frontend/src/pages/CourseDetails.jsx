import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  courseAPI,
  progressAPI,
  certificateAPI
} from "../services/api";


import {
  ChevronLeft,
  Play,
  Award,
  CheckCircle
} from "lucide-react";



// COURSE BASED LESSONS

const getCourseLessons = (title)=>{


if(title.includes("Java"))

return [

{title:"Introduction to Java",completed:false},
{title:"JDK Installation",completed:false},
{title:"Variables and Datatypes",completed:false},
{title:"Operators and Conditions",completed:false},
{title:"Functions",completed:false},
{title:"OOP Concepts",completed:false},
{title:"Inheritance and Polymorphism",completed:false},
{title:"Exception Handling",completed:false},
{title:"Collections Framework",completed:false},
{title:"Java Final Project",completed:false}

];





if(title.includes("Spring"))

return [

{title:"Spring Boot Introduction",completed:false},
{title:"Maven Project Setup",completed:false},
{title:"Spring MVC Architecture",completed:false},
{title:"REST API Development",completed:false},
{title:"Spring Data JPA",completed:false},
{title:"MySQL Connection",completed:false},
{title:"Spring Security",completed:false},
{title:"JWT Authentication",completed:false},
{title:"Microservices Basics",completed:false},
{title:"Spring Deployment",completed:false}

];






if(title.includes("React"))

return [

{title:"React Introduction",completed:false},
{title:"JSX Concepts",completed:false},
{title:"Components",completed:false},
{title:"Props and State",completed:false},
{title:"React Hooks",completed:false},
{title:"React Router",completed:false},
{title:"Axios API Calls",completed:false},
{title:"Forms Handling",completed:false},
{title:"React Project",completed:false},
{title:"Deployment",completed:false}

];







if(title.includes("AWS"))

return [

{title:"Cloud Computing Basics",completed:false},
{title:"AWS Account Setup",completed:false},
{title:"IAM Users and Roles",completed:false},
{title:"EC2 Virtual Machines",completed:false},
{title:"S3 Storage",completed:false},
{title:"RDS Database",completed:false},
{title:"AWS Networking",completed:false},
{title:"Security Concepts",completed:false},
{title:"Practice Exam",completed:false},
{title:"AWS Certification Test",completed:false}

];







if(title.includes("System"))

return [

{title:"System Design Introduction",completed:false},
{title:"Client Server Architecture",completed:false},
{title:"Load Balancing",completed:false},
{title:"Database Scaling",completed:false},
{title:"Caching Systems",completed:false},
{title:"Message Queues",completed:false},
{title:"Microservices",completed:false},
{title:"Design Instagram",completed:false},
{title:"Design Netflix",completed:false},
{title:"Final Architecture Project",completed:false}

];






if(title.includes("Google"))

return [

{title:"Google Cloud Overview",completed:false},
{title:"GCP Console Setup",completed:false},
{title:"Compute Engine",completed:false},
{title:"Cloud Storage",completed:false},
{title:"Cloud SQL",completed:false},
{title:"Kubernetes Engine",completed:false},
{title:"Security Management",completed:false},
{title:"Big Data Services",completed:false},
{title:"Architect Practice",completed:false},
{title:"Certification Exam",completed:false}

];


return [];

};







export default function CourseDetails(){


const {id}=useParams();

const navigate=useNavigate();


const user=
JSON.parse(
localStorage.getItem("user") || "{}"
);



const [course,setCourse]=useState(null);

const [loading,setLoading]=useState(true);

const [activeTab,setActiveTab]=useState("overview");

const [lessons,setLessons]=useState([]);








const fetchCourse=()=>{


courseAPI.getAll(user.id)

.then(res=>{


const found=res.data.find(
c=>c.id===Number(id)
);


setCourse(found);



const saved =
localStorage.getItem(
`lessons_${user.id}_${found.id}`
);



if(saved){

setLessons(JSON.parse(saved));

}

else{

setLessons(
getCourseLessons(found.title)
);

}



setLoading(false);


});


};








useEffect(()=>{


fetchCourse();


},[id]);









const handleEnroll=async()=>{


await progressAPI.enroll(
user.id,
Number(id)
);


fetchCourse();


};










const handleLessonCheck=(index)=>{


let updated=[...lessons];


updated[index].completed=
!updated[index].completed;


setLessons(updated);



localStorage.setItem(

`lessons_${user.id}_${id}`,

JSON.stringify(updated)

);


};










const lessonProgress=Math.round(

(
lessons.filter(
l=>l.completed
).length

/

lessons.length

)

*

100

);










const handleSaveProgress=async()=>{


try{


await progressAPI.update(

Number(user.id),

Number(id),

{

watchedPercentage:Number(lessonProgress)

}

);



alert(
"Progress Saved Successfully"
);



fetchCourse();


}

catch(e){


console.log(e);


alert(
"Progress Save Failed"
);


}


};











const handleGenerateCertificate=async()=>{


try{


await certificateAPI.generate(

user.id,

Number(id)

);


alert(
"Certificate Generated"
);


navigate(
"/certificates"
);



}

catch(e){


alert(
"Complete Course First"
);


}


};










if(loading || !course)

return <div>Loading...</div>;









return (

<div

style={{

padding:"32px",

maxWidth:"1200px",

margin:"auto"

}}

>







<Link to="/courses">

<ChevronLeft/>

Back To Courses

</Link>







<div className="course-hero">


<h1>

{course.title}

</h1>



<p>

{course.description}

</p>




<p>

<Play/>

{course.duration}

</p>




<p>

<Award/>

{course.instructor}

</p>






{
!course.enrolled

?

<button

className="btn-primary"

onClick={handleEnroll}

>

Enroll Course

</button>


:


<h2>

Progress : {lessonProgress}%

</h2>


}



</div>









<div className="tabs-container">


<button

onClick={()=>setActiveTab("overview")}

>

Overview

</button>




{
course.enrolled &&

<button

onClick={()=>setActiveTab("progress")}

>

My Progress

</button>

}



</div>










{
activeTab==="overview"

&&


<div className="glass-panel">


<h2>

About Course

</h2>


<p>

{course.description}

</p>


<CheckCircle/>

Certificate Available


</div>


}










{
activeTab==="progress"

&&


<div className="glass-panel">


<h2>

Track Your Progress

</h2>






{
lessons.map(

(l,index)=>(


<div

key={index}

className="modern-input-group"

>


<input

type="checkbox"

checked={l.completed}

onChange={()=>handleLessonCheck(index)}

/>


{l.title}


</div>


))

}








<h2>

Progress : {lessonProgress}%

</h2>





<button

className="btn-primary"

onClick={handleSaveProgress}

>

Save Progress

</button>








{
lessonProgress===100 &&


<div>


<h2>

Course Completed 🎉

</h2>



<button

onClick={handleGenerateCertificate}

className="btn-primary"

>

Generate Certificate

</button>


</div>


}



</div>


}




</div>

);


}