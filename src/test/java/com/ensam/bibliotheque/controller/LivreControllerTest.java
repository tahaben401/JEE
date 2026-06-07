package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.LivreResponse;
import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.LivreService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.MediaType;
import com.ensam.bibliotheque.security.CustomUserDetailsService;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Set;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(LivreController.class)
@AutoConfigureMockMvc(addFilters = false)
class LivreControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private LivreService livreService;

    @MockitoBean
    private JwtUtil jwtUtil;

    @MockitoBean
    private CustomUserDetailsService userDetailsService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Test
    void getAllLivres_returnsPage() throws Exception {
        LivreResponse response = new LivreResponse(1L, "Titre", "Auteur", "ISBN", 2020, 5, 5, Set.of(), null);
        Page<LivreResponse> page = new PageImpl<>(List.of(response));
        
        when(livreService.getAllLivres(anyInt(), anyInt(), any(), any(), any())).thenReturn(page);

        mockMvc.perform(get("/api/livres"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content[0].titre").value("Titre"));
    }

    @Test
    void createLivre_success() throws Exception {
        LivreRequest request = new LivreRequest("Titre", "Auteur", "ISBN", 2020, 5, Set.of());
        LivreResponse response = new LivreResponse(1L, "Titre", "Auteur", "ISBN", 2020, 5, 5, Set.of(), null);
        
        when(livreService.createLivre(any(LivreRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/livres")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.titre").value("Titre"));
    }

    @Test
    void deleteLivre_success() throws Exception {
        mockMvc.perform(delete("/api/livres/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }
}
