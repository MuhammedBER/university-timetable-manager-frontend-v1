import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "@/api/course";
import type { CourseRead, CourseCreate, CourseUpdate } from "@/api/course";
import { getProfessors } from "@/api/professor";
import type { ProfessorRead } from "@/api/professor";
import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type {
  FormFieldConfig,
  SelectOption,
} from "@/components/reusable/CrudModal";

const courseSchema = z.object({
  name: z.string().min(1, "Course name is required"),
  user_id: z.coerce.number().min(1, "User ID is required"),
  professor_ids: z.array(z.coerce.number()).optional().default([]),
  td_hours: z.coerce.number().min(0, "TD hours must be positive"),
  tp_hours: z.coerce.number().min(0, "TP hours must be positive"),
  cours_hours: z.coerce.number().min(0, "Cours hours must be positive"),
});

function CoursesPage() {
  const { changeBreadCrumb } = useOutletContext<any>();
  const [courses, setCourses] = useState<CourseRead[]>([]);
  const [professors, setProfessors] = useState<ProfessorRead[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseRead | undefined>(
    undefined
  );

  useEffect(() => {
    changeBreadCrumb("Courses");
    fetchCourses();
    fetchProfessors();
  }, [changeBreadCrumb]);

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      console.log("Fetched courses:", data);
      setCourses(data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
      alert("Failed to fetch courses. Check console for details.");
    }
  };

  const fetchProfessors = async () => {
    try {
      const data = await getProfessors();
      console.log("Fetched professors:", data);
      setProfessors(data);
    } catch (error) {
      console.error("Failed to fetch professors:", error);
      alert("Failed to fetch professors. Check console for details.");
    }
  };

  const handleAdd = () => {
    // FIX: Instead of undefined, set a clean, empty object structure
    // This forces the CrudModal to reset its internal form state, preventing data carry-over.
    setEditingCourse({
      name: "",
      user_id: 0,
      professors: [], // Required for CourseRead type
      enrollments: [], // Required for CourseRead type
      professor_ids: [],
      td_hours: 0,
      tp_hours: 0,
      cours_hours: 0,
    } as any);
    setIsModalOpen(true);
  };

  const handleEdit = (course: CourseRead) => {
    // Extract hours from enrollments
    const tdEnrollment = course.enrollments?.find((e) => e.type_id === 1);
    const tpEnrollment = course.enrollments?.find((e) => e.type_id === 2);
    const coursEnrollment = course.enrollments?.find((e) => e.type_id === 3);

    // Format the course data to include professor_ids and hours for the form
    const formattedCourse = {
      ...course,
      professor_ids: course.professors.map((p) => p.id),
      td_hours: tdEnrollment?.nbr_hours || 0,
      tp_hours: tpEnrollment?.nbr_hours || 0,
      cours_hours: coursEnrollment?.nbr_hours || 0,
    };
    setEditingCourse(formattedCourse as any);
    setIsModalOpen(true);
  };

  const handleDelete = async (course: CourseRead) => {
    if (window.confirm(`Delete course "${course.name}"?`)) {
      try {
        await deleteCourse(course.id);
        fetchCourses();
      } catch (error: any) {
        console.error("Failed to delete course:", error);
        alert(
          `Failed to delete course: ${
            error.response?.data?.detail || error.message
          }`
        );
      }
    }
  };

  const handleSave = async (data: CourseCreate | CourseUpdate) => {
    try {
      console.log("Saving course data:", data);

      if (editingCourse && editingCourse.id) {
        // Check for ID to confirm it's an existing record
        const result = await updateCourse(editingCourse.id, data);
        console.log("Update result:", result);
      } else {
        // This handles the new course creation
        const result = await createCourse(data as CourseCreate);
        console.log("Create result:", result);
      }

      fetchCourses();
      setIsModalOpen(false);
    } catch (error: any) {
      console.error("Failed to save course:", error);
      console.error("Error response:", error.response?.data);
      alert(
        `Failed to save course: ${
          error.response?.data?.detail || error.message
        }`
      );
    }
  };

  const columns: ColumnDef<CourseRead>[] = [
    {
      id: "name",
      accessorKey: "name",
      header: "Course Name",
    },
    {
      id: "professors",
      accessorFn: (row) =>
        row.professors && row.professors.length > 0
          ? row.professors
              .map((p) => `${p.first_name} ${p.last_name}`)
              .join(", ")
          : "No professors",
      header: "Professors",
    },
    {
      id: "td_hours",
      accessorFn: (row) => {
        const td = row.enrollments?.find((e) => e.type_id === 1);
        return td?.nbr_hours || 0;
      },
      header: "TD Hours",
    },
    {
      id: "tp_hours",
      accessorFn: (row) => {
        const tp = row.enrollments?.find((e) => e.type_id === 2);
        return tp?.nbr_hours || 0;
      },
      header: "TP Hours",
    },
    {
      id: "cours_hours",
      accessorFn: (row) => {
        const cours = row.enrollments?.find((e) => e.type_id === 3);
        return cours?.nbr_hours || 0;
      },
      header: "Cours Hours",
    },
    {
      id: "user_id",
      accessorKey: "user_id",
      header: "User ID",
    },
  ];

  const formFields: FormFieldConfig[] = [
    { name: "name", label: "Course Name", type: "text" },
    { name: "user_id", label: "User ID", type: "number" },
    {
      name: "professor_ids",
      label: "Professors (Optional)",
      type: "multi-select",
      options: professors.map((prof) => ({
        value: prof.id,
        label: `${prof.first_name} ${prof.last_name}`,
      })),
    },
    { name: "td_hours", label: "TD Hours", type: "number" },
    { name: "tp_hours", label: "TP Hours", type: "number" },
    { name: "cours_hours", label: "Cours Hours", type: "number" },
  ];

  return (
    <div>
      <CrudDataTable
        columns={columns}
        data={courses}
        searchKey="name"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <CrudModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          // OPTIONAL: Clear the editing course on close for safety
          setEditingCourse(undefined);
        }}
        onSave={handleSave}
        title={editingCourse && editingCourse.id ? "Edit Course" : "Add Course"}
        formFields={formFields}
        validationSchema={courseSchema}
        // If editingCourse is the empty object structure, it's treated as a new record
        defaultValues={editingCourse}
      />
    </div>
  );
}

export default CoursesPage;
