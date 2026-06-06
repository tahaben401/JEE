package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.LivreResponse;
import com.ensam.bibliotheque.entity.*;
import com.ensam.bibliotheque.exception.*;
import com.ensam.bibliotheque.mapper.LivreMapper;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.service.LivreService;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class LivreServiceImpl implements LivreService {
    private final LivreRepository livreRepository;
    private final CategorieRepository categorieRepository;
    private final LivreMapper livreMapper;

    public LivreServiceImpl(LivreRepository livreRepository, CategorieRepository categorieRepository, LivreMapper livreMapper) {
        this.livreRepository = livreRepository;
        this.categorieRepository = categorieRepository;
        this.livreMapper = livreMapper;
    }

    @Override
    public Page<LivreResponse> getAllLivres(int page, int size, String search, Integer year, Boolean available) {
        Specification<Livre> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (search != null && !search.isBlank()) {
                String value = "%" + search.toLowerCase() + "%";
                predicates.add(cb.or(cb.like(cb.lower(root.get("titre")), value), cb.like(cb.lower(root.get("auteur")), value), cb.like(cb.lower(root.get("isbn")), value)));
            }
            if (year != null) {
                predicates.add(cb.equal(root.get("anneePublication"), year));
            }
            if (Boolean.TRUE.equals(available)) {
                predicates.add(cb.greaterThan(root.get("exemplairesDisponibles"), 0));
            }
            return cb.and(predicates.toArray(Predicate[]::new));
        };
        return livreRepository.findAll(spec, PageRequest.of(page, size, Sort.by("titre"))).map(livreMapper::toResponse);
    }

    @Override
    public LivreResponse getLivreById(Long id) {
        return livreMapper.toResponse(findLivre(id));
    }

    @Override
    public LivreResponse createLivre(LivreRequest request) {
        if (request.isbn() != null && livreRepository.findByIsbn(request.isbn()).isPresent()) {
            throw new BadRequestException("ISBN already exists");
        }
        Livre livre = livreMapper.toEntity(request);
        livre.setCategories(resolveCategories(request.categorieIds()));
        return livreMapper.toResponse(livreRepository.save(livre));
    }

    @Override
    public LivreResponse updateLivre(Long id, LivreRequest request) {
        Livre livre = findLivre(id);
        livre.setTitre(request.titre());
        livre.setAuteur(request.auteur());
        livre.setIsbn(request.isbn());
        livre.setAnneePublication(request.anneePublication());
        if (request.nombreExemplaires() != null) {
            int diff = request.nombreExemplaires() - livre.getNombreExemplaires();
            livre.setNombreExemplaires(request.nombreExemplaires());
            livre.setExemplairesDisponibles(Math.max(0, livre.getExemplairesDisponibles() + diff));
        }
        livre.setCategories(resolveCategories(request.categorieIds()));
        return livreMapper.toResponse(livreRepository.save(livre));
    }

    @Override
    public void deleteLivre(Long id) {
        livreRepository.delete(findLivre(id));
    }

    private Livre findLivre(Long id) {
        return livreRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Livre not found: " + id));
    }

    private Set<Categorie> resolveCategories(Set<Long> ids) {
        if (ids == null || ids.isEmpty()) {
            return new HashSet<>();
        }
        return new HashSet<>(categorieRepository.findAllById(ids));
    }
}
