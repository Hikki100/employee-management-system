// src/App.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:3001/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    salary: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // Fetch semua employee saat component dimuat
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Fungsi untuk fetch semua employee
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEmployees(response.data.data);
      setLoading(false);
    } catch (error) {
      showMessage("error", "Failed to fetch employees");
      setLoading(false);
    }
  };

  // Handle perubahan input form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error untuk field yang sedang diubah
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validasi form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email format is invalid";
    }

    if (!formData.position.trim()) {
      newErrors.position = "Position is required";
    }

    if (!formData.salary) {
      newErrors.salary = "Salary is required";
    } else if (parseFloat(formData.salary) <= 0) {
      newErrors.salary = "Salary must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Show message
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => {
      setMessage({ type: "", text: "" });
    }, 3000);
  };

  // Handle submit form (Create atau Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        // Update
        await axios.put(`${API_URL}/${editingId}`, formData);
        showMessage("success", "Employee updated successfully");
      } else {
        // Create
        await axios.post(API_URL, formData);
        showMessage("success", "Employee created successfully");
      }

      // Reset form dan fetch ulang data
      resetForm();
      fetchEmployees();
      setLoading(false);
    } catch (error) {
      showMessage("error", error.response?.data?.message || "Operation failed");
      setLoading(false);
    }
  };

  // Edit employee
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      salary: employee.salary,
    });
    setEditingId(employee.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      setLoading(true);
      await axios.delete(`${API_URL}/${id}`);
      showMessage("success", "Employee deleted successfully");
      fetchEmployees();
      setLoading(false);
    } catch (error) {
      showMessage("error", "Failed to delete employee");
      setLoading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      position: "",
      salary: "",
    });
    setEditingId(null);
    setErrors({});
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Employee Management System</h1>

        {/* Message Alert */}
        {message.text && (
          <div className={`alert alert-${message.type}`}>{message.text}</div>
        )}

        {/* Form */}
        <div className="form-container">
          <h2>{editingId ? "Edit Employee" : "Add New Employee"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
                placeholder="Enter full name"
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "error" : ""}
                placeholder="Enter email address"
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label>Position *</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className={errors.position ? "error" : ""}
                placeholder="Enter position"
              />
              {errors.position && (
                <span className="error-message">{errors.position}</span>
              )}
            </div>

            <div className="form-group">
              <label>Salary (IDR) *</label>
              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className={errors.salary ? "error" : ""}
                placeholder="Enter salary"
              />
              {errors.salary && (
                <span className="error-message">{errors.salary}</span>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading
                  ? "Processing..."
                  : editingId
                  ? "Update Employee"
                  : "Add Employee"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Employee List */}
        <div className="table-container">
          <h2>Employee List</h2>
          {loading ? (
            <p>Loading...</p>
          ) : employees.length === 0 ? (
            <p>No employees found. Add your first employee above.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Position</th>
                  <th>Salary (IDR)</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee, index) => (
                  <tr key={employee.id}>
                    <td>{index + 1}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.position}</td>
                    <td>{employee.salary.toLocaleString("id-ID")}</td>
                    <td>
                      {new Date(employee.createdAt).toLocaleDateString("id-ID")}
                    </td>
                    <td>
                      <button
                        className="btn btn-edit"
                        onClick={() => handleEdit(employee)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(employee.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
