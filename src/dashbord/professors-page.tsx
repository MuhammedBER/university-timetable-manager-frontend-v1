import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import {
  getProfessors,
  createProfessor,
  updateProfessor,
  deleteProfessor,
} from "@/api/professor";
import type {
  ProfessorRead,
  ProfessorCreate,
  ProfessorUpdate,
  ProfessorReadWithRelations,
} from "@/api/professor";
import { getCourses } from "@/api/course";
import type { CourseRead } from "@/api/course";
import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type { FormFieldConfig } from "@/components/reusable/CrudModal";

const professorSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  user_id: z.number().min(1, "User ID is required"),
  course_ids: z.array(z.number()).optional(),
  hours_for_week: z.coerce.number().min(0, "Hours for week must be positive"),
});

export default function ProfessorsPage() {
  const { changeBreadCrumb } = useOutletContext<any>();
  const [professors, setProfessors] = useState<ProfessorReadWithRelations[]>([]);
  const [courses, setCourses] = useState<CourseRead[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfessor, setEditingProfessor] = useState<
    ProfessorRead | undefined
  >(undefined);

  useEffect(() => {
    changeBreadCrumb("Professors");
    fetchProfessors();
    fetchCourses();
  }, [changeBreadCrumb]);

  const fetchProfessors = async () => {
    try {
      const data = await getProfessors();
      setProfessors(data);
    } catch (error) {
      console.error("Failed to fetch professors:", error);
    }
  };

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  const handleAdd = () => {
    setEditingProfessor({
      first_name: "",
      last_name: "",
      user_id: 0,
      course_ids: [],
      hours_for_week: 0,
    } as any);
    setIsModalOpen(true);
  };

  const handleEdit = (p: ProfessorReadWithRelations) => {
    const formattedProfessor = {
      ...p,
      course_ids: p.courses ? p.courses.map((c) => c.id) : [],
    };
    setEditingProfessor(formattedProfessor as any);
    setIsModalOpen(true);
  };

  const handleDelete = async (p: ProfessorReadWithRelations) => {
    if (window.confirm(`Delete professor ${p.first_name} ${p.last_name}?`)) {
      try {
        await deleteProfessor(p.id);
        fetchProfessors();
      } catch (error) {
        console.error("Failed to delete professor:", error);
      }
    }
  };

  const handleSave = async (data: ProfessorCreate | ProfessorUpdate) => {
    try {
      if (editingProfessor && editingProfessor.id) {
        await updateProfessor(editingProfessor.id, data);
      } else {
        await createProfessor(data as ProfessorCreate);
      }
      fetchProfessors();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save professor:", error);
    }
  };

  const columns: ColumnDef<ProfessorReadWithRelations>[] = [
    {
      id: "first_name",
      accessorKey: "first_name",
      header: "First name",
    },
    {
      id: "last_name",
      accessorKey: "last_name",
      header: "Last name",
    },
    {
      id: "courses",
      accessorFn: (row) => (row.courses ? row.courses.map((c) => c.name).join(", ") : ""),
      header: "Courses",
    },
    {
      id: "hours_for_week",
      accessorKey: "hours_for_week",
      header: "Hours For Week",
    },
  ];

  const formFields: FormFieldConfig[] = [
    { name: "first_name", label: "First name", type: "text" },
    { name: "last_name", label: "Last name", type: "text" },
    { name: "user_id", label: "User ID", type: "number" },
    { name: "hours_for_week", label: "Hours For Week", type: "number" },
    {
      name: "course_ids",
      label: "Courses",
      type: "multi-select",
      options: courses.map((c) => ({
        value: c.id,
        label: c.name,
      })),
    },
  ];

  return (
    <div>
      <CrudDataTable
        columns={columns}
        data={professors}
        searchKey="first_name"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <CrudModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        title={editingProfessor && editingProfessor.id ? "Edit Professor" : "Add Professor"}
        formFields={formFields}
        validationSchema={professorSchema}
        defaultValues={editingProfessor}
      />
    </div>
  );
}
