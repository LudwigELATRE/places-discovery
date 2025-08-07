<?php

namespace App\DataFixtures;

use App\Entity\Place;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Faker\Factory;

class PlaceFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $faker = Factory::create('fr_FR');

        $categories = [
            'restaurant', 'cafe', 'hotel', 'attraction', 'museum', 
            'park', 'beach', 'shopping', 'nightlife', 'other'
        ];

        $cities = [
            ['name' => 'Paris', 'country' => 'France'],
            ['name' => 'Lyon', 'country' => 'France'],
            ['name' => 'Marseille', 'country' => 'France'],
            ['name' => 'Toulouse', 'country' => 'France'],
            ['name' => 'Nice', 'country' => 'France'],
            ['name' => 'Bordeaux', 'country' => 'France'],
            ['name' => 'Londres', 'country' => 'Royaume-Uni'],
            ['name' => 'Madrid', 'country' => 'Espagne'],
            ['name' => 'Rome', 'country' => 'Italie'],
            ['name' => 'Berlin', 'country' => 'Allemagne'],
            ['name' => 'Amsterdam', 'country' => 'Pays-Bas'],
            ['name' => 'Prague', 'country' => 'République tchèque'],
            ['name' => 'Barcelone', 'country' => 'Espagne'],
            ['name' => 'Lisbonne', 'country' => 'Portugal'],
            ['name' => 'Stockholm', 'country' => 'Suède'],
            ['name' => 'Copenhague', 'country' => 'Danemark'],
            ['name' => 'Tokyo', 'country' => 'Japon'],
            ['name' => 'New York', 'country' => 'États-Unis'],
            ['name' => 'Los Angeles', 'country' => 'États-Unis'],
            ['name' => 'Sydney', 'country' => 'Australie']
        ];

        $placeNames = [
            'restaurant' => [
                'Le Petit Bistrot', 'Chez Marcel', 'La Table du Chef', 'Le Gourmet',
                'Restaurant de la Place', 'Le Bon Vivant', 'La Belle Époque',
                'Le Jardin Secret', 'Chez Sophie', 'Le Coin Gourmand'
            ],
            'cafe' => [
                'Café Central', 'Le Petit Café', 'Café de la Paix', 'Le Moulin',
                'Café des Arts', 'Le Brûloir', 'Café Noir', 'La Pause',
                'Le Percolateur', 'Café du Coin'
            ],
            'hotel' => [
                'Hôtel du Centre', 'Le Grand Hôtel', 'Hôtel Belle Vue', 'Le Relais',
                'Hôtel des Voyageurs', 'La Maison d\'Hôte', 'Hôtel Moderne',
                'Le Château', 'Villa Serenity', 'Hôtel Panorama'
            ],
            'attraction' => [
                'Tour Panoramique', 'Parc d\'Aventures', 'Monument Historique',
                'Point de Vue', 'Site Archéologique', 'Château Fort',
                'Observatoire', 'Jardin Botanique', 'Aquarium', 'Zoo'
            ],
            'museum' => [
                'Musée d\'Art', 'Musée d\'Histoire', 'Galerie Moderne',
                'Musée des Sciences', 'Musée Maritime', 'Centre Culturel',
                'Fondation', 'Espace d\'Exposition', 'Musée Regional', 'Pinacothèque'
            ],
            'park' => [
                'Parc Central', 'Jardin Public', 'Parc Naturel', 'Espace Vert',
                'Parc des Roses', 'Jardin Botanique', 'Parc d\'Attractions',
                'Réserve Naturelle', 'Parc Municipal', 'Forêt Urbaine'
            ],
            'beach' => [
                'Plage Dorée', 'Crique Sauvage', 'Grande Plage', 'Plage du Soleil',
                'Baie Tranquille', 'Plage Secrète', 'Côte Sauvage', 'Plage de Sable',
                'Anse Paradisiaque', 'Rivage Doré'
            ],
            'shopping' => [
                'Centre Commercial', 'Marché Couvert', 'Galerie Marchande',
                'Quartier Commerçant', 'Passage Commercial', 'Mall',
                'Centre Ville', 'Boutiques d\'Art', 'Marché Artisanal', 'Zone Piétonne'
            ],
            'nightlife' => [
                'Le Club', 'Bar à Cocktails', 'Boîte de Nuit', 'Pub Irlandais',
                'Lounge Bar', 'Discothèque', 'Bar Musical', 'Cave à Vins',
                'Rooftop', 'Bar de Jazz'
            ],
            'other' => [
                'Lieu Insolite', 'Site Remarquable', 'Endroit Secret',
                'Découverte Unique', 'Curiosité Locale', 'Lieu Mystérieux',
                'Point d\'Intérêt', 'Trésor Caché', 'Perle Rare', 'Spot Magique'
            ]
        ];

        $descriptions = [
            'restaurant' => [
                'Un restaurant chaleureux avec une cuisine authentique et des produits frais de saison.',
                'Excellence culinaire dans un cadre élégant, parfait pour un dîner romantique.',
                'Bistrot traditionnel où se mélangent saveurs locales et ambiance conviviale.',
                'Table gastronomique réputée pour ses plats créatifs et sa carte des vins exceptionnelle.',
                'Restaurant familial proposant une cuisine généreuse dans une atmosphère détendue.'
            ],
            'cafe' => [
                'Café cosy avec des spécialités artisanales et une terrasse ensoleillée.',
                'Lieu de rencontre incontournable, parfait pour une pause café entre amis.',
                'Café de quartier authentique, torréfaction maison et pâtisseries fraîches.',
                'Ambiance vintage et café d\'exception, idéal pour travailler ou se détendre.',
                'Coffee shop moderne avec des créations originales et une décoration soignée.'
            ],
            'hotel' => [
                'Hôtel de charme alliant confort moderne et architecture traditionnelle.',
                'Établissement luxueux avec spa, restaurant gastronomique et service impeccable.',
                'Hôtel boutique au design contemporain, situé au cœur de la ville.',
                'Hébergement authentique dans un bâtiment historique rénové avec goût.',
                'Hôtel familial offrant un accueil personnalisé et des chambres confortables.'
            ],
            'attraction' => [
                'Site touristique incontournable offrant une vue panoramique exceptionnelle.',
                'Attraction unique mêlant histoire, culture et divertissement pour tous les âges.',
                'Lieu emblématique chargé d\'histoire, parfait pour une visite culturelle.',
                'Expérience inoubliable dans un cadre naturel préservé et spectaculaire.',
                'Point d\'intérêt majeur combinant beauté architecturale et richesse historique.'
            ],
            'museum' => [
                'Musée fascinant présentant des collections exceptionnelles dans un cadre moderne.',
                'Institution culturelle de référence avec des expositions temporaires remarquables.',
                'Espace muséal interactif proposant un voyage à travers l\'art et l\'histoire.',
                'Musée intimiste aux œuvres précieuses, véritable écrin de la culture locale.',
                'Centre culturel dynamique alliant patrimoine historique et créations contemporaines.'
            ],
            'park' => [
                'Espace vert paisible, idéal pour la détente et les activités en plein air.',
                'Parc magnifique aux jardins soignés, parfait pour une promenade familiale.',
                'Oasis de verdure en pleine ville, refuge pour la faune et la flore locales.',
                'Parc d\'exception aux paysages variés, entre nature sauvage et jardins à la française.',
                'Lieu de loisirs privilégié avec aires de jeux, sentiers de randonnée et espaces pique-nique.'
            ],
            'beach' => [
                'Plage paradisiaque aux eaux cristallines et au sable fin, parfaite pour la baignade.',
                'Crique sauvage préservée, véritable havre de paix loin de l\'agitation.',
                'Grande plage familiale avec toutes commodités et activités nautiques.',
                'Spot de rêve pour les amoureux du soleil et des sports aquatiques.',
                'Rivage authentique aux paysages à couper le souffle, idéal pour la contemplation.'
            ],
            'shopping' => [
                'Centre commercial moderne regroupant toutes les grandes enseignes et boutiques tendance.',
                'Quartier commerçant historique aux boutiques de caractère et créateurs locaux.',
                'Zone shopping incontournable mêlant grandes marques et artisanat traditionnel.',
                'Marché couvert authentique proposant produits frais et spécialités régionales.',
                'Galerie marchande élégante, parfaite pour une session shopping de luxe.'
            ],
            'nightlife' => [
                'Lieu branché incontournable de la vie nocturne avec ambiance électrique.',
                'Bar à l\'atmosphère chaleureuse, parfait pour un verre entre amis.',
                'Club tendance aux soirées mémorables et programmation musicale de qualité.',
                'Établissement nocturne au concept original et à la décoration soignée.',
                'Spot nightlife réputé pour ses cocktails créatifs et son ambiance festive.'
            ],
            'other' => [
                'Lieu atypique à découvrir absolument, expérience unique garantie.',
                'Endroit secret que les locaux adorent, authenticité et charme au rendez-vous.',
                'Découverte insolite hors des sentiers battus, surprise et émerveillement assurés.',
                'Point d\'intérêt original alliant histoire locale et cadre exceptionnel.',
                'Spot méconnu aux multiples facettes, parfait pour les explorateurs curieux.'
            ]
        ];

        $discoverers = [
            'Alex Martin', 'Sophie Dubois', 'Pierre Moreau', 'Emma Rousseau',
            'Lucas Bernard', 'Camille Petit', 'Thomas Durand', 'Léa Lambert',
            'Maxime Leroy', 'Chloé Fournier', 'Antoine Garcia', 'Marine Martinez',
            'Julien Rodriguez', 'Manon Blanc', 'Nicolas Simon', 'Laura Michel',
            'Romain Lefebvre', 'Océane Mercier', 'Florian David', 'Amélie Bonnet'
        ];

        // Créer 50 places
        for ($i = 1; $i <= 50; $i++) {
            $place = new Place();
            $category = $faker->randomElement($categories);
            $cityData = $faker->randomElement($cities);
            
            $place->setName($faker->randomElement($placeNames[$category]));
            $place->setDescription($faker->randomElement($descriptions[$category]));
            $place->setCity($cityData['name']);
            $place->setCountry($cityData['country']);
            $place->setCategory($category);
            
            // URL d'image réaliste selon la catégorie
            $imageUrls = [
                'restaurant' => [
                    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop&auto=format'
                ],
                'cafe' => [
                    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1559496417-e7f25cb247cd?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&h=600&fit=crop&auto=format'
                ],
                'hotel' => [
                    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&auto=format'
                ],
                'attraction' => [
                    'https://images.unsplash.com/photo-1539650116574-75c0c6d73a1e?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1605538883669-825200433431?w=800&h=600&fit=crop&auto=format'
                ],
                'museum' => [
                    'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1594736797933-d0a9ba6e5e9b?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1566417713940-fe7c737a3465?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop&auto=format'
                ],
                'park' => [
                    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1544737151-6e4b9e4e55f2?w=800&h=600&fit=crop&auto=format'
                ],
                'beach' => [
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format'
                ],
                'shopping' => [
                    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1555529669-2269763671c5?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop&auto=format'
                ],
                'nightlife' => [
                    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?w=800&h=600&fit=crop&auto=format'
                ],
                'other' => [
                    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=800&h=600&fit=crop&auto=format',
                    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop&auto=format'
                ]
            ];
            
            $place->setImageUrl($faker->randomElement($imageUrls[$category]));
            $place->setRating($faker->randomFloat(1, 3.0, 5.0)); // Note entre 3.0 et 5.0
            
            // Coordonnées approximatives des villes
            $coordinates = [
                'Paris' => ['lat' => 48.8566, 'lng' => 2.3522],
                'Lyon' => ['lat' => 45.7640, 'lng' => 4.8357],
                'Marseille' => ['lat' => 43.2965, 'lng' => 5.3698],
                'Toulouse' => ['lat' => 43.6047, 'lng' => 1.4442],
                'Nice' => ['lat' => 43.7102, 'lng' => 7.2620],
                'Bordeaux' => ['lat' => 44.8378, 'lng' => -0.5792],
                'Londres' => ['lat' => 51.5074, 'lng' => -0.1278],
                'Madrid' => ['lat' => 40.4168, 'lng' => -3.7038],
                'Rome' => ['lat' => 41.9028, 'lng' => 12.4964],
                'Berlin' => ['lat' => 52.5200, 'lng' => 13.4050],
                'Amsterdam' => ['lat' => 52.3676, 'lng' => 4.9041],
                'Prague' => ['lat' => 50.0755, 'lng' => 14.4378],
                'Barcelone' => ['lat' => 41.3851, 'lng' => 2.1734],
                'Lisbonne' => ['lat' => 38.7223, 'lng' => -9.1393],
                'Stockholm' => ['lat' => 59.3293, 'lng' => 18.0686],
                'Copenhague' => ['lat' => 55.6761, 'lng' => 12.5683],
                'Tokyo' => ['lat' => 35.6762, 'lng' => 139.6503],
                'New York' => ['lat' => 40.7128, 'lng' => -74.0060],
                'Los Angeles' => ['lat' => 34.0522, 'lng' => -118.2437],
                'Sydney' => ['lat' => -33.8688, 'lng' => 151.2093]
            ];
            
            if (isset($coordinates[$cityData['name']])) {
                $baseCoords = $coordinates[$cityData['name']];
                // Ajouter une petite variation pour disperser les points
                $place->setLatitude($baseCoords['lat'] + $faker->randomFloat(4, -0.05, 0.05));
                $place->setLongitude($baseCoords['lng'] + $faker->randomFloat(4, -0.05, 0.05));
            }
            
            $place->setDiscoveredBy($faker->randomElement($discoverers));
            
            // Date aléatoire dans les 2 dernières années
            $place->setCreatedAt(\DateTimeImmutable::createFromMutable($faker->dateTimeBetween('-2 years', 'now')));
            $place->setUpdatedAt($place->getCreatedAt());
            
            $manager->persist($place);
        }

        $manager->flush();
        
        // Message de confirmation
        echo "✅ 50 places ont été créées avec succès !\n";
    }
}