// src/dashbord/rooms-page.tsx
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import { getRooms, createRoom, updateRoom, deleteRoom } from "@/api/room";
import type { RoomRead, RoomCreate, RoomUpdate } from "@/api/room";
import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type { FormFieldConfig } from "@/components/reusable/CrudModal";

// Zod validation schema for the Room form
const roomSchema = z.object({
  name: z.string().min(1, "Name is required"),
  capacity: z.number().min(1, "Capacity must be at least 1"),
});

export default function RoomsPage() {
  const { changeBreadCrumb } = useOutletContext<any>();
  const [rooms, setRooms] = useState<RoomRead[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomRead | undefined>(
    undefined
  );

  useEffect(() => {
    changeBreadCrumb("Rooms");
    fetchRooms();
  }, [changeBreadCrumb]);

  const fetchRooms = async () => {
    // TODO: Implement fetching rooms from the API and updating the state
    try {
      const roomsData = await getRooms();
      setRooms(roomsData);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
      // Here you might want to show an error to the user
    }
  };

  const handleAdd = () => {
    setEditingRoom(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (room: RoomRead) => {
    setEditingRoom(room);
    setIsModalOpen(true);
  };

  const handleDelete = async (room: RoomRead) => {
    if (
      window.confirm(`Are you sure you want to delete room "${room.name}"?`)
    ) {
      try {
        await deleteRoom(room.id);
        fetchRooms(); // Refetch rooms to update the list
      } catch (error) {
        console.error("Failed to delete room:", error);
      }
    }
  };

  const handleSave = async (data: RoomCreate | RoomUpdate) => {
    try {
      if (editingRoom) {
        await updateRoom(editingRoom.id, data);
      } else {
        await createRoom(data as RoomCreate);
      }
      fetchRooms(); // Refetch rooms to update the list
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save room:", error);
    }
  };

  const columns: ColumnDef<RoomRead>[] = [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "capacity",
      header: "Capacity",
    },
  ];

  const formFields: FormFieldConfig[] = [
    { name: "name", label: "Name", type: "text" },
    { name: "capacity", label: "Capacity", type: "number" },
  ];

  return (
    <div>
      <CrudDataTable
        columns={columns}
        data={rooms}
        searchKey="name"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <CrudModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        title={editingRoom ? "Edit Room" : "Add Room"}
        formFields={formFields}
        validationSchema={roomSchema}
        defaultValues={editingRoom}
      />
    </div>
  );
}
