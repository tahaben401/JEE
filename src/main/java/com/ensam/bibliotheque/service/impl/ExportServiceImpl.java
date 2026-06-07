package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.entity.Livre;
import com.ensam.bibliotheque.repository.LivreRepository;
import com.ensam.bibliotheque.service.ExportService;
import com.itextpdf.text.*;
import com.itextpdf.text.Font;
import com.itextpdf.text.pdf.*;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@Service
public class ExportServiceImpl implements ExportService {

    /* Palette alignée sur le frontend "Editorial-Tech". */
    private static final BaseColor ACCENT = new BaseColor(194, 86, 46);
    private static final BaseColor INK = new BaseColor(34, 28, 22);
    private static final BaseColor INK_SOFT = new BaseColor(109, 98, 83);
    private static final BaseColor STRIPE = new BaseColor(248, 244, 237);
    private static final BaseColor BORDER = new BaseColor(228, 219, 205);
    private static final BaseColor DANGER = new BaseColor(178, 58, 58);

    private static final Locale FR = Locale.forLanguageTag("fr");
    private static final DateTimeFormatter DATE_FR = DateTimeFormatter.ofPattern("d MMMM yyyy", FR);

    private final LivreRepository livreRepository;

    public ExportServiceImpl(LivreRepository livreRepository) {
        this.livreRepository = livreRepository;
    }

    // ----------------------------------------------------------------- PDF

