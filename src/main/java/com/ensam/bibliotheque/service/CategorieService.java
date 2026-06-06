package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.CategorieRequest;
import com.ensam.bibliotheque.dto.response.CategorieResponse;

import java.util.List;

public interface CategorieService {
    List<CategorieResponse> getAllCategories();
    CategorieResponse createCategorie(CategorieRequest request);
    CategorieResponse updateCategorie(Long id, CategorieRequest request);
    void deleteCategorie(Long id);
}
