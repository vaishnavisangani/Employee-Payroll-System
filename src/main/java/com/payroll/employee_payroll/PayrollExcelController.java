
package com.payroll.employee_payroll;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/payroll")
public class PayrollExcelController {

    private final PayrollService payrollService;
    private final PayrollExcelService payrollExcelService;

    public PayrollExcelController(
            PayrollService payrollService,
            PayrollExcelService payrollExcelService) {

        this.payrollService = payrollService;
        this.payrollExcelService = payrollExcelService;
    }

    // Download monthly payroll as Excel
    @GetMapping("/export")
    public ResponseEntity<byte[]> exportPayroll(
            @RequestParam String month,
            @RequestParam int year) throws IOException {

        List<Payroll> payrollList =
                payrollService.getPayrollHistory(month, year);

        byte[] excelFile =
                payrollExcelService.generateExcel(payrollList);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=Payroll_" + month + "_" + year + ".xlsx"
                )
                .contentType(MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                ))
                .body(excelFile);
    }
}
