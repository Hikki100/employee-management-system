// src/repositories/employeeRepository.js
const fs = require("fs");
const path = require("path");

// Path ke file JSON
const DATA_FILE = path.join(__dirname, "../../data/employees.json");

class EmployeeRepository {
  constructor() {
    // Pastikan folder data ada
    this.ensureDataFolder();
  }

  // Pastikan folder data dan file JSON ada
  ensureDataFolder() {
    const dataFolder = path.join(__dirname, "../../data");

    // Buat folder data jika belum ada
    if (!fs.existsSync(dataFolder)) {
      fs.mkdirSync(dataFolder, { recursive: true });
    }

    // Buat file employees.json jika belum ada
    if (!fs.existsSync(DATA_FILE)) {
      const initialData = [
        {
          id: 1,
          name: "John Doe",
          email: "john@example.com",
          position: "Software Engineer",
          salary: 8000000,
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "jane@example.com",
          position: "Product Manager",
          salary: 12000000,
          createdAt: new Date().toISOString(),
        },
      ];
      this.saveToFile(initialData);
    }
  }

  // Baca data dari file JSON
  readFromFile() {
    try {
      const data = fs.readFileSync(DATA_FILE, "utf8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Error reading data file:", error);
      return [];
    }
  }

  // Simpan data ke file JSON
  saveToFile(data) {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
      return true;
    } catch (error) {
      console.error("Error saving data file:", error);
      return false;
    }
  }

  // Get next ID
  getNextId() {
    const employees = this.readFromFile();
    if (employees.length === 0) {
      return 1;
    }
    const maxId = Math.max(...employees.map((emp) => emp.id));
    return maxId + 1;
  }

  // Ambil semua employee
  findAll() {
    return this.readFromFile();
  }

  // Ambil employee berdasarkan ID
  findById(id) {
    const employees = this.readFromFile();
    return employees.find((emp) => emp.id === parseInt(id));
  }

  // Ambil employee berdasarkan email
  findByEmail(email) {
    const employees = this.readFromFile();
    return employees.find((emp) => emp.email === email);
  }

  // Tambah employee baru
  create(employeeData) {
    const employees = this.readFromFile();
    const newEmployee = {
      id: this.getNextId(),
      ...employeeData,
      createdAt: new Date().toISOString(),
    };
    employees.push(newEmployee);
    this.saveToFile(employees);
    return newEmployee;
  }

  // Update employee
  update(id, employeeData) {
    const employees = this.readFromFile();
    const index = employees.findIndex((emp) => emp.id === parseInt(id));

    if (index === -1) {
      return null;
    }

    const updatedEmployee = {
      ...employees[index],
      ...employeeData,
      id: employees[index].id, // ID tidak boleh diubah
      createdAt: employees[index].createdAt, // createdAt tidak boleh diubah
    };

    employees[index] = updatedEmployee;
    this.saveToFile(employees);
    return updatedEmployee;
  }

  // Hapus employee
  delete(id) {
    const employees = this.readFromFile();
    const index = employees.findIndex((emp) => emp.id === parseInt(id));

    if (index === -1) {
      return false;
    }

    employees.splice(index, 1);
    this.saveToFile(employees);
    return true;
  }
}

module.exports = new EmployeeRepository();
