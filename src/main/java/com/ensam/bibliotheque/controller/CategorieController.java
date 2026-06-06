package com.ensam.bibliotheque.controller;

import com.ensam.bibliotheque.dto.request.CategorieRequest;
import com.ensam.bibliotheque.dto.response.*;
import com.ensam.bibliotheque.service.CategorieService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategorieController {
    private final CategorieService categorieService;

    public CategorieController(CategorieService categorieService) {
        this.categorieService = categorieService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategorieResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(categorieService.getAllCategories(), "Categories retrieved"));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<CategorieResponse>> create(@Valid @RequestBody CategorieRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(categorieService.createCategorie(request), "Categorie created"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<ApiResponse<CategorieResponse>> update(@PathVariable Long id, @Valid @RequestBody CategorieRequest request) {
        return ResponseEntity.ok(ApiResponse.success(categorieService.updateCategorie(id, request), "Categorie updated"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        categorieService.deleteCategorie(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Categorie deleted"));
    }
}
