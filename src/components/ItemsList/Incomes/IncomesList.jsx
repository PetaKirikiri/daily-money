import React, { useState } from "react";
import { useFlatIncomesList } from "../../../hooks/useFlatIncomesList";
import IncomesGroupHeader from "./IncomesGroupHeader";
import IncomesCard from "./IncomesCard";
import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import {
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { getDefaultDnDSensors } from "../../../dndSettings";

export default function IncomesList({ userId }) {
  console.log("🔍 IncomesList render - userId:", userId);

  // State for header interactions
  const [huggedHeaderId, setHuggedHeaderId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [editingHeaderId, setEditingHeaderId] = useState(null);

  const { items, isLoading, toggleCollapse } = useFlatIncomesList(userId);
  console.log("🔍 IncomesList - items:", items);
  console.log("🔍 IncomesList - isLoading:", isLoading);

  const ids = items.map((item) => item.id);
  console.log("🔍 IncomesList - ids:", ids);

  const sensors = getDefaultDnDSensors({
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
  });

  if (isLoading) {
    console.log("🔍 IncomesList - showing loading state");
    return <div>Loading...</div>;
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={() => console.log("Card drag started")}
      onDragOver={({ over }) => {
        console.log("🔍 DndContext onDragOver - over:", over);
        setOverId(over?.id || null);
      }}
      onDragEnd={() => {
        console.log("🔍 DndContext onDragEnd - resetting states");
        setOverId(null);
        setHuggedHeaderId(null);
      }}
    >
      <SortableContext items={ids}>
        <div>
          {items.map((item, index) =>
            item.type === "header" ? (
              <IncomesGroupHeader
                key={item.id}
                {...item}
                index={index}
                huggedHeaderId={huggedHeaderId}
                overId={overId}
                editing={editingHeaderId === item.id}
                onCollapseToggle={() => toggleCollapse(item.id)}
                onEditGroupName={(id, newName) => {
                  console.log("Edit group name:", id, newName);
                  setEditingHeaderId(null);
                }}
                onCancelEdit={() => setEditingHeaderId(null)}
                onDropZoneUpdate={(id, data) => {
                  console.log(
                    "🔍 onDropZoneUpdate called - id:",
                    id,
                    "data:",
                    data
                  );
                  if (data.isGrown) {
                    console.log("🔍 Setting huggedHeaderId to:", id);
                    setHuggedHeaderId(id);
                  }
                }}
              />
            ) : (
              <IncomesCard key={item.id} {...item} />
            )
          )}
        </div>
      </SortableContext>
    </DndContext>
  );
}
