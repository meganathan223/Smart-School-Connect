import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Chip,
} from "@mui/material";

import {
  fetchParentChildren,
  fetchChildHomework,
} from "../../features/parent/parentThunks";

import {
  setSelectedChild,
  clearParentError,
} from "../../features/parent/parentSlice";

function ParentDashboard() {
  const dispatch = useDispatch();

  const {
    children,
    homework,
    selectedChild,
    childrenLoading,
    homeworkLoading,
    error,
  } = useSelector((state) => state.parent);

  // Fetch linked children when the dashboard loads
  useEffect(() => {
    dispatch(fetchParentChildren());
  }, [dispatch]);

  // Automatically select the child if only one child exists
  useEffect(() => {
    if (!selectedChild && children.length === 1) {
      dispatch(setSelectedChild(children[0]._id));
    }
  }, [children, selectedChild, dispatch]);

  // Fetch homework whenever the selected child changes
  useEffect(() => {
    if (selectedChild) {
      dispatch(fetchChildHomework(selectedChild));
    }
  }, [dispatch, selectedChild]);

  // Handle child dropdown selection
  function handleChildChange(event) {
    dispatch(clearParentError());
    dispatch(setSelectedChild(event.target.value));
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Parent Dashboard
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Track your child's homework and academic progress.
      </Typography>

      {/* Child selection */}
      {childrenLoading ? (
        <CircularProgress />
      ) : (
        <TextField
          select
          fullWidth
          label="Select Child"
          value={selectedChild || ""}
          onChange={handleChildChange}
          sx={{ mb: 3 }}
          disabled={children.length === 0}
        >
          {children.map((child) => (
            <MenuItem key={child._id} value={child._id}>
              {child.name}
            </MenuItem>
          ))}
        </TextField>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!childrenLoading && children.length === 0 && (
        <Alert severity="info">
          No children are currently linked to your account.
        </Alert>
      )}

      {/* Homework list */}
      {homeworkLoading ? (
        <CircularProgress />
      ) : (
        selectedChild && (
          <Box>
            <Typography variant="h5" fontWeight={600} mb={2}>
              Homework and Progress
            </Typography>

            {homework.length === 0 ? (
              <Alert severity="info">
                No published homework found for this child.
              </Alert>
            ) : (
              <Stack spacing={2}>
                {homework.map((item) => {
                  const homeworkItem = item.homework;
                  const submission = item.submission;

                  return (
                    <Card key={homeworkItem._id}>
                      <CardContent>
                        <Stack spacing={1}>
                          <Typography variant="h6">
                            {homeworkItem.title}
                          </Typography>

                          <Typography color="text.secondary">
                            {homeworkItem.description}
                          </Typography>

                          <Typography variant="body2">
                            Due date:{" "}
                            {new Date(
                              homeworkItem.dueDate,
                            ).toLocaleDateString()}
                          </Typography>

                          <Box>
                            <Chip
                              label={
                                !submission
                                  ? "Not Submitted"
                                  : submission.status === "reviewed"
                                    ? "Reviewed"
                                    : "Submitted"
                              }
                              color={
                                !submission
                                  ? "warning"
                                  : submission.status === "reviewed"
                                    ? "success"
                                    : "info"
                              }
                            />
                          </Box>

                          {submission?.feedback && (
                            <Alert severity="success">
                              <strong>Teacher Feedback:</strong>{" "}
                              {submission.feedback}
                            </Alert>
                          )}
                        </Stack>
                      </CardContent>
                    </Card>
                  );
                })}
              </Stack>
            )}
          </Box>
        )
      )}
    </Box>
  );
}

export default ParentDashboard;
