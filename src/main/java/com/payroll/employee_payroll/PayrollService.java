
package com.payroll.employee_payroll;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    public PayrollService(
            PayrollRepository payrollRepository,
            EmployeeRepository employeeRepository) {

        this.payrollRepository = payrollRepository;
        this.employeeRepository = employeeRepository;
    }

    // Generate monthly payroll
    public List<Payroll> generatePayroll(String month, int year) {

        List<Employee> employees = employeeRepository.findAll();

        for (Employee employee : employees) {

            // Check duplicate payroll
            boolean alreadyExists =
                    payrollRepository.existsByEmployee_IdAndMonthAndYear(
                            employee.getId(), month, year
                    );

            if (alreadyExists) {
                continue;
            }

            Payroll payroll = new Payroll();

            payroll.setEmployee(employee);
            payroll.setMonth(month);
            payroll.setYear(year);

            payroll.setBasicSalary(employee.getSalary());
            payroll.setAllowances(employee.getAllowances());
            payroll.setDeductions(employee.getDeductions());

            double netSalary = employee.getSalary()
                    + employee.getAllowances()
                    - employee.getDeductions();

            payroll.setNetSalary(netSalary);

            payrollRepository.save(payroll);
        }

        return payrollRepository.findByMonthAndYear(month, year);
    }

    // Get all payroll records
    public List<Payroll> getAllPayroll() {
        return payrollRepository.findAll();
    }
    // Get payroll history by month and year
    public List<Payroll> getPayrollHistory(String month, int year) {
        return payrollRepository.findByMonthAndYear(month, year);
    }
}
