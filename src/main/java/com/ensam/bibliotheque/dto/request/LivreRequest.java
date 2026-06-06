package com.ensam.bibliotheque.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.util.Set;

public record LivreRequest(@NotBlank String titre, @NotBlank String auteur, String isbn, Integer anneePublication,
                           @Min(1) Integer nombreExemplaires, Set<Long> categorieIds) {}
