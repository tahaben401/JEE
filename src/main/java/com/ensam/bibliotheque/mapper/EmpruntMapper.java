package com.ensam.bibliotheque.mapper;

import com.ensam.bibliotheque.dto.response.EmpruntResponse;
import com.ensam.bibliotheque.entity.Emprunt;
import com.ensam.bibliotheque.entity.EmpruntDetail;
import org.springframework.stereotype.Component;

@Component
public class EmpruntMapper {
    public EmpruntResponse toResponse(Emprunt emprunt) {
        EmpruntDetail detail = emprunt.getDetail();
        return new EmpruntResponse(
                emprunt.getId(),
                emprunt.getLivre().getId(),
                emprunt.getLivre().getTitre(),
                emprunt.getUser().getId(),
                emprunt.getUser().getUsername(),
                emprunt.getDateEmprunt(),
                emprunt.getDateRetourPrevue(),
                emprunt.getDateRetourEffective(),
                emprunt.getStatut(),
                detail == null ? null : detail.getNotes(),
                detail == null ? null : detail.getEtatAuRetour()
        );
    }
}
