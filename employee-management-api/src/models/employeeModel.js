// src/models/employeeModel.js
class Employee {
  constructor(id, name, email, position, salary, createdAt) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.position = position;
    this.salary = salary;
    this.createdAt = createdAt || new Date().toISOString();
  }

  // Validasi data employee
  static validate(data) {
    const errors = [];

    // Validasi name (nama lengkap)
    if (!data.name || data.name.trim() === "") {
      errors.push("Name is required");
    }

    // Validasi email (harus unik dan format valid)
    if (!data.email || data.email.trim() === "") {
      errors.push("Email is required");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        errors.push("Email format is invalid");
      }
    }

    // Validasi position (jabatan karyawan)
    if (!data.position || data.position.trim() === "") {
      errors.push("Position is required");
    }

    // Validasi salary (gaji karyawan, harus > 0)
    if (data.salary === undefined || data.salary === null) {
      errors.push("Salary is required");
    } else {
      const salaryNum = parseFloat(data.salary);
      if (isNaN(salaryNum) || salaryNum <= 0) {
        errors.push("Salary must be greater than 0");
      }
    }

    return {
      isValid: errors.length === 0,
      errors: errors,
    };
  }
}

module.exports = Employee;
