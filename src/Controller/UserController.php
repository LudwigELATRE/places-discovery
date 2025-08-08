<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class UserController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private ValidatorInterface $validator
    ) {}
    #[Route('/api/user/me', name: 'api_user_me', methods: ['GET'])]
    public function getCurrentUser(): JsonResponse
    {
        $user = $this->getUser();
        
        if (!$user) {
            return $this->json([
                'authenticated' => false,
                'user' => null
            ]);
        }
        
        return $this->json([
            'authenticated' => true,
            'user' => [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'fullName' => $user->getFullName(),
                'avatar' => $user->getAvatarUrl(),
                'isVerified' => $user->isVerified(),
                'roles' => $user->getRoles(),
                'createdAt' => $user->getCreatedAt()->format('c'),
            ]
        ]);
    }

    #[Route('/api/user/places', name: 'api_user_places', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getUserPlaces(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        $places = $user->getPlaces();
        
        $data = [];
        $totalRating = 0;
        $ratedPlaces = 0;
        
        foreach ($places as $place) {
            $placeData = [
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
                    'id' => $user->getId(),
                    'firstName' => $user->getFirstName(),
                    'lastName' => $user->getLastName(),
                    'avatar' => $user->getAvatarUrl(),
                ]
            ];
            
            if ($place->getRating()) {
                $totalRating += (float) $place->getRating();
                $ratedPlaces++;
            }
            
            $data[] = $placeData;
        }
        
        $averageRating = $ratedPlaces > 0 ? round($totalRating / $ratedPlaces, 1) : 0;
        
        return $this->json([
            'places' => $data,
            'stats' => [
                'totalPlaces' => count($data),
                'averageRating' => $averageRating,
                'totalViews' => 0, // À implémenter plus tard
            ]
        ]);
    }

    #[Route('/api/user/profile', name: 'api_user_profile_update', methods: ['PUT'])]
    #[IsGranted('ROLE_USER')]
    public function updateProfile(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        
        $data = json_decode($request->getContent(), true);
        
        if (!$data) {
            return $this->json(['error' => 'Données JSON invalides'], 400);
        }

        if (isset($data['firstName'])) {
            $user->setFirstName($data['firstName']);
        }
        
        if (isset($data['lastName'])) {
            $user->setLastName($data['lastName']);
        }
        
        if (isset($data['email']) && $data['email'] !== $user->getEmail()) {
            // Vérifier que l'email n'est pas déjà utilisé
            $existingUser = $this->entityManager->getRepository(User::class)
                ->findOneBy(['email' => $data['email']]);
                
            if ($existingUser && $existingUser !== $user) {
                return $this->json(['error' => 'Cet email est déjà utilisé'], 400);
            }
            
            $user->setEmail($data['email']);
        }

        $errors = $this->validator->validate($user);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }
            return $this->json(['errors' => $errorMessages], 400);
        }

        $this->entityManager->flush();

        return $this->json([
            'message' => 'Profil mis à jour avec succès',
            'user' => [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'avatar' => $user->getAvatarUrl(),
            ]
        ]);
    }
}