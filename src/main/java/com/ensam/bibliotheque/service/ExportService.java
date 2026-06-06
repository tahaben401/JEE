package com.ensam.bibliotheque.service;

public interface ExportService {
    byte[] exportLivresPdf();
    byte[] exportLivresExcel();
}
