package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.dto.request.LivreRequest;
import com.ensam.bibliotheque.dto.response.*;
import com.ensam.bibliotheque.service.LivreService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/livres")
public class LivreController {
    private final LivreService livreService;

    public LivreController(LivreService livreService) {
        this.livreService = livreService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<LivreResponse>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Boolean available) {
        return ResponseEntity.ok(ApiResponse.success(livreService.getAllLivres(page, size, search, year, available), "Livres retrieved"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<LivreResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(livreService.getLivreById(id), "Livre retrieved"));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<LivreResponse>> create(@Valid @RequestBody LivreRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(livreService.createLivre(request), "Livre created"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<LivreResponse>> update(@PathVariable Long id, @Valid @RequestBody LivreRequest request) {
        return ResponseEntity.ok(ApiResponse.success(livreService.updateLivre(id, request), "Livre updated"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        livreService.deleteLivre(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Livre deleted"));
    }
}
