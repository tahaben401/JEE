package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.CategorieRequest;
import com.ensam.bibliotheque.dto.response.CategorieResponse;
import com.ensam.bibliotheque.entity.Categorie;
import com.ensam.bibliotheque.exception.ResourceNotFoundException;
import com.ensam.bibliotheque.mapper.CategorieMapper;
import com.ensam.bibliotheque.repository.CategorieRepository;
import com.ensam.bibliotheque.service.impl.CategorieServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategorieServiceTest {

    @Mock
    private CategorieRepository categorieRepository;

    private CategorieMapper mapper;

    private CategorieServiceImpl categorieService;

    @BeforeEach
    void setUp() {
        mapper = new CategorieMapper();
        categorieService = new CategorieServiceImpl(categorieRepository, mapper);
    }

    @Test
    void getAllCategories_returnsList() {
        Categorie cat = new Categorie();
        cat.setId(1L);
        cat.setNom("Science");
        when(categorieRepository.findAll()).thenReturn(List.of(cat));

        List<CategorieResponse> responses = categorieService.getAllCategories();

        assertThat(responses).hasSize(1);
        assertThat(responses.get(0).nom()).isEqualTo("Science");
    }

    @Test
    void createCategorie_success() {
        CategorieRequest request = new CategorieRequest("Math", "Math desc");
        when(categorieRepository.save(any(Categorie.class))).thenAnswer(invocation -> {
            Categorie cat = invocation.getArgument(0);
            cat.setId(1L);
            return cat;
        });

        CategorieResponse response = categorieService.createCategorie(request);

        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.nom()).isEqualTo("Math");
    }

    @Test
    void updateCategorie_success() {
        Categorie existing = new Categorie();
        existing.setId(1L);
        existing.setNom("Old");
        
        when(categorieRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(categorieRepository.save(any(Categorie.class))).thenAnswer(inv -> inv.getArgument(0));

        CategorieResponse response = categorieService.updateCategorie(1L, new CategorieRequest("New", "New desc"));

        assertThat(response.nom()).isEqualTo("New");
    }

    @Test
    void updateCategorie_notFound() {
        when(categorieRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categorieService.updateCategorie(99L, new CategorieRequest("New", "")))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void deleteCategorie_success() {
        Categorie cat = new Categorie();
        when(categorieRepository.findById(1L)).thenReturn(Optional.of(cat));
        
        categorieService.deleteCategorie(1L);
        
        verify(categorieRepository).delete(cat);
    }
}
