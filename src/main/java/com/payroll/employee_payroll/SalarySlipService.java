
package com.payroll.employee_payroll;

import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.Element;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class SalarySlipService {

    public byte[] generateSalarySlip(Employee employee) throws Exception {

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        Document document = new Document();

        PdfWriter.getInstance(document, outputStream);

        document.open();

        Font titleFont = FontFactory.getFont(
                FontFactory.HELVETICA_BOLD, 20
        );

        Paragraph title = new Paragraph("EMPLOYEE SALARY SLIP", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);

        document.add(title);
        document.add(new Paragraph(" "));
        document.add(new Paragraph("------------------------------------------"));

        document.add(new Paragraph("Employee ID: " + employee.getId()));
        document.add(new Paragraph("Employee Name: " + employee.getName()));
        document.add(new Paragraph("Email: " + employee.getEmail()));
        document.add(new Paragraph("Department: " + employee.getDepartment()));

        document.add(new Paragraph(" "));
        document.add(new Paragraph("SALARY DETAILS"));
        document.add(new Paragraph("------------------------------------------"));

        document.add(new Paragraph("Basic Salary: Rs. " + employee.getSalary()));
        document.add(new Paragraph("Allowances: Rs. " + employee.getAllowances()));
        document.add(new Paragraph("Deductions: Rs. " + employee.getDeductions()));

        document.add(new Paragraph("------------------------------------------"));

        document.add(new Paragraph(
                "Net Salary: Rs. " + employee.getNetSalary()
        ));

        document.add(new Paragraph(" "));
        document.add(new Paragraph("Thank you!"));

        document.close();

        return outputStream.toByteArray();
    }
}
