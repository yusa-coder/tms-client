import { Temporal } from "@js-temporal/polyfill";
import { isStudent, parseStudent } from "./models/student.model.js";
// ─── Exercise 2: Test readonly and optional constraints ───────────────────────
const student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: Temporal.Now.instant(),
};
// Uncomment to see compile-time errors:
// student.id = "STU-999";              // Error: readonly property
// console.log(student.gpa.toFixed(2)); // Error: gpa may be undefined
// Safe optional access with nullish coalescing
console.log("GPA:", student.gpa?.toFixed(2) ?? "Not yet graded");
// ─── Exercise 2: Course and EnrollmentRecord ──────────────────────────────────
const course = {
    id: "CSE-101",
    title: "Introduction to Computer Science",
    capacity: 30,
    startDate: Temporal.PlainDate.from("2025-09-01"),
};
const enrollment = {
    studentId: student.id,
    courseCode: course.id,
    enrolledAt: Temporal.Now.instant(),
};
console.log(`Enrolled ${student.name} in ${course.title}`);
console.log(`Enrolled at: ${enrollment.enrolledAt.toString()}`);
// ─── Exercise 3: Type guard ───────────────────────────────────────────────────
function processStudent(raw) {
    if (isStudent(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} — GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
processStudent(42);
// ─── Exercise 3B: parseStudent ────────────────────────────────────────────────
console.log("\n--- parseStudent ---");
// Valid data: returns a Student object
const parsed = parseStudent({ id: "STU-002", name: "Yared Alemu" });
console.log("Parsed:", parsed);
// Invalid data: throws a descriptive TypeError
try {
    parseStudent({ id: 42, name: "Test" });
}
catch (err) {
    console.error("Caught:", err.message);
}
