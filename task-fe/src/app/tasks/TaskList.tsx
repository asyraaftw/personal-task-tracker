"use client";

import {
  Box,
  Typography,
  Card,
  Chip,
  IconButton,
  Input,
  Textarea,
  Button,
  Snackbar,
} from "@mui/joy";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { Task, TaskStatus, UpdateTaskDto } from "@/types/TasksTypes";
import { useState } from "react";
import { formatDateTime } from "@/components/DateTime";

interface TaskListProps {
  tasks: Task[];
  onTaskUpdate: (id: string, status: TaskStatus) => Promise<void>;
  onTaskEdit: (id: string, data: UpdateTaskDto) => Promise<void>;
  onTaskDelete: (id: string) => Promise<void>;
}

const TaskList = ({
  tasks,
  onTaskUpdate,
  onTaskEdit,
  onTaskDelete,
}: TaskListProps) => {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
  }>({ open: false, message: "" });

  const startEditing = (task: Task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const saveEdit = async (taskId: string) => {
    if (!editTitle.trim()) {
      setSnackbar({ open: true, message: "Title cannot be empty" });
      return;
    }
    try {
      await onTaskEdit(taskId, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      cancelEditing();
    } catch (error: any) {
      console.error("Error saving task:", error);
      const message =
        error.message || "Failed to update task. Please try again.";
      setSnackbar({ open: true, message });
    }
  };

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const sourceStatus = result.source.droppableId as TaskStatus;
    const destStatus = result.destination.droppableId as TaskStatus;

    if (sourceStatus !== destStatus) {
      const taskId = result.draggableId;
      await onTaskUpdate(taskId, destStatus);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      await onTaskDelete(id);
    }
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status);
  };

  const columns: {
    id: TaskStatus;
    title: string;
    color: "warning" | "primary" | "success";
  }[] = [
    { id: TaskStatus.TODO, title: "To Do", color: "warning" },
    { id: TaskStatus.IN_PROGRESS, title: "In Progress", color: "primary" },
    { id: TaskStatus.DONE, title: "Done", color: "success" },
  ];

  return (
    <Box
      sx={{
        border: 1,
        borderColor: "red",
        m: { xs: 2, sm: 4, md: 6 },
        p: { xs: 2, sm: 3 },
        width: "100%",
      }}
    >
      <Typography level="h4" sx={{ mb: 3, textAlign: "center" }}>
        Task Board
      </Typography>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2,
          }}
        >
          {columns.map((column) => (
            <Box key={column.id}>
              <Box
                sx={{
                  mb: 2,
                  p: 1.5,
                  backgroundColor: `var(--joy-palette-${column.color}-softBg)`,
                  borderRadius: "sm",
                }}
              >
                <Typography level="title-md" sx={{ textAlign: "center" }}>
                  {column.title}
                </Typography>
                <Chip
                  size="sm"
                  variant="soft"
                  color={column.color}
                  sx={{ ml: 1 }}
                >
                  {getTasksByStatus(column.id).length}
                </Chip>
              </Box>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <Box
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    sx={{
                      minHeight: 400,
                      p: 1,
                      backgroundColor: snapshot.isDraggingOver
                        ? "var(--joy-palette-background-level1)"
                        : "var(--joy-palette-background-surface)",
                      borderRadius: "sm",
                      border: "1px dashed",
                      borderColor: snapshot.isDraggingOver
                        ? `var(--joy-palette-${column.color}-outlinedBorder)`
                        : "var(--joy-palette-divider)",
                    }}
                  >
                    {getTasksByStatus(column.id).map((task, index) => (
                      <Draggable
                        key={`${task.id}-${task.title}-${task.description}`}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <Card
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            sx={{
                              mb: 2,
                              p: 2,
                              backgroundColor: snapshot.isDragging
                                ? "var(--joy-palette-background-level2)"
                                : "inherit",
                              boxShadow: snapshot.isDragging ? "lg" : "sm",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: 1,
                              }}
                            >
                              <Box
                                {...provided.dragHandleProps}
                                sx={{ pt: 0.5, cursor: "grab" }}
                              >
                                <DragIndicatorIcon fontSize="small" />
                              </Box>
                              <Box sx={{ flex: 1 }}>
                                {editingTaskId === task.id ? (
                                  <Box
                                    sx={{
                                      display: "flex",
                                      flexDirection: "column",
                                      gap: 1,
                                    }}
                                  >
                                    <Input
                                      value={editTitle}
                                      onChange={(e) =>
                                        setEditTitle(e.target.value)
                                      }
                                      placeholder="Task title"
                                      size="sm"
                                    />
                                    <Textarea
                                      value={editDescription}
                                      onChange={(e) =>
                                        setEditDescription(e.target.value)
                                      }
                                      placeholder="Task description"
                                      minRows={2}
                                      size="sm"
                                    />
                                    <Box
                                      sx={{
                                        display: "flex",
                                        gap: 1,
                                        justifyContent: "flex-end",
                                      }}
                                    >
                                      <Button
                                        size="sm"
                                        color="success"
                                        variant="soft"
                                        startDecorator={<SaveIcon />}
                                        onClick={() => saveEdit(task.id)}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        size="sm"
                                        color="neutral"
                                        variant="plain"
                                        startDecorator={<CloseIcon />}
                                        onClick={cancelEditing}
                                      >
                                        Cancel
                                      </Button>
                                    </Box>
                                  </Box>
                                ) : (
                                  <>
                                    <Typography
                                      level="title-sm"
                                      sx={{ mb: 0.5 }}
                                    >
                                      {task.title}
                                    </Typography>
                                    <Typography level="body-xs" sx={{ mb: 1 }}>
                                      {task.description}
                                    </Typography>
                                    <Typography level="body-xs" sx={{ mb: 1 }}>
                                      {task.created_at
                                        ? formatDateTime(
                                            task.created_at.toString()
                                          )
                                        : "N/A"}
                                    </Typography>
                                  </>
                                )}
                              </Box>
                              {editingTaskId !== task.id && (
                                <>
                                  <IconButton
                                    size="sm"
                                    color="primary"
                                    variant="plain"
                                    onClick={() => startEditing(task)}
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton
                                    size="sm"
                                    color="danger"
                                    variant="plain"
                                    onClick={() => handleDelete(task.id)}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </>
                              )}
                            </Box>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </Box>
          ))}
        </Box>
      </DragDropContext>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        color="danger"
        variant="soft"
      >
        {snackbar.message}
      </Snackbar>
    </Box>
  );
};

export default TaskList;
