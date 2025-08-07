<?php

namespace App\Repository;

use App\Entity\Place;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Place>
 */
class PlaceRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Place::class);
    }

    /**
     * @return Place[] Returns an array of Place objects
     */
    public function findByCategory(string $category): array
    {
        return $this->createQueryBuilder('p')
            ->andWhere('p.category = :category')
            ->setParameter('category', $category)
            ->orderBy('p.createdAt', 'DESC')
            ->getQuery()
            ->getResult()
        ;
    }

    /**
     * @return Place[] Returns places by city
     */
    public function findByCity(string $city): array
    {
        return $this->createQueryBuilder('p')
            ->andWhere('p.city LIKE :city')
            ->setParameter('city', '%'.$city.'%')
            ->orderBy('p.rating', 'DESC')
            ->getQuery()
            ->getResult()
        ;
    }

    /**
     * @return Place[] Returns top rated places
     */
    public function findTopRated(int $limit = 10): array
    {
        return $this->createQueryBuilder('p')
            ->orderBy('p.rating', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult()
        ;
    }

    /**
     * @return Place[] Returns recent places
     */
    public function findRecent(int $limit = 20): array
    {
        return $this->createQueryBuilder('p')
            ->orderBy('p.createdAt', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult()
        ;
    }

    /**
     * Get places count by category
     */
    public function countByCategory(): array
    {
        return $this->createQueryBuilder('p')
            ->select('p.category, COUNT(p.id) as count')
            ->groupBy('p.category')
            ->getQuery()
            ->getArrayResult()
        ;
    }
}