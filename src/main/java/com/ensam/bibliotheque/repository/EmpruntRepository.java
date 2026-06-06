package com.ensam.bibliotheque.repository;

import com.ensam.bibliotheque.entity.Emprunt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmpruntRepository extends JpaRepository<Emprunt, Long> {
    List<Emprunt> findByUserId(Long userId);
    long countByStatut(Emprunt.EmpruntStatus statut);
}
