// src/services/employeeService.js
const employeeRepository = require("../repositories/employeeRepository");
const Employee = require("../models/employeeModel");

class EmployeeService {
  // Get all employees
  getAllEmployees() {
    return employeeRepository.findAll();
  }

  // Get employee by ID
  getEmployeeById(id) {
    const employee = employeeRepository.findById(id);
    if (!employee) {
      throw new Error("Employee not found");
    }
    return employee;
  }

  // Create new employee
  createEmployee(employeeData) {
    // Validasi data
    const validation = Employee.validate(employeeData);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(", "));
    }

    // Cek email sudah ada atau belum
    const existingEmployee = employeeRepository.findByEmail(employeeData.email);
    if (existingEmployee) {
      throw new Error("Email already exists");
    }

    // Buat employee baru
    return employeeRepository.create(employeeData);
  }

  // Update employee
  updateEmployee(id, employeeData) {
    // Cek apakah employee ada
    const existingEmployee = employeeRepository.findById(id);
    if (!existingEmployee) {
      throw new Error("Employee not found");
    }

    // Validasi data
    const validation = Employee.validate(employeeData);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(", "));
    }

    // Cek email unik (kecuali email milik employee yang sama)
    const employeeWithEmail = employeeRepository.findByEmail(
      employeeData.email
    );
    if (employeeWithEmail && employeeWithEmail.id !== parseInt(id)) {
      throw new Error("Email already exists");
    }

    // Update employee
    return employeeRepository.update(id, employeeData);
  }

  // Delete employee
  deleteEmployee(id) {
    // Cek apakah employee ada
    const existingEmployee = employeeRepository.findById(id);
    if (!existingEmployee) {
      throw new Error("Employee not found");
    }

    return employeeRepository.delete(id);
  }
}

module.exports = new EmployeeService();
