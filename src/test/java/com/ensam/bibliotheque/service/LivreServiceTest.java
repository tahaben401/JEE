package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.LivreResponse;
import com.ensam.bibliotheque.entity.Livre;
import com.ensam.bibliotheque.exception.*;
import com.ensam.bibliotheque.mapper.*;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.service.impl.LivreServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LivreServiceTest {
    @Mock
    private LivreRepository livreRepository;
    @Mock
    private CategorieRepository categorieRepository;

    @Test
    void createLivreSuccess() {
        LivreMapper mapper = new LivreMapper(new CategorieMapper());
        LivreService service = new LivreServiceImpl(livreRepository, categorieRepository, mapper);
        LivreRequest request = new LivreRequest("Clean Code", "Robert Martin", "978-0-13-235088-4", 2008, 3, Set.of());

        when(livreRepository.findByIsbn(request.isbn())).thenReturn(Optional.empty());
        when(livreRepository.save(any(Livre.class))).thenAnswer(invocation -> {
            Livre livre = invocation.getArgument(0);
            livre.setId(1L);
            return livre;
        });

        LivreResponse result = service.createLivre(request);

        assertThat(result.titre()).isEqualTo("Clean Code");
        assertThat(result.exemplairesDisponibles()).isEqualTo(3);
        verify(livreRepository).save(any(Livre.class));
    }

    @Test
    void getLivreByIdNotFoundThrowsException() {
        LivreService service = new LivreServiceImpl(livreRepository, categorieRepository, new LivreMapper(new CategorieMapper()));
        when(livreRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getLivreById(99L)).isInstanceOf(ResourceNotFoundException.class);
    }
}
