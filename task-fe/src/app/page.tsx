"use client";

import { Box, Typography, CircularProgress, Snackbar } from "@mui/joy";
import TaskForm from "./tasks/TaskForm";
import TaskList from "./tasks/TaskList";
import { useEffect, useState } from "react";
import {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  TaskStatus,
} from "@/types/TasksTypes";
import { tasksAPI } from "@/services/TasksServices";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    color: "danger" | "success" | "warning";
  }>({ open: false, message: "", color: "danger" });

  const showSnackbar = (
    message: string,
    color: "danger" | "success" | "warning" = "danger"
  ) => {
    setSnackbar({ open: true, message, color });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tasksAPI.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = async (taskData: CreateTaskDto) => {
    try {
      const newTask = await tasksAPI.createTask(taskData);
      setTasks((prev) => [...prev, newTask]);
      showSnackbar("Task created successfully!", "success");
    } catch (err: any) {
      console.error("Error creating task:", err);
      const message = err.message || "Failed to create task. Please try again.";
      showSnackbar(message, "danger");
      throw err;
    }
  };

  const handleTaskUpdate = async (id: string, status: TaskStatus) => {
    try {
      const updatedTask = await tasksAPI.updateTask(id, { status });
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (err: any) {
      console.error("Error updating task:", err);
      const message = err.message || "Failed to update task status.";
      showSnackbar(message, "danger");
      await fetchTasks();
      throw err;
    }
  };

  const handleTaskEdit = async (id: string, data: UpdateTaskDto) => {
    try {
      await tasksAPI.updateTask(id, data);
      await fetchTasks();
      showSnackbar("Task updated successfully!", "success");
    } catch (err: any) {
      console.error("Error editing task:", err);
      const message = err.message || "Failed to update task. Please try again.";
      showSnackbar(message, "danger");
      throw err;
    }
  };

  const handleTaskDelete = async (id: string) => {
    try {
      await tasksAPI.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
      showSnackbar("Task deleted successfully!", "success");
    } catch (err: any) {
      console.error("Error deleting task:", err);
      const message = err.message || "Failed to delete task.";
      showSnackbar(message, "danger");
      throw err;
    }
  };

  return (
    <>
      <Box
        sx={{
          border: 1,
          borderColor: "red",
          m: { xs: 4, sm: 6, md: 8 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 8 },
          py: { xs: 4, sm: 6, md: 8 },
        }}
      >
        <Typography level="h4" gutterBottom>
          Personal-Task-Tracker
        </Typography>
        <Typography level="body-xs" gutterBottom>
          Assessment Project - Tomei
        </Typography>

        <TaskForm onTaskCreated={handleTaskCreated} />

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="danger" sx={{ p: 4 }}>
            {error}
          </Typography>
        ) : (
          <TaskList
            tasks={tasks}
            onTaskUpdate={handleTaskUpdate}
            onTaskEdit={handleTaskEdit}
            onTaskDelete={handleTaskDelete}
          />
        )}
      </Box>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        color={snackbar.color}
        variant="soft"
      >
        {snackbar.message}
      </Snackbar>
    </>
  );
}
