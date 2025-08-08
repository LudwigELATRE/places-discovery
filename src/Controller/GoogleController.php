<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use KnpU\OAuth2ClientBundle\Client\ClientRegistry;
use League\OAuth2\Client\Provider\Exception\IdentityProviderException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;

class GoogleController extends AbstractController
{
    #[Route('/connect/google', name: 'connect_google_start')]
    public function connectAction(ClientRegistry $clientRegistry): Response
    {
        return $clientRegistry
            ->getClient('google')
            ->redirect([
                'openid', 'email', 'profile'
            ]);
    }

    #[Route('/connect/google/check', name: 'connect_google_check')]
    public function connectCheckAction(
        Request $request, 
        ClientRegistry $clientRegistry, 
        EntityManagerInterface $entityManager,
        TokenStorageInterface $tokenStorage
    ): Response {
        try {
            // Vérifier si on a bien le code d'autorisation
            $code = $request->query->get('code');
            if (!$code) {
                $error = $request->query->get('error');
                $errorDescription = $request->query->get('error_description');
                
                $this->addFlash('error', 'Erreur OAuth: ' . ($errorDescription ?: $error ?: 'Aucun code d\'autorisation reçu'));
                return $this->redirectToRoute('app_spa', ['reactRouting' => 'login']);
            }

            $client = $clientRegistry->getClient('google');
            $user = $client->fetchUser();

            // Récupération des informations utilisateur depuis Google
            $googleId = $user->getId();
            $email = $user->getEmail();
            $firstName = $user->getFirstName();
            $lastName = $user->getLastName();
            $avatar = $user->getAvatar();

            // Recherche d'un utilisateur existant avec ce Google ID
            $existingUser = $entityManager->getRepository(User::class)->findOneBy(['googleId' => $googleId]);
            
            if (!$existingUser) {
                // Recherche d'un utilisateur existant avec le même email
                $existingUser = $entityManager->getRepository(User::class)->findOneBy(['email' => $email]);
                
                if ($existingUser) {
                    // Associer le compte Google à l'utilisateur existant
                    $existingUser->setGoogleId($googleId);
                    $existingUser->setAvatar($avatar);
                    $existingUser->setIsVerified(true);
                } else {
                    // Créer un nouvel utilisateur
                    $existingUser = new User();
                    $existingUser->setEmail($email);
                    $existingUser->setFirstName($firstName);
                    $existingUser->setLastName($lastName);
                    $existingUser->setGoogleId($googleId);
                    $existingUser->setAvatar($avatar);
                    $existingUser->setIsVerified(true);
                    $existingUser->setRoles(['ROLE_USER']);
                    
                    // Mot de passe aléatoire pour les comptes OAuth (non utilisé)
                    $existingUser->setPassword(bin2hex(random_bytes(32)));
                }
                
                $entityManager->persist($existingUser);
                $entityManager->flush();
            }

            // Authentifier l'utilisateur manuellement
            $token = new UsernamePasswordToken(
                $existingUser,
                'main',
                $existingUser->getRoles()
            );
            $tokenStorage->setToken($token);

            $this->addFlash('success', 'Connexion Google réussie !');
            
            // Rediriger vers la page d'accueil
            return $this->redirectToRoute('app_spa', ['reactRouting' => '']);

        } catch (IdentityProviderException $e) {
            $this->addFlash('error', 'Erreur lors de la connexion avec Google : ' . $e->getMessage());
            return $this->redirectToRoute('app_spa', ['reactRouting' => 'login']);
        } catch (\Exception $e) {
            $this->addFlash('error', 'Erreur inattendue : ' . $e->getMessage());
            return $this->redirectToRoute('app_spa', ['reactRouting' => 'login']);
        }
    }
}