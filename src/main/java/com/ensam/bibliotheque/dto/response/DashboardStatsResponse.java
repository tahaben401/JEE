package com.ensam.bibliotheque.dto.response;

public record DashboardStatsResponse(long totalLivres, long totalUsers, long empruntsEnCours, long empruntsEnRetard,
                                     long exemplairesDisponibles) {}
