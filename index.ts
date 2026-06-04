import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent, parseStudent } from "./models/student.model.js";
import { Course, CourseStatus, describeCourse } from "./models/course.model.js";
import { EnrollmentRecord, EnrollmentStatus, describeEnrollment } from "./models/enrollment.model.js";
import { AssessmentItem, calculateGrade } from "./models/assessment.model.js";
import { ApiResponse, renderResponse } from "./models/api-response.model.js";

console.log("══════════════════════════════════════");
console.log("  SESSION 1 — Type Safety & Models");
console.log("══════════════════════════════════════\n");

// ─── Exercise 2: Student, Course, EnrollmentRecord ────────────────────────────

const student: Student = {
  id: "STU-001",
  name: "Hana Tadesse",
  enrollmentDate: Temporal.Now.instant(),
};

console.log("GPA:", student.gpa?.toFixed(2) ?? "Not yet graded");

const course: Course = {
  id: "CSE-101",
  title: "Introduction to Computer Science",
  capacity: 30,
  startDate: Temporal.PlainDate.from("2025-09-01"),
};

const enrollment: EnrollmentRecord = {
  studentId: student.id,
  courseCode: course.id,
  enrolledAt: Temporal.Now.instant(),
};

console.log(`Enrolled ${student.name} in ${course.title}`);
console.log(`Enrolled at: ${enrollment.enrolledAt.toString()}`);

// ─── Exercise 3: Type guards ──────────────────────────────────────────────────

function processStudent(raw: unknown): void {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} — GPA: ${gpaDisplay}`);
  } else {
    console.error("Invalid student data received");
  }
}

processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
processStudent(42);

const parsed = parseStudent({ id: "STU-002", name: "Yared Alemu" });
console.log("Parsed student:", parsed.name);

try {
  parseStudent({ id: 42, name: "Test" });
} catch (err) {
  console.error("Caught:", (err as Error).message);
}

console.log("\n══════════════════════════════════════");
console.log("  SESSION 2 — Unions, Generics, Temporal");
console.log("══════════════════════════════════════\n");

// ─── Exercise 4: Discriminated union — AssessmentItem ────────────────────────

const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10,
};

const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90,
};

console.log(`Quiz grade: ${calculateGrade(quiz)}%`);  // 80
console.log(`Lab grade: ${calculateGrade(lab)}%`);    // 87

// Uncomment to verify readonly compile error:
// quiz.id = "QUIZ-999";

// ─── Exercise 5: Enrollment lifecycle ────────────────────────────────────────

const pending: EnrollmentStatus = {
  status: "PENDING",
  requestedAt: Temporal.Now.instant(),
  studentId: "STU-001",
  courseId: "CRS-101",
};

const active: EnrollmentStatus = {
  status: "ACTIVE",
  startDate: Temporal.PlainDate.from("2026-09-01"),
  currentGrade: 78,
};

const completed: EnrollmentStatus = {
  status: "COMPLETED",
  finalGrade: 91,
  completedAt: Temporal.Now.instant(),
};

console.log(describeEnrollment(pending));
console.log(describeEnrollment(active));
console.log(describeEnrollment(completed));

// ─── Exercise 5B: Course lifecycle ───────────────────────────────────────────

const webDev: CourseStatus = {
  status: "ACTIVE",
  enrolledCount: 28,
  startDate: Temporal.PlainDate.from("2026-09-01"),
};

const draft: CourseStatus = {
  status: "DRAFT",
  createdBy: "Admin",
  createdAt: Temporal.Now.instant(),
};

console.log(describeCourse(webDev));
console.log(describeCourse(draft));

// ─── Exercise 6: Generic ApiResponse<T> ──────────────────────────────────────

const studentRes: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "STU-001",
    name: "Dawit Bekele",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.4,
  },
  fetchedAt: Temporal.Now.instant(),
};

const courseListRes: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "CRS-101",
      title: "Web Development Fundamentals",
      capacity: 30,
      startDate: Temporal.PlainDate.from("2026-09-01"),
    },
  ],
  fetchedAt: Temporal.Now.instant(),
};

const loadingRes: ApiResponse<Student> = { status: "loading" };
const errorRes: ApiResponse<Student> = {
  status: "error",
  message: "Not found",
  statusCode: 404,
};

console.log(renderResponse(studentRes, (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`));
console.log(renderResponse(courseListRes, (courses) => courses.map((c) => c.title).join(", ")));
console.log(renderResponse(loadingRes, () => ""));
console.log(renderResponse(errorRes, () => ""));

// ─── Exercise 7: Temporal timestamps ─────────────────────────────────────────

const approvedAt = Temporal.Now.instant();
console.log(`\nApproved at (UTC): ${approvedAt}`);

const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis:  ${addisTime.toPlainTime()}`);
console.log(`London: ${londonTime.toPlainTime()}`);

const courseStart = Temporal.PlainDate.from("2026-09-01");
const today = Temporal.Now.plainDateISO();
const daysUntilStart = today.until(courseStart).total({ unit: "days" });
console.log(`${Math.floor(daysUntilStart)} days until course starts`);

const deadline = Temporal.PlainDate.from("2026-12-15");
const remaining = today.until(deadline);
console.log(`${Math.floor(remaining.total({ unit: "days" }))} days until assignment is due`);