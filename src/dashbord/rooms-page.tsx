import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import { getRooms, createRoom, updateRoom, deleteRoom } from "@/api/room";
import type { RoomRead, RoomCreate, RoomUpdate } from "@/api/room";
import { CrudDataTable } from "@/components/reusable/CrudDataTable";
import { CrudModal } from "@/components/reusable/CrudModal";
import type { FormFieldConfig } from "@/components/reusable/CrudModal";

const roomSchema = z.object({
  num: z.number().min(1, "Room number is required"),
  room_type: z.string().min(1, "Room type is required"),
  user_id: z.number().min(1, "User ID is required"),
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
    try {
      const data = await getRooms();
      setRooms(data);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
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
    if (window.confirm(`Delete room ${room.num} (${room.room_type})?`)) {
      try {
        await deleteRoom(room.id);
        fetchRooms();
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
      fetchRooms();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save room:", error);
    }
  };

  const columns: ColumnDef<RoomRead>[] = [
    {
      id: "num",
      accessorKey: "num",
      header: "Room Number",
    },
    {
      id: "type",
      accessorKey: "room_type",
      header: "Type",
    },
    {
      id: "user_id",
      accessorKey: "user_id",
      header: "User ID",
    },
  ];

  const formFields: FormFieldConfig[] = [
    { name: "num", label: "Room Number", type: "number" },
    { name: "room_type", label: "Room Type", type: "text" },
    { name: "user_id", label: "User ID", type: "number" },
  ];

  return (
    <div>
      <CrudDataTable
        columns={columns}
        data={rooms}
        searchKey="num"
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
