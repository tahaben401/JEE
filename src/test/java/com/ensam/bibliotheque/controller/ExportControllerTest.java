package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.ExportService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.HttpHeaders;
import com.ensam.bibliotheque.security.CustomUserDetailsService;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ExportController.class)
@AutoConfigureMockMvc(addFilters = false)
class ExportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ExportService exportService;

    @MockitoBean
    private JwtUtil jwtUtil;

    @MockitoBean
    private CustomUserDetailsService userDetailsService;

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
