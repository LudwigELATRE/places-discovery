<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

class LogoutController extends AbstractController
{
    #[Route('/logout', name: 'app_logout')]
    public function logout(TokenStorageInterface $tokenStorage): Response
    {
        // Vider le token de sécurité
        $tokenStorage->setToken(null);
        
        // Invalider la session
        $session = $this->container->get('request_stack')->getCurrentRequest()->getSession();
        $session->invalidate();
        
        $this->addFlash('success', 'Vous avez été déconnecté avec succès');
        
        return $this->redirectToRoute('app_spa', ['reactRouting' => '']);
    }
    
    #[Route('/api/auth/logout', name: 'api_logout', methods: ['POST'])]
    public function apiLogout(TokenStorageInterface $tokenStorage): Response
    {
        // Vider le token de sécurité
        $tokenStorage->setToken(null);
        
        // Invalider la session
        $session = $this->container->get('request_stack')->getCurrentRequest()->getSession();
        $session->invalidate();
        
        return $this->json([
            'success' => true,
            'message' => 'Déconnexion réussie'
        ]);
    }
}