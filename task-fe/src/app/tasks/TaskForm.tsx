"use client";

import {
  Box,
  Typography,
  Input,
  Textarea,
  Select,
  Option,
  Button,
  FormControl,
  FormLabel,
  Snackbar,
} from "@mui/joy";

import { Controller, useForm } from "react-hook-form";
import { TaskStatus, CreateTaskDto } from "@/types/TasksTypes";
import { useState } from "react";

type TaskFormData = {
  title: string;
  description: string;
  status: TaskStatus;
};

interface TaskFormProps {
  onTaskCreated: (task: CreateTaskDto) => Promise<void>;
}

const TaskForm = ({ onTaskCreated }: TaskFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
  }>({ open: false, message: "" });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      status: TaskStatus.TODO,
    },
  });

  const onSubmit = async (data: TaskFormData) => {
    setIsSubmitting(true);
    try {
      await onTaskCreated(data);
      reset();
    } catch (error: any) {
      console.error("Error submitting task:", error);
      const message =
        error.message || "Failed to create task. Please try again.";
      setSnackbar({ open: true, message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        // mt: 4,
        // order: 1,
        border: 1,
        borderColor: "red",
        m: { xs: 4, sm: 6, md: 8 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Typography level="h4" sx={{ mb: 3 }}>
        Task Form
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Title</FormLabel>
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Enter task title"
                error={!!errors.title}
              />
            )}
          />
          {errors.title && (
            <Typography level="body-sm" color="danger">
              {errors.title.message}
            </Typography>
          )}
        </FormControl>

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Description</FormLabel>
          <Controller
            name="description"
            control={control}
            rules={{ required: "Description is required" }}
            render={({ field }) => (
              <Textarea
                {...field}
                placeholder="Enter task description"
                minRows={3}
                error={!!errors.description}
              />
            )}
          />
          {errors.description && (
            <Typography level="body-sm" color="danger">
              {errors.description.message}
            </Typography>
          )}
        </FormControl>

        <FormControl sx={{ mb: 3 }}>
          <FormLabel>Status</FormLabel>
          <Controller
            name="status"
            control={control}
            rules={{ required: "Status is required" }}
            render={({ field: { onChange, value, ...field } }) => (
              <Select
                {...field}
                placeholder="Select status"
                value={value || null}
                onChange={(_, newValue) => onChange(newValue)}
              >
                <Option value={TaskStatus.TODO}>To Do</Option>
                <Option value={TaskStatus.IN_PROGRESS}>In Progress</Option>
                <Option value={TaskStatus.DONE}>Done</Option>
              </Select>
            )}
          />
          {errors.status && (
            <Typography level="body-sm" color="danger">
              {errors.status.message}
            </Typography>
          )}
        </FormControl>

        <Button
          type="submit"
          variant="soft"
          color="primary"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create Task"}
        </Button>
      </form>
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

export default TaskForm;
