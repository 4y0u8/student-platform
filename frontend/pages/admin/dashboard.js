import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import QRCode from "qrcode.react";

export default function Dashboard() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [newFee, setNewFee] = useState("");

  // Fetch all students from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      });
  }, []);

  // Update remaining fees
  const handleUpdatePayment = async (id) => {
    if (newFee === "") return;
    const res = await fetch(`http://localhost:5000/api/students/${id}/payment`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ remainingFees: Number(newFee) }),
    });

    if (res.ok) {
      const updated = await res.json();
      setStudents(students.map((s) => (s._id === id ? updated : s)));
      setEditing(null);
      setNewFee("");
    } else {
      alert("Failed to update payment");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 1000, margin: "40px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>Admin Dashboard</h1>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <button
          onClick={() => router.push("/admin/add-student")}
          style={{
            background: "#0070f3",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ➕ Add Student
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <thead style={{ background: "#0070f3", color: "white" }}>
          <tr>
            <th style={{ padding: 12 }}>Name</th>
            <th>Email</th>
            <th>Sessions Done / Total</th>
            <th>Remaining Fees</th>
            <th>QR Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} style={{ textAlign: "center", borderBottom: "1px solid #ddd" }}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.sessionsDone} / {s.sessionsTotal}</td>
              <td>
                {editing === s._id ? (
                  <input
                    type="number"
                    value={newFee}
                    onChange={(e) => setNewFee(e.target.value)}
                    style={{ width: 80, padding: 5 }}
                  />
                ) : (
                  s.remainingFees.toFixed(2)
                )}
              </td>
              <td>
                <QRCode value={s._id} size={80} />
              </td>
              <td>
                {editing === s._id ? (
                  <>
                    <button
                      onClick={() => handleUpdatePayment(s._id)}
                      style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        marginRight: 5,
                        borderRadius: 5,
                        cursor: "pointer",
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => { setEditing(null); setNewFee(""); }}
                      style={{
                        background: "gray",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: 5,
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setEditing(s._id)}
                      style={{
                        background: "#0070f3",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: 5,
                        cursor: "pointer",
                        marginRight: 5,
                      }}
                    >
                      Edit Payment
                    </button>
                    <button
                      onClick={() => router.push(`/student/${s._id}`)}
                      style={{
                        background: "#00b300",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: 5,
                        cursor: "pointer",
                      }}
                    >
                      View Student
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
