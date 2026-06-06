package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.ExportService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpHeaders;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ExportController.class)
@AutoConfigureMockMvc(addFilters = false)
class ExportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ExportService exportService;

    @MockBean
    private JwtUtil jwtUtil;

    @MockBean
    private UserDetailsService userDetailsService;

    @Test
    void exportPdf_returnsPdf() throws Exception {
        byte[] pdfContent = "pdfContent".getBytes();
        when(exportService.exportLivresPdf()).thenReturn(pdfContent);

        mockMvc.perform(get("/api/export/livres/pdf"))
                .andExpect(status().isOk())
                .andExpect(header().string(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=livres.pdf"))
                .andExpect(content().bytes(pdfContent));
    }

    @Test
    void exportExcel_returnsExcel() throws Exception {
        byte[] excelContent = "excelContent".getBytes();
        when(exportService.exportLivresExcel()).thenReturn(excelContent);

        mockMvc.perform(get("/api/export/livres/excel"))
                .andExpect(status().isOk())
                .andExpect(header().string(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=livres.xlsx"))
                .andExpect(content().bytes(excelContent));
    }
}
