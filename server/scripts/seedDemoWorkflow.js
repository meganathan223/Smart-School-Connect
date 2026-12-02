import mongoose from "mongoose";

import { connectDB } from "../src/config/db.js";

import User from "../src/models/User.js";
import SchoolClass from "../src/models/SchoolClass.js";
import Homework from "../src/models/Homework.js";
import Submission from "../src/models/Submission.js";

async function seedDemoWorkflow() {
  try {
    // Prevent demo data from being inserted into production
    if (process.env.NODE_ENV === "production") {
      throw new Error("Demo workflow seeding is not allowed in production.");
    }

    // Connect to MongoDB
    await connectDB();

    // Find existing demo users
    const teacher = await User.findOne({ email: "teacher@school.com" });
    const student = await User.findOne({ email: "student@school.com" });

    if (!teacher || !student) {
      throw new Error("Demo users not found. Run seedDemoUsers.js first.");
    }

    // Find the student's assigned class
    if (!student.classId) {
      throw new Error("The demo student has no assigned class.");
    }

    const schoolClass = await SchoolClass.findById(student.classId);

    if (
      !schoolClass ||
      schoolClass.teacherId.toString() !== teacher._id.toString()
    ) {
      throw new Error(
        "Demo teacher and student class assignments do not match.",
      );
    }

    // Create a due date seven days from today
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);

    // Demo homework records
    const homeworkData = [
      {
        title: "JavaScript Basics",
        description:
          "Explain the difference between let, const, and var with examples.",
        status: "published",
      },
      {
        title: "React Components",
        description:
          "Explain React components and create a simple example of a functional component.",
        status: "published",
      },
      {
        title: "Advanced React",
        description: "Explain the purpose of useMemo and useCallback",
        status: "draft",
      },
    ];

    const createdHomework = [];

    // Create homework only if it does not already exist
    for (const item of homeworkData) {
      let homework = await Homework.findOne({
        title: item.title,
        classId: schoolClass._id,
        createdBy: teacher._id,
      });

      if (!homework) {
        homework = await Homework.create({
          ...item,
          classId: schoolClass._id,
          createdBy: teacher._id,
          dueDate,
        });

        console.log(`Created homework: ${item.title}`);
      } else {
        console.log(`Homework already exists: ${item.title}`);
      }

      createdHomework.push(homework);
    }

    // Find JavaScript Basics homework
    const javascriptHomework = createdHomework.find(
      (item) => item.title === "JavaScript Basics",
    );

    // Create one existing student submission for teacher review
    const existingSubmission = await Submission.findOne({
      homeworkId: javascriptHomework._id,
      studentId: student._id,
    });

    if (!existingSubmission) {
      await Submission.create({
        homeworkId: javascriptHomework._id,
        studentId: student._id,
        answerText:
          "let allows reassignment, const does not allow reassignment, and var is function-scoped.",
        status: "submitted",
        submittedAt: new Date(),
      });

      console.log("Created demo student submission.");
    } else {
      console.log("Demo student submission already exists.");
    }

    console.log("\nDemo workflow data created successfully.");
    console.log("Teacher:", teacher.email);
    console.log("Student:", student.email);
    console.log("Class:", schoolClass.className, schoolClass.section);
  } catch (error) {
    console.error("Demo workflow seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDemoWorkflow();
