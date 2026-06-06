package com.ensam.bibliotheque.dto.request;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record EmpruntRequest(@NotNull Long livreId, @NotNull Long userId, LocalDate dateRetourPrevue, String notes) {}
