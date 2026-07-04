import React from "react";

import {
  NavLink,
  useNavigate
} from "react-router-dom";


import {

  LayoutDashboard,
  BookOpen,
  Award,
  User,
  LogOut,
  GraduationCap

} from "lucide-react";





const navItems = [


{
to:"/dashboard",
icon:<LayoutDashboard size={20}/>,
label:"Dashboard"
},



{
to:"/courses",
icon:<BookOpen size={20}/>,
label:"My Courses"
},



{
to:"/certificates",
icon:<Award size={20}/>,
label:"Certificates"
},



{
to:"/profile",
icon:<User size={20}/>,
label:"Profile"
}


];









export default function Sidebar(){


const navigate =
useNavigate();





const handleLogout=()=>{


localStorage.removeItem(
"token"
);



localStorage.removeItem(
"user"
);




navigate(
"/login"
);



};










return(


<aside className="app-sidebar">







{/* LOGO */}


<div className="sidebar-logo">



<div className="logo-box">


<GraduationCap
size={32}
/>


</div>





<div className="logo-text">


<h2>

LMS

</h2>



<p>

Learning

<br/>

Management

<br/>

System

</p>


</div>




</div>










{/* MENU */}


<ul className="sidebar-menu">



{


navItems.map(

({to,icon,label})=>(




<li key={to}>


<NavLink


to={to}


className={

({isActive})=>

`menu-item ${
isActive ? "active" : ""
}`

}


>


{icon}



<span className="menu-label">

{label}

</span>




</NavLink>


</li>



)

)

}



</ul>









{/* LOGOUT */}



<div className="sidebar-footer">



<button


className="btn-logout"


onClick={handleLogout}


>



<LogOut size={18}/>



<span>

Logout

</span>




</button>




</div>







</aside>


);


}