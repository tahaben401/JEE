package com.ensam.bibliotheque.entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "emprunts")
public class Emprunt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false)
    @JoinColumn(name = "livre_id", nullable = false)
    private Livre livre;
    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    @Column(nullable = false)
    private LocalDate dateEmprunt;
    private LocalDate dateRetourPrevue;
    private LocalDate dateRetourEffective;
    @Enumerated(EnumType.STRING)
    private EmpruntStatus statut = EmpruntStatus.EN_COURS;
    @OneToOne(mappedBy = "emprunt", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private EmpruntDetail detail;

    public enum EmpruntStatus { EN_COURS, RETOURNE, EN_RETARD }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Livre getLivre() { return livre; }
    public void setLivre(Livre livre) { this.livre = livre; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDate getDateEmprunt() { return dateEmprunt; }
    public void setDateEmprunt(LocalDate dateEmprunt) { this.dateEmprunt = dateEmprunt; }
    public LocalDate getDateRetourPrevue() { return dateRetourPrevue; }
    public void setDateRetourPrevue(LocalDate dateRetourPrevue) { this.dateRetourPrevue = dateRetourPrevue; }
    public LocalDate getDateRetourEffective() { return dateRetourEffective; }
    public void setDateRetourEffective(LocalDate dateRetourEffective) { this.dateRetourEffective = dateRetourEffective; }
    public EmpruntStatus getStatut() { return statut; }
    public void setStatut(EmpruntStatus statut) { this.statut = statut; }
    public EmpruntDetail getDetail() { return detail; }
    public void setDetail(EmpruntDetail detail) { this.detail = detail; }
}
