<?php

namespace App\Controller;

use App\Entity\Favorite;
use App\Entity\Place;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

class FavoriteController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager
    ) {}

    #[Route('/api/favorites', name: 'api_favorites_list', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getUserFavorites(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        $favorites = $this->entityManager->getRepository(Favorite::class)
            ->createQueryBuilder('f')
            ->select('f', 'p', 'u')
            ->leftJoin('f.place', 'p')
            ->leftJoin('p.user', 'u')
            ->where('f.user = :user')
            ->setParameter('user', $user)
            ->orderBy('f.createdAt', 'DESC')
            ->getQuery()
            ->getResult();

        $data = [];
        foreach ($favorites as $favorite) {
            $place = $favorite->getPlace();
            $placeOwner = $place->getUser();
            
            $data[] = [
                'id' => $place->getId(),
                'name' => $place->getName(),
                'description' => $place->getDescription(),
                'city' => $place->getCity(),
                'country' => $place->getCountry(),
                'category' => $place->getCategory(),
                'imageUrl' => $place->getImageUrl(),
                'rating' => $place->getRating(),
                'latitude' => $place->getLatitude(),
                'longitude' => $place->getLongitude(),
                'discoveredBy' => $place->getDiscoveredBy(),
                'createdAt' => $place->getCreatedAt(),
                'updatedAt' => $place->getUpdatedAt(),
                'user' => [
                    'id' => $placeOwner->getId(),
                    'firstName' => $placeOwner->getFirstName(),
                    'lastName' => $placeOwner->getLastName(),
                    'avatar' => $placeOwner->getAvatarUrl(),
                ],
                'isFavorite' => true,
                'favoritedAt' => $favorite->getCreatedAt()
            ];
        }

        return $this->json([
            'favorites' => $data,
            'total' => count($data)
        ]);
    }

    #[Route('/api/places/{id}/favorite', name: 'api_place_toggle_favorite', methods: ['POST'])]
    #[IsGranted('ROLE_USER')]
    public function toggleFavorite(Place $place): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        // Vérifier si déjà en favoris
        $existingFavorite = $this->entityManager->getRepository(Favorite::class)
            ->findOneBy(['user' => $user, 'place' => $place]);

        if ($existingFavorite) {
            // Retirer des favoris
            $this->entityManager->remove($existingFavorite);
            $this->entityManager->flush();
            
            return $this->json([
                'action' => 'removed',
                'isFavorite' => false,
                'message' => 'Lieu retiré des favoris'
            ]);
        } else {
            // Ajouter aux favoris
            $favorite = new Favorite();
            $favorite->setUser($user);
            $favorite->setPlace($place);
            
            $this->entityManager->persist($favorite);
            $this->entityManager->flush();
            
            return $this->json([
                'action' => 'added',
                'isFavorite' => true,
                'message' => 'Lieu ajouté aux favoris'
            ]);
        }
    }

    #[Route('/api/places/{id}/is-favorite', name: 'api_place_is_favorite', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function isFavorite(Place $place): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        $favorite = $this->entityManager->getRepository(Favorite::class)
            ->findOneBy(['user' => $user, 'place' => $place]);

        return $this->json([
            'isFavorite' => $favorite !== null
        ]);
    }

    #[Route('/api/user/favorites-count', name: 'api_user_favorites_count', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getFavoritesCount(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        $count = $this->entityManager->getRepository(Favorite::class)
            ->count(['user' => $user]);

        return $this->json([
            'count' => $count
        ]);
    }
}