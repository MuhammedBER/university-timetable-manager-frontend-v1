import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";

export default function HomePage() {

  const { changeBreadCrumb } = useOutletContext<any>();

  useEffect(()=>{
    changeBreadCrumb("Home");
  },[])

  return (
    <div>
      <h1>Hello Home</h1>
    </div>
  );
}
