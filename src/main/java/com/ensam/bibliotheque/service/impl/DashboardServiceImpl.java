package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.response.DashboardStatsResponse;
import com.ensam.bibliotheque.entity.Emprunt;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.service.DashboardService;
import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl implements DashboardService {
    private final LivreRepository livreRepository;
    private final UserRepository userRepository;
    private final EmpruntRepository empruntRepository;

    public DashboardServiceImpl(LivreRepository livreRepository, UserRepository userRepository, EmpruntRepository empruntRepository) {
        this.livreRepository = livreRepository;
        this.userRepository = userRepository;
        this.empruntRepository = empruntRepository;
    }

    public DashboardStatsResponse getStats() {
        long available = livreRepository.findAll().stream().mapToLong(livre -> livre.getExemplairesDisponibles() == null ? 0 : livre.getExemplairesDisponibles()).sum();
        return new DashboardStatsResponse(
                livreRepository.count(),
                userRepository.count(),
                empruntRepository.countByStatut(Emprunt.EmpruntStatus.EN_COURS),
                empruntRepository.countByStatut(Emprunt.EmpruntStatus.EN_RETARD),
                available
        );
    }
}
