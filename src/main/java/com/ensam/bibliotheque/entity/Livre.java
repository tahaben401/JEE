package com.ensam.bibliotheque.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "livres")
public class Livre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank
    @Column(nullable = false)
    private String titre;
    @NotBlank
    @Column(nullable = false)
    private String auteur;
    @Column(unique = true)
    private String isbn;
    private Integer anneePublication;
    private Integer nombreExemplaires = 1;
    private Integer exemplairesDisponibles = 1;
    @ManyToMany
    @JoinTable(
            name = "livre_categories",
            joinColumns = @JoinColumn(name = "livre_id"),
            inverseJoinColumns = @JoinColumn(name = "categorie_id"),
            uniqueConstraints = @UniqueConstraint(columnNames = {"livre_id", "categorie_id"})
    )
    private Set<Categorie> categories = new HashSet<>();
    @OneToMany(mappedBy = "livre", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Emprunt> emprunts = new ArrayList<>();
    @CreationTimestamp
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }
    public String getAuteur() { return auteur; }
    public void setAuteur(String auteur) { this.auteur = auteur; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public Integer getAnneePublication() { return anneePublication; }
    public void setAnneePublication(Integer anneePublication) { this.anneePublication = anneePublication; }
    public Integer getNombreExemplaires() { return nombreExemplaires; }
    public void setNombreExemplaires(Integer nombreExemplaires) { this.nombreExemplaires = nombreExemplaires; }
    public Integer getExemplairesDisponibles() { return exemplairesDisponibles; }
    public void setExemplairesDisponibles(Integer exemplairesDisponibles) { this.exemplairesDisponibles = exemplairesDisponibles; }
    public Set<Categorie> getCategories() { return categories; }
    public void setCategories(Set<Categorie> categories) { this.categories = categories; }
    public List<Emprunt> getEmprunts() { return emprunts; }
    public void setEmprunts(List<Emprunt> emprunts) { this.emprunts = emprunts; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
