import { useState } from "react";
import { useRouter } from "next/router";

export default function AddStudent() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    totalFees: "",
    sessionsTotal: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation
    if (!form.name || !form.email || !form.totalFees || !form.sessionsTotal) {
      setMessage("⚠️ Please fill in all fields");
      return;
    }

    const body = {
      ...form,
      totalFees: Number(form.totalFees),
      remainingFees: Number(form.totalFees),
      sessionsTotal: Number(form.sessionsTotal),
      sessionsDone: 0,
    };

    try {
      const res = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setMessage("✅ Student added successfully!");
        setTimeout(() => router.push("/admin/dashboard"), 1000);
      } else {
        setMessage("❌ Failed to add student");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Server error");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Add New Student</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={{ padding: 10, fontSize: 16 }}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ padding: 10, fontSize: 16 }}
        />

        <input
          name="totalFees"
          placeholder="Total Fees"
          type="number"
          value={form.totalFees}
          onChange={handleChange}
          style={{ padding: 10, fontSize: 16 }}
        />

        <input
          name="sessionsTotal"
          placeholder="Total Sessions"
          type="number"
          value={form.sessionsTotal}
          onChange={handleChange}
          style={{ padding: 10, fontSize: 16 }}
        />

        <button
          type="submit"
          style={{
            background: "#0070f3",
            color: "white",
            border: "none",
            padding: 12,
            fontSize: 16,
            cursor: "pointer",
            borderRadius: 8,
            marginTop: 10,
          }}
        >
          Add Student
        </button>
      </form>

      {message && (
        <p style={{ marginTop: 20, textAlign: "center", color: "#333" }}>
          {message}
        </p>
      )}
    </div>
  );
}
