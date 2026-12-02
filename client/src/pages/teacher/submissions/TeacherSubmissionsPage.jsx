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
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  fetchTeacherSubmissions,
  reviewSubmissionThunk,
} from "../../../features/submissions/submissionThunks";

import { clearSubmissionError } from "../../../features/submissions/submissionSlice";

function TeacherSubmissionsPage() {
  const dispatch = useDispatch();

  // Read teacher submission data from Redux
  const { teacherSubmissions, teacherFetchLoading, reviewLoading, error } =
    useSelector((state) => state.submissions);

  // Store feedback separately for each submission
  const [feedback, setFeedback] = useState({});

  // Success message after reviewing
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch teacher submissions when page opens
  useEffect(() => {
    dispatch(fetchTeacherSubmissions());
  }, [dispatch]);

  // Update feedback for a particular submission
  function handleFeedbackChange(submissionId, value) {
    setFeedback((previousFeedback) => ({
      ...previousFeedback,
      [submissionId]: value,
    }));
  }

  // Submit teacher feedback
  async function handleReview(submissionId) {
    const feedbackText = feedback[submissionId]?.trim();

    if (!feedbackText) {
      return;
    }

    setSuccessMessage("");
    dispatch(clearSubmissionError());

    try {
      await dispatch(
        reviewSubmissionThunk({
          submissionId,
          feedback: feedbackText,
        }),
      ).unwrap();

      setSuccessMessage("Submission reviewed successfully.");

      // Refresh to display the updated review status
      dispatch(fetchTeacherSubmissions());
    } catch (error) {
      // Redux stores the error message
    }
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Student Submissions
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Review student answers and provide feedback.
      </Typography>

      {/* Success message */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {/* Error message */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Loading */}
      {teacherFetchLoading ? (
        <Box display="flex" sx={{ justifyContent: "center" }} py={5}>
          <CircularProgress />
        </Box>
      ) : teacherSubmissions.length === 0 ? (
        <Alert severity="info">No student submissions are available yet.</Alert>
      ) : (
        <Stack spacing={2}>
          {teacherSubmissions.map((submission) => (
            <Card key={submission._id} variant="outlined">
              <CardContent>
                <Stack spacing={2}>
                  {/* Student and homework details */}
                  <Box>
                    <Typography variant="h6" fontWeight={600}>
                      {submission.homeworkId?.title}
                    </Typography>

                    <Typography color="text.secondary">
                      Student: {submission.studentId?.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Submitted:{" "}
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </Typography>
                  </Box>

                  {/* Student's answer */}
                  <Box>
                    <Typography fontWeight={600} mb={1}>
                      Student Answer
                    </Typography>

                    <Typography
                      sx={{
                        whiteSpace: "pre-wrap",
                        bgcolor: "action.hover",
                        p: 2,
                        borderRadius: 2,
                      }}
                    >
                      {submission.answerText}
                    </Typography>
                  </Box>

                  {/* Submission status */}
                  <Box>
                    <Chip
                      label={submission.status}
                      color={
                        submission.status === "reviewed" ? "success" : "warning"
                      }
                    />
                  </Box>

                  {/* Existing feedback or review input */}
                  {submission.status === "reviewed" ? (
                    <Alert severity="success">
                      <Typography fontWeight={600}>Your Feedback</Typography>

                      {submission.feedback}
                    </Alert>
                  ) : (
                    <>
                      <TextField
                        fullWidth
                        multiline
                        minRows={3}
                        label="Write feedback"
                        placeholder="Enter feedback for the student..."
                        value={feedback[submission._id] || ""}
                        onChange={(event) =>
                          handleFeedbackChange(
                            submission._id,
                            event.target.value,
                          )
                        }
                      />

                      <Box>
                        <Button
                          variant="contained"
                          disabled={
                            reviewLoading || !feedback[submission._id]?.trim()
                          }
                          onClick={() => handleReview(submission._id)}
                        >
                          {reviewLoading ? "Saving..." : "Submit Review"}
                        </Button>
                      </Box>
                    </>
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default TeacherSubmissionsPage;
