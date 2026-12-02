import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  createHomeworkThunk,
  fetchTeacherHomework,
} from "../../../features/homework/homeworkThunks";

import { fetchTeacherClasses } from "../../../features/classes/schoolClassThunks";

function TeacherHomeworkPage() {
  const dispatch = useDispatch();

  // Get homework state from Redux
  const { homework, fetchLoading, createLoading, error } = useSelector(
    (state) => state.homework,
  );

  const {
    classes,
    loading: classesLoading,
    error: classesError,
  } = useSelector((state) => state.classes);

  // Fetch teacher homework,classes when page loads
  useEffect(() => {
    dispatch(fetchTeacherHomework());
    dispatch(fetchTeacherClasses());
  }, [dispatch]);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    classId: "",
    dueDate: "",
    status: "draft",
  });

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Submit homework
  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await dispatch(createHomeworkThunk(formData)).unwrap();

      // Clear form after successful creation
      setFormData({
        title: "",
        description: "",
        classId: "",
        dueDate: "",
        status: "draft",
      });
    } catch (error) {
      console.error("Homework creation failed:", error);
    }
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Homework Management
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Create and manage homework for your students.
      </Typography>

      {/* Display API error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Create Homework Form */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" mb={3}>
            Create New Homework
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Homework Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                fullWidth
              />

              <TextField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={4}
                required
                fullWidth
              />
              {classesLoading && <CircularProgress size={24} />}

              {classesError && <Alert severity="error">{classesError}</Alert>}

              {!classesLoading && !classesError && classes.length === 0 && (
                <Alert severity="info">
                  No active classes are assigned to you.
                </Alert>
              )}
              <TextField
                select
                fullWidth
                label="Select Class"
                name="classId"
                value={formData.classId}
                onChange={handleChange}
                required
                disabled={classesLoading || classes.length === 0}
              >
                {classes.map((schoolClass) => (
                  <MenuItem key={schoolClass._id} value={schoolClass._id}>
                    {schoolClass.className} - Section {schoolClass.section}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Due Date"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                required
                fullWidth
                slotProps={{
                  inputLabel: { shrink: true },
                }}
              />

              <TextField
                select
                label="Homework Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                fullWidth
              >
                <MenuItem value="draft">Save as Draft</MenuItem>
                <MenuItem value="published">Publish</MenuItem>
              </TextField>

              <Button
                type="submit"
                variant="contained"
                disabled={
                  createLoading || classesLoading || classes.length === 0
                }
              >
                {createLoading ? "Saving..." : "Save Homework"}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {/* Homework List */}
      <Typography variant="h6" mb={2}>
        My Homework
      </Typography>

      {fetchLoading && homework.length === 0 ? (
        <CircularProgress />
      ) : homework.length === 0 ? (
        <Typography color="text.secondary">No homework created yet.</Typography>
      ) : (
        <Stack spacing={2}>
          {homework.map((item) => (
            <Card key={item._id}>
              <CardContent>
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Typography variant="h6">{item.title}</Typography>

                  <Chip
                    label={item.status}
                    color={item.status === "published" ? "success" : "default"}
                  />
                </Stack>

                <Typography color="text.secondary" mb={1}>
                  {item.description}
                </Typography>

                <Typography variant="body2">
                  Due: {new Date(item.dueDate).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default TeacherHomeworkPage;
