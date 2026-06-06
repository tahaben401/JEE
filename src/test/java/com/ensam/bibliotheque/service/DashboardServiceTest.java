package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.response.DashboardStatsResponse;
import com.ensam.bibliotheque.entity.Emprunt;
import com.ensam.bibliotheque.entity.Livre;
import com.ensam.bibliotheque.repository.EmpruntRepository;
import com.ensam.bibliotheque.repository.LivreRepository;
import com.ensam.bibliotheque.repository.UserRepository;
import com.ensam.bibliotheque.service.impl.DashboardServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock
    private LivreRepository livreRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private EmpruntRepository empruntRepository;

    @InjectMocks
    private DashboardServiceImpl dashboardService;

    @Test
    void getStats_success() {
        Livre livre1 = new Livre();
        livre1.setExemplairesDisponibles(3);
        Livre livre2 = new Livre();
        livre2.setExemplairesDisponibles(2);

        when(livreRepository.findAll()).thenReturn(List.of(livre1, livre2));
        when(livreRepository.count()).thenReturn(2L);
        when(userRepository.count()).thenReturn(5L);
        when(empruntRepository.countByStatut(Emprunt.EmpruntStatus.EN_COURS)).thenReturn(10L);
        when(empruntRepository.countByStatut(Emprunt.EmpruntStatus.EN_RETARD)).thenReturn(1L);

        DashboardStatsResponse stats = dashboardService.getStats();

        assertThat(stats.totalLivres()).isEqualTo(2L);
        assertThat(stats.totalUsers()).isEqualTo(5L);
        assertThat(stats.empruntsEnCours()).isEqualTo(10L);
        assertThat(stats.empruntsEnRetard()).isEqualTo(1L);
        assertThat(stats.exemplairesDisponibles()).isEqualTo(5L);
    }
}
