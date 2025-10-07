class Student {
  constructor({ name, classTime, totalFees, sessionsTotal }) {
    this._id = Date.now().toString();
    this.name = name;
    this.classTime = classTime;
    this.totalFees = Number(totalFees || 0);
    this.remainingFees = Number(totalFees || 0);
    this.sessionsTotal = Number(sessionsTotal || 0);
    this.sessionsDone = 0;
  }
}

module.exports = Student;
