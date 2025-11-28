import React, { useEffect, useState } from "react";

function StudentData() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/users")        // Dummy API
      .then(res => res.json())
      .then(data => {
        setStudents(data.users);               // Store data
        setLoading(false);                     // Stop loading
      })
      .catch(err => {
        setError("Failed to fetch student data");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (error) {
    return <h3 style={{ color: "red" }}>{error}</h3>;
  }

  return (
    <div>
      <h2>Student Details</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.firstName} {s.lastName}</td>
              <td>{s.email}</td>
              <td>{s.address.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentData;
