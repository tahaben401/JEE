package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.dto.request.EmpruntRequest;
import com.ensam.bibliotheque.dto.response.EmpruntResponse;
import com.ensam.bibliotheque.entity.Emprunt;
import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.EmpruntService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import com.ensam.bibliotheque.security.CustomUserDetailsService;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EmpruntController.class)
@AutoConfigureMockMvc(addFilters = false)
class EmpruntControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EmpruntService empruntService;

    @MockitoBean
    private JwtUtil jwtUtil;

    @MockitoBean
    private CustomUserDetailsService userDetailsService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Test
    void getAllEmprunts_returnsList() throws Exception {
        EmpruntResponse response = new EmpruntResponse(1L, 2L, "Livre", 3L, "User", LocalDate.now(), null, null, Emprunt.EmpruntStatus.EN_COURS, "notes", null);
        when(empruntService.getAllEmprunts()).thenReturn(List.of(response));

        mockMvc.perform(get("/api/emprunts"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].id").value(1));
    }

    @Test
    void createEmprunt_success() throws Exception {
        EmpruntRequest request = new EmpruntRequest(2L, 3L, null, "notes");
        EmpruntResponse response = new EmpruntResponse(1L, 2L, "Livre", 3L, "User", LocalDate.now(), null, null, Emprunt.EmpruntStatus.EN_COURS, "notes", null);
        
        when(empruntService.createEmprunt(any(EmpruntRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/emprunts")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.id").value(1));
    }

    @Test
    void returnLivre_success() throws Exception {
        EmpruntResponse response = new EmpruntResponse(1L, 2L, "Livre", 3L, "User", LocalDate.now(), null, LocalDate.now(), Emprunt.EmpruntStatus.RETOURNE, "notes", "Bon");
        when(empruntService.returnLivre(1L, "Bon")).thenReturn(response);

        mockMvc.perform(put("/api/emprunts/1/retour").param("etatRetour", "Bon"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.statut").value("RETOURNE"));
    }
}
