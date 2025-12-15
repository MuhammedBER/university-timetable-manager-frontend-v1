import React, { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom';

export default function FieldsPage() {

  const { changeBreadCrumb } = useOutletContext<any>();

  useEffect(()=>{
    changeBreadCrumb("Fields");
  },[])

  return (
    <div>Hello Field</div>
  )
}
