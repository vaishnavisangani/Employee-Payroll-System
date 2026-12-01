
package com.payroll.employee_payroll;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/salary-slip")
public class SalarySlipController {

    private final EmployeeService employeeService;
    private final SalarySlipService salarySlipService;

    public SalarySlipController(
            EmployeeService employeeService,
            SalarySlipService salarySlipService) {

        this.employeeService = employeeService;
        this.salarySlipService = salarySlipService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<byte[]> downloadSalarySlip(
            @PathVariable Integer id) throws Exception {

        Employee employee = employeeService.getEmployeeById(id);

        byte[] pdf = salarySlipService.generateSalarySlip(employee);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=SalarySlip_" + id + ".pdf"
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
