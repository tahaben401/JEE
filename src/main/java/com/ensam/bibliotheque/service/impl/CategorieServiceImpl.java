package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.request.CategorieRequest;
import com.ensam.bibliotheque.dto.response.CategorieResponse;
import com.ensam.bibliotheque.entity.Categorie;
import com.ensam.bibliotheque.exception.ResourceNotFoundException;
import com.ensam.bibliotheque.mapper.CategorieMapper;
import com.ensam.bibliotheque.repository.CategorieRepository;
import com.ensam.bibliotheque.service.CategorieService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategorieServiceImpl implements CategorieService {
    private final CategorieRepository categorieRepository;
    private final CategorieMapper mapper;

    public CategorieServiceImpl(CategorieRepository categorieRepository, CategorieMapper mapper) {
        this.categorieRepository = categorieRepository;
        this.mapper = mapper;
    }

    public List<CategorieResponse> getAllCategories() {
        return categorieRepository.findAll().stream().map(mapper::toResponse).toList();
    }

    public CategorieResponse createCategorie(CategorieRequest request) {
        return mapper.toResponse(categorieRepository.save(mapper.toEntity(request)));
    }

    public CategorieResponse updateCategorie(Long id, CategorieRequest request) {
        Categorie categorie = categorieRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Categorie not found: " + id));
        categorie.setNom(request.nom());
        categorie.setDescription(request.description());
        return mapper.toResponse(categorieRepository.save(categorie));
    }

    public void deleteCategorie(Long id) {
        categorieRepository.delete(categorieRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Categorie not found: " + id)));
    }
}
