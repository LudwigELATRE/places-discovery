<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250815140545 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE greeting');
        
        // Ajouter la colonne user_id à la table place existante
        $this->addSql('ALTER TABLE place ADD COLUMN user_id INTEGER');
        
        // Assigner le premier utilisateur trouvé à toutes les places existantes (ou NULL temporairement)
        $this->addSql('UPDATE place SET user_id = (SELECT MIN(id) FROM "user" LIMIT 1) WHERE user_id IS NULL');
        
        // Rendre la colonne non-nullable et ajouter la contrainte de clé étrangère
        $this->addSql('CREATE TEMPORARY TABLE __temp__place AS SELECT id, user_id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at FROM place');
        $this->addSql('DROP TABLE place');
        $this->addSql('CREATE TABLE place (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, user_id INTEGER NOT NULL, name VARCHAR(255) NOT NULL, description CLOB NOT NULL, city VARCHAR(255) NOT NULL, country VARCHAR(100) NOT NULL, category VARCHAR(100) NOT NULL, image_url VARCHAR(500) DEFAULT NULL, rating NUMERIC(3, 1) DEFAULT NULL, latitude NUMERIC(10, 8) DEFAULT NULL, longitude NUMERIC(11, 8) DEFAULT NULL, discovered_by VARCHAR(255) DEFAULT NULL, created_at DATETIME NOT NULL --(DC2Type:datetime_immutable)
        , updated_at DATETIME NOT NULL --(DC2Type:datetime_immutable)
        , CONSTRAINT FK_741D53CDA76ED395 FOREIGN KEY (user_id) REFERENCES "user" (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('INSERT INTO place (id, user_id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at) SELECT id, user_id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at FROM __temp__place');
        $this->addSql('DROP TABLE __temp__place');
        $this->addSql('CREATE INDEX IDX_741D53CDA76ED395 ON place (user_id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE greeting (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, name VARCHAR(255) NOT NULL COLLATE "BINARY")');
        $this->addSql('CREATE TEMPORARY TABLE __temp__place AS SELECT id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at FROM place');
        $this->addSql('DROP TABLE place');
        $this->addSql('CREATE TABLE place (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, name VARCHAR(255) NOT NULL, description CLOB NOT NULL, city VARCHAR(255) NOT NULL, country VARCHAR(100) NOT NULL, category VARCHAR(100) NOT NULL, image_url VARCHAR(500) DEFAULT NULL, rating NUMERIC(3, 1) DEFAULT NULL, latitude NUMERIC(10, 8) DEFAULT NULL, longitude NUMERIC(11, 8) DEFAULT NULL, discovered_by VARCHAR(255) DEFAULT NULL, created_at DATETIME NOT NULL --(DC2Type:datetime_immutable)
        , updated_at DATETIME NOT NULL --(DC2Type:datetime_immutable)
        )');
        $this->addSql('INSERT INTO place (id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at) SELECT id, name, description, city, country, category, image_url, rating, latitude, longitude, discovered_by, created_at, updated_at FROM __temp__place');
        $this->addSql('DROP TABLE __temp__place');
    }
}
