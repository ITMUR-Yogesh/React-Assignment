
import { useState } from "react";

function Practical3() {
    const [name, setName] = useState("");

    const [students, setStudents] = useState(
        JSON.parse(localStorage.getItem("students")) || []
    );

    function addStudent() {
        if (name.trim() === "") return;

        const updated = [...students, name];

        setStudents(updated);
        localStorage.setItem("students", JSON.stringify(updated));

        setName("");
    }

    function deleteStudent(index) {
        const updated = students.filter((_, i) => i !== index);

        setStudents(updated);
        localStorage.setItem("students", JSON.stringify(updated));
    }

    return (
        <div>
            <h1>Practical 3</h1>
            <h2>Student Management System</h2>

            <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={addStudent}>Add Student</button>

            <h3>Student List</h3>

            {students.map((student, index) => (
                <p key={index}>
                    {student}
                    <button onClick={() => deleteStudent(index)}>
                        Delete
                    </button>
                </p>
            ))}
        </div>
    );
}

export default Practical3;
