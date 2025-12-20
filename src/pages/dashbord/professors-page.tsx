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
import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type { FormFieldConfig } from "@/components/reusable/CrudModal";

const professorSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  user_id: z.number().min(1, "User ID is required"),
});

export default function ProfessorsPage() {
  const { changeBreadCrumb } = useOutletContext<any>();
  const [professors, setProfessors] = useState<ProfessorReadWithRelations[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfessor, setEditingProfessor] = useState<
    ProfessorRead | undefined
  >(undefined);

  useEffect(() => {
    changeBreadCrumb("Professors");
    fetchProfessors();
  }, [changeBreadCrumb]);

  const fetchProfessors = async () => {
    try {
      const data = await getProfessors();
      setProfessors(data);
    } catch (error) {
      console.error("Failed to fetch professors:", error);
    }
  };

  const handleAdd = () => {
    setEditingProfessor(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (p: ProfessorReadWithRelations) => {
    setEditingProfessor(p as ProfessorRead);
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
      if (editingProfessor) {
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
  ];

  const formFields: FormFieldConfig[] = [
    { name: "first_name", label: "First name", type: "text" },
    { name: "last_name", label: "Last name", type: "text" },
    { name: "user_id", label: "User ID", type: "number" },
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
        title={editingProfessor ? "Edit Professor" : "Add Professor"}
        formFields={formFields}
        validationSchema={professorSchema}
        defaultValues={editingProfessor}
      />
    </div>
  );
}
