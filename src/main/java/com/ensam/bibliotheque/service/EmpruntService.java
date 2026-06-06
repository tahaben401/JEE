package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.EmpruntRequest;
import com.ensam.bibliotheque.dto.response.EmpruntResponse;

import java.util.List;

public interface EmpruntService {
    List<EmpruntResponse> getAllEmprunts();
    EmpruntResponse createEmprunt(EmpruntRequest request);
    EmpruntResponse returnLivre(Long id, String etatRetour);
    List<EmpruntResponse> getEmpruntsByUser(Long userId);
}
