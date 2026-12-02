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

import { fetchStudentHomework } from "../../../features/homework/homeworkThunks";

import {
  createSubmissionThunk,
  fetchStudentSubmissions,
} from "../../../features/submissions/submissionThunks";

import { clearSubmissionError } from "../../../features/submissions/submissionSlice";

function StudentHomeworkPage() {
  const dispatch = useDispatch();

  // Homework state
  const {
    homework,
    fetchLoading: homeworkLoading,
    error: homeworkError,
  } = useSelector((state) => state.homework);

  // Submission state
  const {
    submissions,
    fetchLoading: submissionsLoading,
    createLoading,
    error: submissionError,
  } = useSelector((state) => state.submissions);

  // Store each homework answer separately using its homework ID
  const [answers, setAnswers] = useState({});

  const [successMessage, setSuccessMessage] = useState("");

  // Load homework and previous submissions when the page opens
  useEffect(() => {
    dispatch(fetchStudentHomework());
    dispatch(fetchStudentSubmissions());
  }, [dispatch]);

  // Update the answer for a particular homework
  function handleAnswerChange(homeworkId, value) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [homeworkId]: value,
    }));
  }

  // Find whether the student has already submitted this homework
  function getSubmission(homeworkId) {
    return submissions.find((submission) => {
      const submittedHomeworkId =
        typeof submission.homeworkId === "object"
          ? submission.homeworkId?._id
          : submission.homeworkId;

      return submittedHomeworkId === homeworkId;
    });
  }

  // Submit the student's answer
  async function handleSubmit(homeworkId) {
    const answerText = answers[homeworkId]?.trim();

    if (!answerText) {
      return;
    }

    setSuccessMessage("");
    dispatch(clearSubmissionError());

    try {
      await dispatch(
        createSubmissionThunk({
          homeworkId,
          answerText,
        }),
      ).unwrap();

      // Clear the answer after successful submission
      setAnswers((previousAnswers) => ({
        ...previousAnswers,
        [homeworkId]: "",
      }));

      setSuccessMessage("Your homework was submitted successfully.");

      // Refresh submissions so populated homework details are available
      dispatch(fetchStudentSubmissions());
    } catch (error) {
      // The Redux slice stores the error message
    }
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        My Homework
      </Typography>

      <Typography color="text.secondary" mb={3}>
        View your assignments and submit your answers.
      </Typography>

      {homeworkError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {homeworkError}
        </Alert>
      )}

      {submissionError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {submissionError}
        </Alert>
      )}

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {(homeworkLoading || submissionsLoading) && <CircularProgress />}

      {!homeworkLoading && homework.length === 0 && (
        <Alert severity="info">
          No homework has been assigned to your class yet.
        </Alert>
      )}

      {!homeworkLoading && homework.length > 0 && (
        <Stack spacing={2}>
          {homework.map((item) => {
            const submission = getSubmission(item._id);

            return (
              <Card key={item._id} variant="outlined">
                <CardContent>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {item.title}
                      </Typography>

                      <Typography color="text.secondary" mt={1}>
                        {item.description}
                      </Typography>

                      <Typography variant="body2" mt={1}>
                        Due date: {new Date(item.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>

                    {submission ? (
                      // Show the submission status if already submitted
                      <Box>
                        <Chip
                          label={
                            submission.status === "reviewed"
                              ? "Reviewed"
                              : "Submitted - Awaiting Review"
                          }
                          color={
                            submission.status === "reviewed"
                              ? "success"
                              : "info"
                          }
                        />

                        {submission.status === "reviewed" &&
                          submission.feedback && (
                            <Alert severity="success" sx={{ mt: 2 }}>
                              <Typography fontWeight={600}>
                                Teacher Feedback
                              </Typography>

                              {submission.feedback}
                            </Alert>
                          )}
                      </Box>
                    ) : (
                      // Show the answer form if not yet submitted
                      <Stack spacing={2}>
                        <TextField
                          fullWidth
                          multiline
                          minRows={4}
                          label="Write your answer"
                          placeholder="Enter your homework answer..."
                          value={answers[item._id] || ""}
                          onChange={(event) =>
                            handleAnswerChange(item._id, event.target.value)
                          }
                        />

                        <Box>
                          <Button
                            variant="contained"
                            disabled={
                              createLoading || !answers[item._id]?.trim()
                            }
                            onClick={() => handleSubmit(item._id)}
                          >
                            {createLoading ? "Submitting..." : "Submit Answer"}
                          </Button>
                        </Box>
                      </Stack>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Box>
  );
}

export default StudentHomeworkPage;
