// ---------- Configuration ----------
// Each entry links a form field to its error message and its output cell.
// Looping over this list avoids repeating the same code for every field.
const formFields = [
    { id: "studentId",        label: "Student ID",        outputId: "outStudentId" },
    { id: "fullName",         label: "Full Name",         outputId: "outFullName" },
    { id: "course",           label: "Course",            outputId: "outCourse" },
    { id: "yearLevel",        label: "Year Level",        outputId: "outYearLevel" },
    { id: "subjectName",      label: "Subject Name",      outputId: "outSubjectName" },
    { id: "enrollmentStatus", label: "Enrollment Status", outputId: "outEnrollmentStatus" }
];

const studentForm = document.getElementById("studentForm");
const outputSection = document.getElementById("output");

// ---------- Validation ----------
// Checks one required field; shows or clears its error message.
function validateField(field) {
    const input = document.getElementById(field.id);
    const errorElement = document.getElementById(field.id + "Error");
    const isEmpty = input.value.trim() === "";

    errorElement.textContent = isEmpty ? field.label + " is required." : "";
    input.classList.toggle("invalid", isEmpty);

    return !isEmpty;
}

// Validates every field and returns true only if all are filled in.
function validateForm() {
    let isFormValid = true;

    formFields.forEach(function (field) {
        if (!validateField(field)) {
            isFormValid = false;
        }
    });

    return isFormValid;
}

// ---------- Data ----------
// Combines student information and enrollment information into ONE object.
// This is the "integration" step: both components share the same record.
function collectStudentRecord() {
    const record = {};

    formFields.forEach(function (field) {
        record[field.id] = document.getElementById(field.id).value.trim();
    });

    return record;
}

// ---------- Display ----------
// Shows the combined record in a single output section.
function displayStudentRecord(record) {
    formFields.forEach(function (field) {
        document.getElementById(field.outputId).textContent = record[field.id];
    });

    // Color the status badge depending on the enrollment status
    const statusBadge = document.getElementById("outEnrollmentStatus");
    statusBadge.className = "badge " + record.enrollmentStatus.toLowerCase();

    outputSection.classList.remove("hidden");
}

// ---------- Events ----------
studentForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    if (validateForm()) {
        displayStudentRecord(collectStudentRecord());
    } else {
        outputSection.classList.add("hidden");
    }
});

// Clear errors and hide the output when the form is reset
studentForm.addEventListener("reset", function () {
    formFields.forEach(function (field) {
        document.getElementById(field.id + "Error").textContent = "";
        document.getElementById(field.id).classList.remove("invalid");
    });
    outputSection.classList.add("hidden");
});
