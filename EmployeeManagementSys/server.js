import express from 'express';
import mongoose from 'mongoose';
import { executionAsyncResource } from 'node:async_hooks';
import path from 'node:path';
import { stringify } from 'node:querystring';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, 'public')));

const ConnectDB = async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/CompanyDB');
    console.log("MongoDB connected successfully");
}

const employeeSchema = new mongoose.Schema({
    employeeID: Number,
    employeeName: String,
    age: Number,
    department: String,
    designation: String,
    salary: Number,
    city: String
})


// Collection 
const Employee = mongoose.model('Employee', employeeSchema);

app.post('/add-employee', async (req, res) => {
    try {
        const { employeeID, employeeName, age, department, designation, salary, city } = req.body;

        const employee = new Employee({
            employeeID: employeeID,
            employeeName: employeeName,
            age: age,
            department: department,
            designation: designation,
            salary: salary,
            city: city
        })
        await employee.save();
        res.json({
            success: true,
            message: "Employee Data Saved Successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to save employee data!"
        });
    }


})


app.listen(3000, () => {
    console.log("Server is running on port: 3000");
})
ConnectDB();