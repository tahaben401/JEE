package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.entity.Livre;
import com.ensam.bibliotheque.repository.LivreRepository;
import com.ensam.bibliotheque.service.ExportService;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class ExportServiceImpl implements ExportService {
    private final LivreRepository livreRepository;

    public ExportServiceImpl(LivreRepository livreRepository) {
        this.livreRepository = livreRepository;
    }

    public byte[] exportLivresPdf() {
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            Document document = new Document();
            PdfWriter.getInstance(document, out);
            document.open();
            document.add(new Paragraph("Liste des livres"));
            PdfPTable table = new PdfPTable(5);
            List.of("Titre", "Auteur", "ISBN", "Annee", "Disponibles").forEach(table::addCell);
            for (Livre livre : livreRepository.findAll()) {
                table.addCell(nullToEmpty(livre.getTitre()));
                table.addCell(nullToEmpty(livre.getAuteur()));
                table.addCell(nullToEmpty(livre.getIsbn()));
                table.addCell(String.valueOf(livre.getAnneePublication()));
                table.addCell(String.valueOf(livre.getExemplairesDisponibles()));
            }
            document.add(table);
            document.close();
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("PDF export failed", ex);
        }
    }

    public byte[] exportLivresExcel() {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Livres");
            Row header = sheet.createRow(0);
            List.of("Titre", "Auteur", "ISBN", "Annee", "Disponibles").forEach(value -> header.createCell(header.getPhysicalNumberOfCells()).setCellValue(value));
            int rowIndex = 1;
            for (Livre livre : livreRepository.findAll()) {
                Row row = sheet.createRow(rowIndex++);
                row.createCell(0).setCellValue(nullToEmpty(livre.getTitre()));
                row.createCell(1).setCellValue(nullToEmpty(livre.getAuteur()));
                row.createCell(2).setCellValue(nullToEmpty(livre.getIsbn()));
                row.createCell(3).setCellValue(livre.getAnneePublication() == null ? 0 : livre.getAnneePublication());
                row.createCell(4).setCellValue(livre.getExemplairesDisponibles() == null ? 0 : livre.getExemplairesDisponibles());
            }
            workbook.write(out);
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Excel export failed", ex);
        }
    }

    private String nullToEmpty(String value) {
        return value == null ? "" : value;
    }
}
