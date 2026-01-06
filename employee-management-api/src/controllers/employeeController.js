// src/controllers/employeeController.js
const employeeService = require("../services/employeeService");

class EmployeeController {
  // GET /api/employees - Menampilkan semua karyawan
  getAllEmployees(req, res) {
    try {
      const employees = employeeService.getAllEmployees();
      res.json({
        success: true,
        data: employees,
        message: "Employees retrieved successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // GET /api/employees/:id - Menampilkan detail 1 karyawan
  getEmployeeById(req, res) {
    try {
      const { id } = req.params;
      const employee = employeeService.getEmployeeById(id);
      res.json({
        success: true,
        data: employee,
        message: "Employee retrieved successfully",
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // POST /api/employees - Menambahkan data karyawan baru
  createEmployee(req, res) {
    try {
      const employeeData = req.body;
      const newEmployee = employeeService.createEmployee(employeeData);
      res.status(201).json({
        success: true,
        data: newEmployee,
        message: "Employee created successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // PUT /api/employees/:id - Mengubah data karyawan
  updateEmployee(req, res) {
    try {
      const { id } = req.params;
      const employeeData = req.body;
      const updatedEmployee = employeeService.updateEmployee(id, employeeData);
      res.json({
        success: true,
        data: updatedEmployee,
        message: "Employee updated successfully",
      });
    } catch (error) {
      const statusCode = error.message === "Employee not found" ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message,
      });
    }
  }

  // DELETE /api/employees/:id - Menghapus data karyawan
  deleteEmployee(req, res) {
    try {
      const { id } = req.params;
      employeeService.deleteEmployee(id);
      res.json({
        success: true,
        message: "Employee deleted successfully",
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new EmployeeController();
