<?php

namespace App\Controller;

use App\Entity\Place;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/places')]
class PlaceController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private SerializerInterface $serializer,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'api_places_get_collection', methods: ['GET'])]
    public function getCollection(Request $request): JsonResponse
    {
        $page = max(1, (int) $request->query->get('page', 1));
        $limit = min(50, max(1, (int) $request->query->get('limit', 12))); // Max 50, min 1, default 12
        $category = $request->query->get('category', null);
        $offset = ($page - 1) * $limit;

        $repository = $this->entityManager->getRepository(Place::class);

        // Récupérer les places avec pagination et filtres
        $queryBuilder = $repository->createQueryBuilder('p');

        // Appliquer le filtre de catégorie si fourni
        if ($category && $category !== 'all') {
            $queryBuilder
                ->where('p.category = :category')
                ->setParameter('category', $category);
        }

        // Si c'est pour la home (limit=6), trier par rating DESC puis createdAt DESC
        if ($limit === 6) {
            $queryBuilder
                ->orderBy('p.rating', 'DESC')
                ->addOrderBy('p.createdAt', 'DESC');
        } else {
            // Sinon, trier par date de création
            $queryBuilder->orderBy('p.createdAt', 'DESC');
        }

        $places = $queryBuilder
            ->setFirstResult($offset)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();

        // Compter le total pour la pagination (avec les mêmes filtres)
        $countQueryBuilder = $repository->createQueryBuilder('p')
            ->select('COUNT(p.id)');

        // Appliquer le même filtre pour le comptage
        if ($category && $category !== 'all') {
            $countQueryBuilder
                ->where('p.category = :category')
                ->setParameter('category', $category);
        }

        $total = $countQueryBuilder
            ->getQuery()
            ->getSingleScalarResult();

        $data = [];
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
                    'id' => $place->getUser()?->getId(),
                    'firstName' => $place->getUser()?->getFirstName(),
                    'lastName' => $place->getUser()?->getLastName(),
                    'avatar' => $place->getUser()?->getAvatarUrl(),
                ]
            ];
            $data[] = $placeData;
        }

        return $this->json([
            'places' => $data,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => (int) $total,
                'totalPages' => (int) ceil($total / $limit),
                'hasNext' => $page * $limit < $total,
                'hasPrev' => $page > 1
            ]
        ]);
    }

    #[Route('/{id}', name: 'api_places_get_item', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getItem(int $id): JsonResponse
    {
        $place = $this->entityManager->getRepository(Place::class)->find($id);

        if (!$place) {
            return $this->json(['error' => 'Place non trouvée'], 404);
        }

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
                'id' => $place->getUser()?->getId(),
                'firstName' => $place->getUser()?->getFirstName(),
                'lastName' => $place->getUser()?->getLastName(),
                'avatar' => $place->getUser()?->getAvatarUrl(),
            ]
        ];

        return $this->json($placeData);
    }

    #[Route('', name: 'api_places_post', methods: ['POST'])]
    #[IsGranted('ROLE_USER')]
    public function create(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        $data = json_decode($request->getContent(), true);

        if (!$data) {
            return $this->json(['error' => 'Données JSON invalides'], 400);
        }

        $place = new Place();
        $place->setName($data['name'] ?? '');
        $place->setDescription($data['description'] ?? '');
        $place->setCity($data['city'] ?? '');
        $place->setCountry($data['country'] ?? '');
        $place->setCategory($data['category'] ?? '');
        $place->setImageUrl($data['imageUrl'] ?? null);
        $place->setRating($data['rating'] ?? null);
        $place->setLatitude($data['latitude'] ?? null);
        $place->setLongitude($data['longitude'] ?? null);
        $place->setDiscoveredBy($user->getFullName());
        $place->setUser($user);

        $errors = $this->validator->validate($place);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }
            return $this->json(['errors' => $errorMessages], 400);
        }

        $this->entityManager->persist($place);
        $this->entityManager->flush();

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
                'id' => $place->getUser()?->getId(),
                'firstName' => $place->getUser()?->getFirstName(),
                'lastName' => $place->getUser()?->getLastName(),
                'avatar' => $place->getUser()?->getAvatarUrl(),
            ]
        ];

        return $this->json($placeData, 201);
    }

    #[Route('/{id}/edit', name: 'api_places_put', methods: ['PUT'], requirements: ['id' => '\d+'])]
    #[IsGranted('ROLE_USER')]
    public function update(int $id, Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        $place = $this->entityManager->getRepository(Place::class)->find($id);

        if (!$place) {
            return $this->json(['error' => 'Place non trouvée'], 404);
        }

        // Vérifier que l'utilisateur est le propriétaire de la place
        if ($place->getUser() !== $user) {
            return $this->json(['error' => 'Vous ne pouvez modifier que vos propres places'], 403);
        }

        $data = json_decode($request->getContent(), true);

        if (!$data) {
            return $this->json(['error' => 'Données JSON invalides'], 400);
        }

        if (isset($data['name'])) $place->setName($data['name']);
        if (isset($data['description'])) $place->setDescription($data['description']);
        if (isset($data['city'])) $place->setCity($data['city']);
        if (isset($data['country'])) $place->setCountry($data['country']);
        if (isset($data['category'])) $place->setCategory($data['category']);
        if (isset($data['imageUrl'])) $place->setImageUrl($data['imageUrl']);
        if (isset($data['rating'])) $place->setRating($data['rating']);
        if (isset($data['latitude'])) $place->setLatitude($data['latitude']);
        if (isset($data['longitude'])) $place->setLongitude($data['longitude']);

        $errors = $this->validator->validate($place);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }
            return $this->json(['errors' => $errorMessages], 400);
        }

        $this->entityManager->flush();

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
                'id' => $place->getUser()?->getId(),
                'firstName' => $place->getUser()?->getFirstName(),
                'lastName' => $place->getUser()?->getLastName(),
                'avatar' => $place->getUser()?->getAvatarUrl(),
            ]
        ];

        return $this->json($placeData);
    }

    #[Route('/{id}', name: 'api_places_delete', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    #[IsGranted('ROLE_USER')]
    public function delete(int $id): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        $place = $this->entityManager->getRepository(Place::class)->find($id);

        if (!$place) {
            return $this->json(['error' => 'Place non trouvée'], 404);
        }

        // Vérifier que l'utilisateur est le propriétaire de la place
        if ($place->getUser() !== $user) {
            return $this->json(['error' => 'Vous ne pouvez supprimer que vos propres places'], 403);
        }

        $this->entityManager->remove($place);
        $this->entityManager->flush();

        return $this->json(null, 204);
    }
}
