<?php

namespace App\Controller;

use App\Entity\User;
use App\Service\EmailService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/auth', name: 'api_auth_')]
class AuthController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private UserPasswordHasherInterface $passwordHasher,
        private ValidatorInterface $validator,
        private EmailService $emailService,
        private TokenStorageInterface $tokenStorage
    ) {}

    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return $this->json(['error' => 'Données JSON invalides'], 400);
            }

            // Validation des champs obligatoires
            $requiredFields = ['email', 'password', 'firstName', 'lastName'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    return $this->json([
                        'error' => "Le champ '{$field}' est obligatoire"
                    ], 400);
                }
            }

            // Vérifier si l'email existe déjà
            $existingUser = $this->entityManager->getRepository(User::class)
                ->findByEmail($data['email']);
            
            if ($existingUser) {
                return $this->json([
                    'error' => 'Un compte existe déjà avec cet email'
                ], 409);
            }

            // Validation du mot de passe
            if (strlen($data['password']) < 6) {
                return $this->json([
                    'error' => 'Le mot de passe doit contenir au moins 6 caractères'
                ], 400);
            }

            // Créer l'utilisateur
            $user = new User();
            $user->setEmail($data['email']);
            $user->setFirstName($data['firstName']);
            $user->setLastName($data['lastName']);

            // Hasher le mot de passe
            $hashedPassword = $this->passwordHasher->hashPassword($user, $data['password']);
            $user->setPassword($hashedPassword);

            // Validation de l'entité
            $errors = $this->validator->validate($user);
            if (count($errors) > 0) {
                $errorMessages = [];
                foreach ($errors as $error) {
                    $errorMessages[] = $error->getMessage();
                }
                return $this->json([
                    'error' => 'Erreurs de validation',
                    'details' => $errorMessages
                ], 400);
            }

            // Sauvegarder
            $this->entityManager->persist($user);
            $this->entityManager->flush();

            // Envoyer l'email de vérification via le service
            $this->emailService->sendVerificationEmail($user);

            return $this->json([
                'message' => 'Compte créé avec succès ! Un email de vérification vous a été envoyé.',
                'user' => [
                    'id' => $user->getId(),
                    'email' => $user->getEmail(),
                    'firstName' => $user->getFirstName(),
                    'lastName' => $user->getLastName(),
                    'fullName' => $user->getFullName(),
                    'isVerified' => $user->isVerified()
                ]
            ], 201);

        } catch (\Exception $e) {
            return $this->json([
                'error' => 'Erreur lors de la création du compte',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    #[Route('/verify-email', name: 'verify_email', methods: ['GET'])]
    public function verifyEmail(Request $request): JsonResponse
    {
        $token = $request->query->get('token');

        if (!$token) {
            return $this->json([
                'error' => 'Token de vérification manquant'
            ], 400);
        }

        try {
            // Rechercher l'utilisateur par token
            $user = $this->entityManager->getRepository(User::class)
                ->findByVerificationToken($token);

            if (!$user) {
                return $this->json([
                    'error' => 'Token de vérification invalide ou expiré'
                ], 404);
            }

            if ($user->isVerified()) {
                return $this->json([
                    'message' => 'Email déjà vérifié'
                ], 200);
            }

            // Vérifier l'email
            $user->setIsVerified(true);
            $user->clearVerificationToken();

            $this->entityManager->flush();

            // Envoyer un email de bienvenue (optionnel)
            try {
                $this->emailService->sendWelcomeEmail($user);
            } catch (\Exception $e) {
                // Si l'email de bienvenue échoue, on continue quand même
                error_log("Erreur envoi email de bienvenue: " . $e->getMessage());
            }

            return $this->json([
                'message' => 'Email vérifié avec succès ! Vous pouvez maintenant vous connecter.',
                'verified' => true
            ]);

        } catch (\Exception $e) {
            return $this->json([
                'error' => 'Erreur lors de la vérification',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    #[Route('/resend-verification', name: 'resend_verification', methods: ['POST'])]
    public function resendVerification(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);

            if (!$data || !isset($data['email'])) {
                return $this->json(['error' => 'Email requis'], 400);
            }

            $user = $this->entityManager->getRepository(User::class)
                ->findByEmail($data['email']);

            if (!$user) {
                return $this->json([
                    'error' => 'Aucun compte trouvé avec cet email'
                ], 404);
            }

            if ($user->isVerified()) {
                return $this->json([
                    'message' => 'Email déjà vérifié'
                ], 200);
            }

            // Générer un nouveau token
            $user->generateVerificationToken();
            $this->entityManager->flush();

            // Renvoyer l'email via le service
            $this->emailService->sendVerificationEmail($user);

            return $this->json([
                'message' => 'Email de vérification renvoyé avec succès'
            ]);

        } catch (\Exception $e) {
            return $this->json([
                'error' => 'Erreur lors du renvoi de l\'email',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    #[Route('/login', name: 'login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);

            if (!$data || !isset($data['email']) || !isset($data['password'])) {
                return $this->json([
                    'error' => 'Email et mot de passe requis'
                ], 400);
            }

            // Rechercher l'utilisateur par email
            $user = $this->entityManager->getRepository(User::class)
                ->findByEmail($data['email']);

            if (!$user) {
                return $this->json([
                    'error' => 'Email ou mot de passe incorrect'
                ], 401);
            }

            // Vérifier le mot de passe
            if (!$this->passwordHasher->isPasswordValid($user, $data['password'])) {
                return $this->json([
                    'error' => 'Email ou mot de passe incorrect'
                ], 401);
            }

            // Authentifier l'utilisateur dans la session
            $token = new UsernamePasswordToken(
                $user,
                'main',
                $user->getRoles()
            );
            $this->tokenStorage->setToken($token);

            // Succès de connexion
            return $this->json([
                'message' => 'Connexion réussie',
                'user' => [
                    'id' => $user->getId(),
                    'email' => $user->getEmail(),
                    'firstName' => $user->getFirstName(),
                    'lastName' => $user->getLastName(),
                    'fullName' => $user->getFullName(),
                    'avatar' => $user->getAvatarUrl(),
                    'roles' => $user->getRoles(),
                    'isVerified' => $user->isVerified()
                ]
            ]);

        } catch (\Exception $e) {
            return $this->json([
                'error' => 'Erreur lors de la connexion',
                'message' => $e->getMessage()
            ], 500);
        }
    }
}