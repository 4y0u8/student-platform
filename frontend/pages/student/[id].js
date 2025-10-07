import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import QRCode from "qrcode.react";

// Load QR scanner only on client side
const QrReader = dynamic(() => import("react-qr-scanner"), { ssr: false });

export default function Student() {
  const router = useRouter();
  const { id } = router.query;
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch student data
  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:5000/api/students/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data));
  }, [id]);

  // Handle scanning QR code
  const handleScan = async (qr) => {
    if (qr && qr.text === id) {
      await markAttendance();
    }
  };

  const handleError = (err) => console.error(err);

  // Function to mark attendance
  const markAttendance = async () => {
    const res = await fetch(`http://localhost:5000/api/scan/${id}`, {
      method: "POST",
    });
    if (res.ok) {
      const data = await res.json();
      setStudent(data.student);
      setMessage("✅ Attendance recorded!");
    } else {
      setMessage("❌ Failed to mark attendance");
    }
  };

  if (!student) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>{student.name}</h1>
      <p>Class: {student.classTime || "N/A"}</p>
      <p>
        Sessions: {student.sessionsDone} / {student.sessionsTotal}
      </p>
      <p>Remaining Fees: {student.remainingFees.toFixed(2)}</p>

      <hr style={{ margin: "20px 0" }} />

      <h3>Scan QR Code to mark attendance</h3>
      <p style={{ color: "gray" }}>Scan the QR code given by the admin:</p>

      <QrReader
        delay={300}
        onError={handleError}
        onScan={handleScan}
        style={{ width: 300, margin: "0 auto", display: "block" }}
      />

      <p style={{ textAlign: "center", margin: "10px 0" }}>— OR —</p>

      <div style={{ textAlign: "center" }}>
        <QRCode value={id} size={150} />
        <p style={{ color: "gray", marginTop: 5 }}>Scan this QR code if needed</p>

        <button
          onClick={markAttendance}
          style={{
            background: "#0070f3",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 8,
            marginTop: 10,
            cursor: "pointer",
          }}
        >
          Simulate Scan
        </button>
      </div>

      {message && <p style={{ textAlign: "center", marginTop: 15 }}>{message}</p>}
    </div>
  );
}
