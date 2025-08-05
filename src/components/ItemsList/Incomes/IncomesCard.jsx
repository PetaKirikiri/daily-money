import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import dndSettings from "../../../dndSettings";

const IncomesCard = React.memo(function IncomesCard({
  id,
  firebaseId,
  collapsed = false,
  disabled = false,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: id || firebaseId,
    data: { type: "card", id: id || firebaseId },
    disabled,
  });

  // Make placeholder invisible when dragging cards if setting is enabled
  const placeholderOpacity =
    isDragging && !dndSettings.draggedCard.placeholderVisible
      ? 0
      : isDragging
      ? 0.5
      : 1;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: placeholderOpacity,
    background: isDragging ? "#f8fafc" : "white",
    marginBottom: 4,
    borderRadius: 6,
    boxShadow: isDragging ? "0 2px 8px #b3c6ff" : "0 1px 3px #e0e0e0",
    cursor: isDragging ? "grabbing" : "grab",
  };

  if (collapsed) return null;

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div className="bg-white rounded-xl shadow p-3 flex items-center justify-between cursor-pointer transition-colors mb-2">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm">▶</span>
          <span className="font-semibold text-sm">{firebaseId}</span>
        </div>
      </div>
    </div>
  );
});

export default IncomesCard;
