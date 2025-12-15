import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";

export default function RoomsPage() {
  const { changeBreadCrumb } = useOutletContext<any>();

  useEffect(() => {
    changeBreadCrumb("Rooms");
  }, []);

  return <div>Hello Rooms</div>;
}
