class Attendance {
  constructor({ studentId, date }) {
    this.studentId = studentId;
    this.date = date || new Date().toISOString();
  }
}

module.exports = Attendance;
