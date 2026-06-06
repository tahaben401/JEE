package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.dto.request.EmpruntRequest;
import com.ensam.bibliotheque.dto.response.*;
import com.ensam.bibliotheque.service.EmpruntService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emprunts")
public class EmpruntController {
    private final EmpruntService empruntService;

    public EmpruntController(EmpruntService empruntService) {
        this.empruntService = empruntService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<List<EmpruntResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(empruntService.getAllEmprunts(), "Emprunts retrieved"));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<EmpruntResponse>> create(@Valid @RequestBody EmpruntRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(empruntService.createEmprunt(request), "Emprunt created"));
    }

    @PutMapping("/{id}/retour")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<EmpruntResponse>> returnLivre(@PathVariable Long id, @RequestParam(required = false) String etatRetour) {
        return ResponseEntity.ok(ApiResponse.success(empruntService.returnLivre(id, etatRetour), "Livre returned"));
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('USER','MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<List<EmpruntResponse>>> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(empruntService.getEmpruntsByUser(userId), "Emprunts retrieved"));
    }
}
