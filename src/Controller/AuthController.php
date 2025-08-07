<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

#[Route('/api', name: 'api_')]
class AuthController extends AbstractController
{
    #[Route('/login', name: 'login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        
        // Validation basique
        if (!isset($data['email']) || !isset($data['password'])) {
            return $this->json([
                'message' => 'Email et mot de passe requis'
            ], 400);
        }

        $email = $data['email'];
        $password = $data['password'];

        // Pour l'instant, on simule une vérification simple
        // Dans un vrai projet, vous utiliseriez Doctrine pour vérifier en base
        if ($email === 'admin@example.com' && $password === 'password') {
            // Succès - ici vous généreriez un vrai token JWT
            return $this->json([
                'message' => 'Connexion réussie',
                'token' => 'fake-jwt-token-' . uniqid(),
                'user' => [
                    'id' => 1,
                    'email' => $email,
                    'roles' => ['ROLE_USER']
                ]
            ]);
        }

        // Échec de connexion
        return $this->json([
            'message' => 'Email ou mot de passe incorrect'
        ], 401);
    }

    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        // Pour plus tard si vous voulez une inscription
        return $this->json([
            'message' => 'Inscription pas encore implémentée'
        ], 501);
    }
}