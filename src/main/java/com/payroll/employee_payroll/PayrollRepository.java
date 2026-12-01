
package com.payroll.employee_payroll;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PayrollRepository extends JpaRepository<Payroll, Integer> {

    // Check whether payroll already exists
    boolean existsByEmployee_IdAndMonthAndYear(
            Integer employeeId, String month, int year
    );

    // Get payroll by month and year
    List<Payroll> findByMonthAndYear(String month, int year);

    // Delete payroll records of an employee
    void deleteByEmployee_Id(Integer employeeId);
}
