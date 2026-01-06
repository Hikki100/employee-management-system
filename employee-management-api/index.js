// index.js - Entry point aplikasi backend
const express = require("express");
const cors = require("cors");
const employeeController = require("./src/controllers/employeeController");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Employee Management API is running!" });
});

// Employee endpoints
app.get("/api/employees", employeeController.getAllEmployees);
app.get("/api/employees/:id", employeeController.getEmployeeById);
app.post("/api/employees", employeeController.createEmployee);
app.put("/api/employees/:id", employeeController.updateEmployee);
app.delete("/api/employees/:id", employeeController.deleteEmployee);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
