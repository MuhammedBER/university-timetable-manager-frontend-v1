import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";



export default function CoursesPage() {

  const { changeBreadCrumb } = useOutletContext<any>();

  useEffect(()=>{
    changeBreadCrumb("Courses");
  },[])
  
  return <div>Hello Courses</div>;
}