    public byte[] exportLivresPdf() {
        try {
            List<Livre> livres = livreRepository.findAll();
            ByteArrayOutputStream out = new ByteArrayOutputStream();

            Document document = new Document(PageSize.A4, 48, 48, 70, 58);
            PdfWriter writer = PdfWriter.getInstance(document, out);
            writer.setPageEvent(new BrandedPage());
            document.open();

            // En-tête éditorial
            Chunk eyebrow = new Chunk("CATALOGUE DU FONDS",
                    new Font(Font.FontFamily.HELVETICA, 8, Font.BOLD, ACCENT));
            eyebrow.setCharacterSpacing(1.8f);
            Paragraph eyebrowP = new Paragraph(eyebrow);
            eyebrowP.setSpacingAfter(3f);
            document.add(eyebrowP);

            Paragraph title = new Paragraph("Catalogue des livres",
                    new Font(Font.FontFamily.TIMES_ROMAN, 24, Font.BOLD, INK));
            document.add(title);

            long totalDispo = livres.stream().mapToLong(l -> safe(l.getExemplairesDisponibles())).sum();
            long totalEx = livres.stream().mapToLong(l -> safe(l.getNombreExemplaires())).sum();
            Paragraph subtitle = new Paragraph(
                    String.format("Généré le %s   ·   %d titres   ·   %d / %d exemplaires disponibles",
                            LocalDate.now().format(DATE_FR), livres.size(), totalDispo, totalEx),
                    new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, INK_SOFT));
            subtitle.setSpacingAfter(20f);
            document.add(subtitle);

            // Tableau
            PdfPTable table = new PdfPTable(new float[]{2.65f, 2.2f, 2.3f, 1.0f, 1.85f});
            table.setWidthPercentage(100);
            table.setHeaderRows(1);

            table.addCell(headerCell("Titre", Element.ALIGN_LEFT));
            table.addCell(headerCell("Auteur", Element.ALIGN_LEFT));
            table.addCell(headerCell("ISBN", Element.ALIGN_LEFT));
            table.addCell(headerCell("Année", Element.ALIGN_CENTER));
            table.addCell(headerCell("Disponibilité", Element.ALIGN_CENTER));

            Font body = new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, INK);
            Font bodyMuted = new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, INK_SOFT);

            if (livres.isEmpty()) {
                PdfPCell empty = new PdfPCell(new Phrase("Aucun livre au catalogue.", bodyMuted));
                empty.setColspan(5);
                empty.setBorder(Rectangle.BOTTOM);
                empty.setBorderColor(BORDER);
                empty.setPadding(14f);
                empty.setHorizontalAlignment(Element.ALIGN_CENTER);
                table.addCell(empty);
            }

            boolean stripe = false;
            for (Livre livre : livres) {
                int dispo = (int) safe(livre.getExemplairesDisponibles());
                int total = (int) safe(livre.getNombreExemplaires());
                boolean epuise = dispo == 0;

                table.addCell(bodyCell(nullToDash(livre.getTitre()), body, Element.ALIGN_LEFT, stripe));
                table.addCell(bodyCell(nullToDash(livre.getAuteur()), bodyMuted, Element.ALIGN_LEFT, stripe));
                table.addCell(bodyCell(nullToDash(livre.getIsbn()), bodyMuted, Element.ALIGN_LEFT, stripe));
                table.addCell(bodyCell(livre.getAnneePublication() == null ? "—" : String.valueOf(livre.getAnneePublication()),
                        bodyMuted, Element.ALIGN_CENTER, stripe));

                Font dispoFont = epuise
                        ? new Font(Font.FontFamily.HELVETICA, 10, Font.BOLD, DANGER)
                        : new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, INK);
                table.addCell(bodyCell(epuise ? "Épuisé" : dispo + " / " + total, dispoFont, Element.ALIGN_CENTER, stripe));

                stripe = !stripe;
            }

            document.add(table);
            document.close();
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("PDF export failed", ex);
        }
    }

    private PdfPCell headerCell(String text, int align) {
        PdfPCell cell = new PdfPCell(new Phrase(text, new Font(Font.FontFamily.HELVETICA, 9, Font.BOLD, BaseColor.WHITE)));
        cell.setBackgroundColor(ACCENT);
        cell.setBorder(Rectangle.NO_BORDER);
        cell.setHorizontalAlignment(align);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(8f);
        cell.setPaddingLeft(8f);
        cell.setPaddingRight(8f);
        return cell;
    }

    private PdfPCell bodyCell(String text, Font font, int align, boolean stripe) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setBorder(Rectangle.BOTTOM);
        cell.setBorderColorBottom(BORDER);
        cell.setBorderWidthBottom(0.6f);
        cell.setHorizontalAlignment(align);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(7f);
        cell.setPaddingLeft(8f);
        cell.setPaddingRight(8f);
        if (stripe) {
            cell.setBackgroundColor(STRIPE);
        }
        return cell;
    }

    /** Bandeau d'accent + wordmark en tête, filet + pagination en pied, sur chaque page. */
    private static class BrandedPage extends PdfPageEventHelper {
        private final Font brand = new Font(Font.FontFamily.HELVETICA, 8, Font.BOLD, ACCENT);
        private final Font foot = new Font(Font.FontFamily.HELVETICA, 7.5f, Font.NORMAL, INK_SOFT);

        @Override
        public void onEndPage(PdfWriter writer, Document doc) {
            PdfContentByte cb = writer.getDirectContent();

            // Filet d'accent en haut
            cb.saveState();
            cb.setColorStroke(ACCENT);
            cb.setLineWidth(2.2f);
            cb.moveTo(doc.left(), doc.top() + 30);
            cb.lineTo(doc.left() + 42, doc.top() + 30);
            cb.stroke();
            cb.restoreState();

            Chunk wordmark = new Chunk("BIBLIOTHÈQUE ENSAM", brand);
            wordmark.setCharacterSpacing(1.5f);
            ColumnText.showTextAligned(cb, Element.ALIGN_LEFT, new Phrase(wordmark),
                    doc.left(), doc.top() + 38, 0);

            // Pied de page
            cb.saveState();
            cb.setColorStroke(BORDER);
            cb.setLineWidth(0.6f);
            cb.moveTo(doc.left(), doc.bottom() - 16);
            cb.lineTo(doc.right(), doc.bottom() - 16);
            cb.stroke();
            cb.restoreState();

            ColumnText.showTextAligned(cb, Element.ALIGN_LEFT,
                    new Phrase("Bibliothèque ENSAM — Catalogue des livres", foot),
                    doc.left(), doc.bottom() - 28, 0);
            ColumnText.showTextAligned(cb, Element.ALIGN_RIGHT,
                    new Phrase("Page " + writer.getPageNumber(), foot),
                    doc.right(), doc.bottom() - 28, 0);
        }
    }

    // --------------------------------------------------------------- Excel

    public byte[] exportLivresExcel() {
        try (XSSFWorkbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Catalogue");
            sheet.setDisplayGridlines(false);

            XSSFColor accent = new XSSFColor(new byte[]{(byte) 194, (byte) 86, (byte) 46}, null);
            XSSFColor stripe = new XSSFColor(new byte[]{(byte) 248, (byte) 244, (byte) 237}, null);
            XSSFColor ink = new XSSFColor(new byte[]{(byte) 34, (byte) 28, (byte) 22}, null);
            XSSFColor inkSoft = new XSSFColor(new byte[]{(byte) 109, (byte) 98, (byte) 83}, null);

            // Styles
            org.apache.poi.ss.usermodel.Font titleFont = workbook.createFont();
            titleFont.setBold(true);
            titleFont.setFontHeightInPoints((short) 16);
            ((org.apache.poi.xssf.usermodel.XSSFFont) titleFont).setColor(ink);
            CellStyle titleStyle = workbook.createCellStyle();
            titleStyle.setFont(titleFont);

            org.apache.poi.ss.usermodel.Font subFont = workbook.createFont();
            subFont.setFontHeightInPoints((short) 10);
            ((org.apache.poi.xssf.usermodel.XSSFFont) subFont).setColor(inkSoft);
            CellStyle subStyle = workbook.createCellStyle();
            subStyle.setFont(subFont);

            org.apache.poi.ss.usermodel.Font headFont = workbook.createFont();
            headFont.setBold(true);
            headFont.setColor(IndexedColors.WHITE.getIndex());
            headFont.setFontHeightInPoints((short) 10);
            CellStyle headStyle = workbook.createCellStyle();
            headStyle.setFont(headFont);
            ((org.apache.poi.xssf.usermodel.XSSFCellStyle) headStyle).setFillForegroundColor(accent);
            headStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
            headStyle.setAlignment(HorizontalAlignment.LEFT);
            headStyle.setVerticalAlignment(VerticalAlignment.CENTER);

            CellStyle cellStyle = baseCellStyle(workbook, false, stripe, HorizontalAlignment.LEFT);
            CellStyle cellStyleStripe = baseCellStyle(workbook, true, stripe, HorizontalAlignment.LEFT);
            CellStyle centerStyle = baseCellStyle(workbook, false, stripe, HorizontalAlignment.CENTER);
            CellStyle centerStyleStripe = baseCellStyle(workbook, true, stripe, HorizontalAlignment.CENTER);

            String[] headers = {"Titre", "Auteur", "ISBN", "Année", "Disponibles", "Total"};
            int[] widths = {32, 26, 20, 10, 13, 11};
            for (int i = 0; i < widths.length; i++) {
                sheet.setColumnWidth(i, widths[i] * 256);
            }

            // Titre + sous-titre
            List<Livre> livres = livreRepository.findAll();
            Row titleRow = sheet.createRow(0);
            titleRow.setHeightInPoints(24f);
            Cell tc = titleRow.createCell(0);
            tc.setCellValue("Bibliothèque ENSAM — Catalogue des livres");
            tc.setCellStyle(titleStyle);
            sheet.addMergedRegion(new CellRangeAddress(0, 0, 0, headers.length - 1));

            Row subRow = sheet.createRow(1);
            Cell sc = subRow.createCell(0);
            sc.setCellValue(String.format("Généré le %s · %d titres", LocalDate.now().format(DATE_FR), livres.size()));
            sc.setCellStyle(subStyle);
            sheet.addMergedRegion(new CellRangeAddress(1, 1, 0, headers.length - 1));

            // En-tête de colonnes (ligne 3)
            int headerRowIdx = 3;
            Row header = sheet.createRow(headerRowIdx);
            header.setHeightInPoints(20f);
            for (int i = 0; i < headers.length; i++) {
                Cell cell = header.createCell(i);
                cell.setCellValue(headers[i]);
                cell.setCellStyle(headStyle);
            }

            int rowIndex = headerRowIdx + 1;
            boolean strip = false;
            for (Livre livre : livres) {
                Row row = sheet.createRow(rowIndex++);
                CellStyle left = strip ? cellStyleStripe : cellStyle;
                CellStyle center = strip ? centerStyleStripe : centerStyle;

                createCell(row, 0, nullToDash(livre.getTitre()), left);
                createCell(row, 1, nullToDash(livre.getAuteur()), left);
                createCell(row, 2, nullToDash(livre.getIsbn()), left);
                createNumeric(row, 3, livre.getAnneePublication(), center);
                createNumeric(row, 4, livre.getExemplairesDisponibles(), center);
                createNumeric(row, 5, livre.getNombreExemplaires(), center);
                strip = !strip;
            }

            sheet.createFreezePane(0, headerRowIdx + 1);

            workbook.write(out);
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Excel export failed", ex);
        }
    }

    private CellStyle baseCellStyle(XSSFWorkbook workbook, boolean striped, XSSFColor stripe, HorizontalAlignment align) {
        CellStyle style = workbook.createCellStyle();
        style.setAlignment(align);
        style.setVerticalAlignment(VerticalAlignment.CENTER);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBottomBorderColor(IndexedColors.GREY_25_PERCENT.getIndex());
        if (striped) {
            ((org.apache.poi.xssf.usermodel.XSSFCellStyle) style).setFillForegroundColor(stripe);
            style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        }
        return style;
    }

    private void createCell(Row row, int col, String value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    private void createNumeric(Row row, int col, Integer value, CellStyle style) {
        Cell cell = row.createCell(col);
        if (value == null) {
            cell.setCellValue("—");
        } else {
            cell.setCellValue(value);
        }
        cell.setCellStyle(style);
    }

    // -------------------------------------------------------------- helpers

    private long safe(Integer value) {
        return value == null ? 0 : value;
    }

    private String nullToDash(String value) {
        return (value == null || value.isBlank()) ? "—" : value;
    }
}
