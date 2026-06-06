package com.ensam.bibliotheque.mapper;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.LivreResponse;
import com.ensam.bibliotheque.entity.Livre;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class LivreMapper {
    private final CategorieMapper categorieMapper;

    public LivreMapper(CategorieMapper categorieMapper) {
        this.categorieMapper = categorieMapper;
    }

    public LivreResponse toResponse(Livre livre) {
        return new LivreResponse(
                livre.getId(),
                livre.getTitre(),
                livre.getAuteur(),
                livre.getIsbn(),
                livre.getAnneePublication(),
                livre.getNombreExemplaires(),
                livre.getExemplairesDisponibles(),
                livre.getCategories().stream().map(categorieMapper::toResponse).collect(Collectors.toSet()),
                livre.getCreatedAt()
        );
    }

    public Livre toEntity(LivreRequest request) {
        Livre livre = new Livre();
        livre.setTitre(request.titre());
        livre.setAuteur(request.auteur());
        livre.setIsbn(request.isbn());
        livre.setAnneePublication(request.anneePublication());
        int total = request.nombreExemplaires() == null ? 1 : request.nombreExemplaires();
        livre.setNombreExemplaires(total);
        livre.setExemplairesDisponibles(total);
        return livre;
    }
}
