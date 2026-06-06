package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.request.EmpruntRequest;
import com.ensam.bibliotheque.dto.response.EmpruntResponse;
import com.ensam.bibliotheque.entity.*;
import com.ensam.bibliotheque.exception.*;
import com.ensam.bibliotheque.mapper.EmpruntMapper;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.service.EmpruntService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class EmpruntServiceImpl implements EmpruntService {
    private final EmpruntRepository empruntRepository;
    private final LivreRepository livreRepository;
    private final UserRepository userRepository;
    private final EmpruntMapper mapper;

    public EmpruntServiceImpl(EmpruntRepository empruntRepository, LivreRepository livreRepository, UserRepository userRepository, EmpruntMapper mapper) {
        this.empruntRepository = empruntRepository;
        this.livreRepository = livreRepository;
        this.userRepository = userRepository;
        this.mapper = mapper;
    }

    public List<EmpruntResponse> getAllEmprunts() {
        return empruntRepository.findAll().stream().map(mapper::toResponse).toList();
    }

    @Transactional
    public EmpruntResponse createEmprunt(EmpruntRequest request) {
        Livre livre = livreRepository.findById(request.livreId()).orElseThrow(() -> new ResourceNotFoundException("Livre not found: " + request.livreId()));
        if (livre.getExemplairesDisponibles() == null || livre.getExemplairesDisponibles() <= 0) {
            throw new BadRequestException("No available copies for this livre");
        }
        User user = userRepository.findById(request.userId()).orElseThrow(() -> new ResourceNotFoundException("User not found: " + request.userId()));
        Emprunt emprunt = new Emprunt();
        emprunt.setLivre(livre);
        emprunt.setUser(user);
        emprunt.setDateEmprunt(LocalDate.now());
        emprunt.setDateRetourPrevue(request.dateRetourPrevue() == null ? LocalDate.now().plusDays(14) : request.dateRetourPrevue());
        emprunt.setStatut(Emprunt.EmpruntStatus.EN_COURS);
        if (request.notes() != null && !request.notes().isBlank()) {
            EmpruntDetail detail = new EmpruntDetail();
            detail.setNotes(request.notes());
            detail.setEmprunt(emprunt);
            emprunt.setDetail(detail);
        }
        livre.setExemplairesDisponibles(livre.getExemplairesDisponibles() - 1);
        return mapper.toResponse(empruntRepository.save(emprunt));
    }

    @Transactional
    public EmpruntResponse returnLivre(Long id, String etatRetour) {
        Emprunt emprunt = empruntRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Emprunt not found: " + id));
        if (emprunt.getStatut() == Emprunt.EmpruntStatus.RETOURNE) {
            throw new BadRequestException("Emprunt is already returned");
        }
        emprunt.setDateRetourEffective(LocalDate.now());
        emprunt.setStatut(Emprunt.EmpruntStatus.RETOURNE);
        Livre livre = emprunt.getLivre();
        livre.setExemplairesDisponibles(livre.getExemplairesDisponibles() + 1);
        EmpruntDetail detail = emprunt.getDetail();
        if (detail == null) {
            detail = new EmpruntDetail();
            detail.setEmprunt(emprunt);
            emprunt.setDetail(detail);
        }
        detail.setEtatAuRetour(etatRetour);
        return mapper.toResponse(empruntRepository.save(emprunt));
    }

    public List<EmpruntResponse> getEmpruntsByUser(Long userId) {
        return empruntRepository.findByUserId(userId).stream().map(mapper::toResponse).toList();
    }
}
