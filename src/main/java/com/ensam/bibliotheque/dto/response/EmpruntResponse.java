package com.ensam.bibliotheque.dto.response;

import com.ensam.bibliotheque.entity.Emprunt;

import java.time.LocalDate;

public record EmpruntResponse(Long id, Long livreId, String livreTitre, Long userId, String userUsername,
                              LocalDate dateEmprunt, LocalDate dateRetourPrevue, LocalDate dateRetourEffective,
                              Emprunt.EmpruntStatus statut, String notes, String etatAuRetour) {}
