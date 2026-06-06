package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.LivreResponse;
import org.springframework.data.domain.Page;

public interface LivreService {
    Page<LivreResponse> getAllLivres(int page, int size, String search, Integer year, Boolean available);
    LivreResponse getLivreById(Long id);
    LivreResponse createLivre(LivreRequest request);
    LivreResponse updateLivre(Long id, LivreRequest request);
    void deleteLivre(Long id);
}
