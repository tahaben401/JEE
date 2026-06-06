package com.ensam.bibliotheque.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "emprunt_details")
public class EmpruntDetail {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String notes;
    private String etatAuRetour;
    @OneToOne(optional = false)
    @JoinColumn(name = "emprunt_id", nullable = false, unique = true)
    private Emprunt emprunt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getEtatAuRetour() { return etatAuRetour; }
    public void setEtatAuRetour(String etatAuRetour) { this.etatAuRetour = etatAuRetour; }
    public Emprunt getEmprunt() { return emprunt; }
    public void setEmprunt(Emprunt emprunt) { this.emprunt = emprunt; }
}
