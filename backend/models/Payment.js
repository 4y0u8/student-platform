class Payment {
  constructor({ studentId, amount, date }) {
    this.studentId = studentId;
    this.amount = amount;
    this.date = date || new Date().toISOString();
  }
}

module.exports = Payment;
