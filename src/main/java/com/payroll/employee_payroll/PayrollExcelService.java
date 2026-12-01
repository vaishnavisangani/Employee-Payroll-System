
package com.payroll.employee_payroll;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Service
public class PayrollExcelService {

    public byte[] generateExcel(List<Payroll> payrollList)
            throws IOException {

        Workbook workbook = new XSSFWorkbook();

        Sheet sheet = workbook.createSheet("Monthly Payroll");

        // Create header row
        Row header = sheet.createRow(0);

        String[] columns = {
                "Employee ID",
                "Employee Name",
                "Month",
                "Year",
                "Basic Salary",
                "Allowances",
                "Deductions",
                "Net Salary"
        };

        for (int i = 0; i < columns.length; i++) {
            header.createCell(i).setCellValue(columns[i]);
        }

        // Add payroll records
        int rowNumber = 1;

        for (Payroll payroll : payrollList) {

            Row row = sheet.createRow(rowNumber++);

            row.createCell(0).setCellValue(
                    payroll.getEmployee().getId());

            row.createCell(1).setCellValue(
                    payroll.getEmployee().getName());

            row.createCell(2).setCellValue(payroll.getMonth());

            row.createCell(3).setCellValue(payroll.getYear());

            row.createCell(4).setCellValue(payroll.getBasicSalary());

            row.createCell(5).setCellValue(payroll.getAllowances());

            row.createCell(6).setCellValue(payroll.getDeductions());

            row.createCell(7).setCellValue(payroll.getNetSalary());
        }

        // Adjust column widths
        for (int i = 0; i < columns.length; i++) {
            sheet.autoSizeColumn(i);
        }

        // Convert workbook into byte array
        ByteArrayOutputStream outputStream =
                new ByteArrayOutputStream();

        workbook.write(outputStream);
        workbook.close();

        return outputStream.toByteArray();
    }
}
