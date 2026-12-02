import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  fetchParentChildren,
  fetchChildHomework,
} from "../../features/parent/parentThunks";

import {
  setSelectedChild,
  clearParentError,
} from "../../features/parent/parentSlice";

function ChildProgressPage() {
  const dispatch = useDispatch();

  const {
    children,
    homework,
    selectedChild,
    childrenLoading,
    homeworkLoading,
    error,
  } = useSelector((state) => state.parent);

  // Fetch children when the page loads
  useEffect(() => {
    if (children.length === 0) {
      dispatch(fetchParentChildren());
    }
  }, [dispatch, children.length]);

  // Automatically select the only child
  useEffect(() => {
    if (!selectedChild && children.length === 1) {
      dispatch(setSelectedChild(children[0]._id));
    }
  }, [children, selectedChild, dispatch]);

  // Fetch homework when a child is selected
  useEffect(() => {
    if (selectedChild) {
      dispatch(fetchChildHomework(selectedChild));
    }
  }, [selectedChild, dispatch]);

  // Handle child selection
  function handleChildChange(event) {
    dispatch(clearParentError());
    dispatch(setSelectedChild(event.target.value));
  }

  // Calculate progress statistics
  const totalHomework = homework.length;

  const submittedCount = homework.filter(
    (item) => item.submission !== null,
  ).length;

  const reviewedCount = homework.filter(
    (item) => item.submission?.status === "reviewed",
  ).length;

  const pendingCount = totalHomework - submittedCount;

  const completionPercentage =
    totalHomework > 0 ? Math.round((submittedCount / totalHomework) * 100) : 0;

  // Reusable progress card
  function ProgressCard({ title, value }) {
    return (
      <Card sx={{ flex: 1, minWidth: 150 }}>
        <CardContent>
          <Typography color="text.secondary" variant="body2">
            {title}
          </Typography>

          <Typography variant="h4" fontWeight={700} mt={1}>
            {value}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Child's Progress
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Monitor homework completion and teacher reviews.
      </Typography>

      {/* Child selector */}
      {childrenLoading ? (
        <CircularProgress />
      ) : (
        <TextField
          select
          fullWidth
          label="Select Child"
          value={selectedChild || ""}
          onChange={handleChildChange}
          disabled={children.length === 0}
          sx={{ mb: 3 }}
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
        <Alert severity="info">No children are linked to your account.</Alert>
      )}

      {/* Progress statistics */}
      {homeworkLoading ? (
        <CircularProgress />
      ) : selectedChild ? (
        <>
          <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap" mb={3}>
            <ProgressCard title="Total Homework" value={totalHomework} />

            <ProgressCard title="Submitted" value={submittedCount} />

            <ProgressCard title="Reviewed" value={reviewedCount} />

            <ProgressCard title="Pending" value={pendingCount} />
          </Stack>

          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Overall Completion
              </Typography>

              <Typography variant="h3" fontWeight={700} mb={1}>
                {completionPercentage}%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={completionPercentage}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  mb: 2,
                }}
              />

              <Typography color="text.secondary">
                {submittedCount} out of {totalHomework} homework tasks
                submitted.
              </Typography>
            </CardContent>
          </Card>
        </>
      ) : null}
    </Box>
  );
}

export default ChildProgressPage;
