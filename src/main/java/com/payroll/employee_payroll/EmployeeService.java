
package com.payroll.employee_payroll;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final PayrollRepository payrollRepository;

    public EmployeeService(
            EmployeeRepository employeeRepository,
            PayrollRepository payrollRepository) {

        this.employeeRepository = employeeRepository;
        this.payrollRepository = payrollRepository;
    }

    // Add Employee
    public Employee saveEmployee(Employee employee) {

        double netSalary = employee.getSalary()
                + employee.getAllowances()
                - employee.getDeductions();

        employee.setNetSalary(netSalary);

        return employeeRepository.save(employee);
    }

    // Get All Employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get Employee By ID
    public Employee getEmployeeById(Integer id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    // Update Employee
    public Employee updateEmployee(Integer id, Employee updatedEmployee) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        employee.setName(updatedEmployee.getName());
        employee.setEmail(updatedEmployee.getEmail());
        employee.setSalary(updatedEmployee.getSalary());
        employee.setAllowances(updatedEmployee.getAllowances());
        employee.setDeductions(updatedEmployee.getDeductions());

        double netSalary = updatedEmployee.getSalary()
                + updatedEmployee.getAllowances()
                - updatedEmployee.getDeductions();

        employee.setNetSalary(netSalary);
        employee.setDepartment(updatedEmployee.getDepartment());

        // Preserve existing photo or update with a new photo
        if (updatedEmployee.getPhoto() != null
                && !updatedEmployee.getPhoto().isEmpty()) {

            employee.setPhoto(updatedEmployee.getPhoto());
        }

        return employeeRepository.save(employee);
    }

    // Delete Employee and Associated Payroll Records
    @Transactional
    public String deleteEmployee(Integer id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        // Delete employee's payroll records first
        payrollRepository.deleteByEmployee_Id(id);

        // Delete employee
        employeeRepository.delete(employee);

        return "Employee deleted successfully!";
    }
}
