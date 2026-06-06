package com.ensam.bibliotheque.dto.response;

import java.time.LocalDateTime;
import java.util.Set;

public record LivreResponse(Long id, String titre, String auteur, String isbn, Integer anneePublication,
                            Integer nombreExemplaires, Integer exemplairesDisponibles,
                            Set<CategorieResponse> categories, LocalDateTime createdAt) {}
