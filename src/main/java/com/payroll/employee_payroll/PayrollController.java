
package com.payroll.employee_payroll;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/payroll")
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    // Generate monthly payroll
    @PostMapping("/generate")
    public List<Payroll> generatePayroll(
            @RequestParam String month,
            @RequestParam int year) {

        return payrollService.generatePayroll(month, year);
    }

    // Get all payroll records
    @GetMapping
    public List<Payroll> getAllPayroll() {
        return payrollService.getAllPayroll();
    }
    // Get payroll history by month and year
    @GetMapping("/history")
    public List<Payroll> getPayrollHistory(
            @RequestParam String month,
            @RequestParam int year) {

        return payrollService.getPayrollHistory(month, year);
    }
}
