INSERT INTO roles (name) VALUES ('ROLE_ADMIN') ON CONFLICT (name) DO NOTHING;
INSERT INTO roles (name) VALUES ('ROLE_MANAGER') ON CONFLICT (name) DO NOTHING;
INSERT INTO roles (name) VALUES ('ROLE_USER') ON CONFLICT (name) DO NOTHING;

-- Hash BCrypt de "password" (vérifié avec BCryptPasswordEncoder). DO UPDATE => auto-réparé à chaque démarrage.
INSERT INTO users (username, email, password, enabled)
VALUES ('admin', 'admin@bibliotheque.ma', '$2a$10$KLiwFCkB6axe90iLoAixwumI6FPS3QL5dLpr3kWmDqIImAUBj5NrC', true)
ON CONFLICT (email) DO UPDATE SET password = EXCLUDED.password, enabled = true;

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r
WHERE u.email = 'admin@bibliotheque.ma' AND r.name = 'ROLE_ADMIN'
ON CONFLICT DO NOTHING;

INSERT INTO categories (nom, description) VALUES ('Informatique', 'Livres de programmation et IT') ON CONFLICT (nom) DO NOTHING;
INSERT INTO categories (nom, description) VALUES ('Roman', 'Romans et fiction') ON CONFLICT (nom) DO NOTHING;
INSERT INTO categories (nom, description) VALUES ('Science', 'Sciences exactes et naturelles') ON CONFLICT (nom) DO NOTHING;
INSERT INTO categories (nom, description) VALUES ('Histoire', 'Histoire et civilisations') ON CONFLICT (nom) DO NOTHING;

INSERT INTO livres (titre, auteur, isbn, annee_publication, nombre_exemplaires, exemplaires_disponibles)
VALUES ('Clean Code', 'Robert C. Martin', '978-0-13-235088-4', 2008, 3, 3)
ON CONFLICT (isbn) DO NOTHING;
INSERT INTO livres (titre, auteur, isbn, annee_publication, nombre_exemplaires, exemplaires_disponibles)
VALUES ('Spring in Action', 'Craig Walls', '978-1-61729-649-3', 2022, 2, 2)
ON CONFLICT (isbn) DO NOTHING;
INSERT INTO livres (titre, auteur, isbn, annee_publication, nombre_exemplaires, exemplaires_disponibles)
VALUES ('Design Patterns', 'Gang of Four', '978-0-20-163361-5', 1994, 2, 2)
ON CONFLICT (isbn) DO NOTHING;

INSERT INTO livre_categories (livre_id, categorie_id)
SELECT l.id, c.id FROM livres l, categories c
WHERE l.isbn = '978-0-13-235088-4' AND c.nom = 'Informatique'
ON CONFLICT DO NOTHING;
INSERT INTO livre_categories (livre_id, categorie_id)
SELECT l.id, c.id FROM livres l, categories c
WHERE l.isbn = '978-1-61729-649-3' AND c.nom = 'Informatique'
ON CONFLICT DO NOTHING;
