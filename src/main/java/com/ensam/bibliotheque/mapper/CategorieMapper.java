package com.ensam.bibliotheque.mapper;

import com.ensam.bibliotheque.dto.request.CategorieRequest;
import com.ensam.bibliotheque.dto.response.CategorieResponse;
import com.ensam.bibliotheque.entity.Categorie;
import org.springframework.stereotype.Component;

@Component
public class CategorieMapper {
    public CategorieResponse toResponse(Categorie categorie) {
        return new CategorieResponse(categorie.getId(), categorie.getNom(), categorie.getDescription());
    }

    public Categorie toEntity(CategorieRequest request) {
        Categorie categorie = new Categorie();
        categorie.setNom(request.nom());
        categorie.setDescription(request.description());
        return categorie;
    }
}
