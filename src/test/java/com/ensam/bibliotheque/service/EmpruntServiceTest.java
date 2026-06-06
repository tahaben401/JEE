package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.EmpruntRequest;
import com.ensam.bibliotheque.entity.*;
import com.ensam.bibliotheque.exception.BadRequestException;
import com.ensam.bibliotheque.mapper.EmpruntMapper;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.service.impl.EmpruntServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EmpruntServiceTest {
    @Mock
    private EmpruntRepository empruntRepository;
    @Mock
    private LivreRepository livreRepository;
    @Mock
    private UserRepository userRepository;

    @Test
    void createEmpruntRejectsUnavailableLivre() {
        Livre livre = new Livre();
        livre.setId(1L);
        livre.setExemplairesDisponibles(0);
        when(livreRepository.findById(1L)).thenReturn(Optional.of(livre));
        EmpruntService service = new EmpruntServiceImpl(empruntRepository, livreRepository, userRepository, new EmpruntMapper());

        assertThatThrownBy(() -> service.createEmprunt(new EmpruntRequest(1L, 2L, null, null)))
                .isInstanceOf(BadRequestException.class);
    }

    @Test
    void returnLivreIncrementsAvailableCopies() {
        Livre livre = new Livre();
        livre.setId(1L);
        livre.setTitre("Clean Code");
        livre.setExemplairesDisponibles(1);
        User user = new User();
        user.setId(2L);
        user.setUsername("member");
        Emprunt emprunt = new Emprunt();
        emprunt.setId(3L);
        emprunt.setLivre(livre);
        emprunt.setUser(user);
        emprunt.setStatut(Emprunt.EmpruntStatus.EN_COURS);
        when(empruntRepository.findById(3L)).thenReturn(Optional.of(emprunt));
        when(empruntRepository.save(emprunt)).thenReturn(emprunt);
        EmpruntService service = new EmpruntServiceImpl(empruntRepository, livreRepository, userRepository, new EmpruntMapper());

        service.returnLivre(3L, "Bon etat");

        assertThat(livre.getExemplairesDisponibles()).isEqualTo(2);
        assertThat(emprunt.getStatut()).isEqualTo(Emprunt.EmpruntStatus.RETOURNE);
    }
}
