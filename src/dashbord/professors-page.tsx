import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";

export default function ProfessorsPage() {

  const { changeBreadCrumb } = useOutletContext<any>();

  useEffect(()=>{
    changeBreadCrumb("Professors");
  },[])

  return (
    <div>
      <h1>Hello Professors</h1>
    </div>
  );
}
