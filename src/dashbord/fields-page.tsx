import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";

import {
  getFields,
  createField,
  updateField,
  deleteField,
} from "@/api/field";
import type { FieldRead, FieldCreate, FieldUpdate } from "@/api/field";

import { getCourses } from "@/api/course";
import type { CourseRead } from "@/api/course";

import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type {
  FormFieldConfig,
  SelectOption,
} from "@/components/reusable/CrudModal";

const fieldSchema = z.object({
  name: z.string().min(1, "Field name is required"),
  course_ids: z.array(z.coerce.number()).optional().default([]),
});

type FieldFormValues = z.infer<typeof fieldSchema>;

function FieldsPage() {
  const { changeBreadCrumb } = useOutletContext<any>();

  const [fields, setFields] = useState<FieldRead[]>([]);
  const [courses, setCourses] = useState<CourseRead[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<FieldRead | undefined>(
    undefined
  );

  useEffect(() => {
    changeBreadCrumb("Fields");
    fetchFields();
    fetchCourses();
  }, [changeBreadCrumb]);

  const fetchFields = async () => {
    try {
      const data = await getFields();
      setFields(data);
    } catch (error) {
      console.error("Failed to fetch fields:", error);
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
    setEditingField(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (field: FieldRead) => {
    setEditingField(field);
    setIsModalOpen(true);
  };

  const handleDelete = async (field: FieldRead) => {
    if (window.confirm(`Delete field "${field.name}"?`)) {
      try {
        await deleteField(field.id);
        fetchFields();
      } catch (error: any) {
        console.error("Failed to delete field:", error);
      }
    }
  };

  const handleSave = async (data: FieldFormValues) => {
    try {
      const payload: FieldCreate | FieldUpdate = {
        name: data.name,
        user_id: 1, // à adapter avec l'user connecté
        course_ids: data.course_ids ?? [],
      };

      if (editingField) {
        await updateField(editingField.id, payload);
      } else {
        await createField(payload as FieldCreate);
      }

      fetchFields();
      setIsModalOpen(false);
    } catch (error: any) {
      console.error("Failed to save field:", error);
    }
  };

  const columns: ColumnDef<FieldRead>[] = [
    {
      id: "name",
      accessorKey: "name",
      header: "Field Name",
    },
  ];

  const courseOptions: SelectOption[] = courses.map((course) => ({
    value: course.id,
    label: course.name,
  }));

  const formFields: FormFieldConfig[] = [
    { name: "name", label: "Field Name", type: "text" },
    {
      name: "course_ids",
      label: "Courses",
      type: "multi-select",
      options: courseOptions,
    },
  ];

  const defaultValues: Partial<FieldFormValues> | undefined = editingField
    ? {
        name: editingField.name,
        course_ids:
          editingField.courses?.map((c) => c.id) ?? [],
      }
    : undefined;

  return (
    <div>
      <CrudDataTable
        columns={columns}
        data={fields}
        searchKey="name"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <CrudModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        title={editingField ? "Edit Field" : "Add Field"}
        formFields={formFields}
        validationSchema={fieldSchema}
        defaultValues={defaultValues}
      />
    </div>
  );
}

export default FieldsPage;
