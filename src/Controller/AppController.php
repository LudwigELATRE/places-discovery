<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class AppController extends AbstractController
{
    #[Route('/app/{reactRouting}', name: 'app_spa', requirements: ['reactRouting' => '.*'], defaults: ['reactRouting' => null])]
    public function index(): Response
    {
        return $this->render('app/index.html.twig');
    }

    #[Route('/', name: 'app_home')]
    public function home(): Response
    {
        // Rediriger la racine vers l'app React
        return $this->redirectToRoute('app_spa');
    }
}
