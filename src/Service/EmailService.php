<?php

namespace App\Service;

use App\Entity\User;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

class EmailService
{
    public function __construct(
        private MailerInterface $mailer,
        private UrlGeneratorInterface $urlGenerator
    ) {}

    public function sendVerificationEmail(User $user): void
    {
        try {
            // Générer l'URL de vérification
            $verificationUrl = $this->urlGenerator->generate('api_auth_verify_email', [
                'token' => $user->getVerificationToken()
            ], UrlGeneratorInterface::ABSOLUTE_URL);

            $email = (new Email())
                ->from('noreply@places-discovery.com')
                ->to($user->getEmail())
                ->subject('Vérifiez votre email - Places Discovery')
                ->html($this->getVerificationEmailTemplate($user, $verificationUrl));

            $this->mailer->send($email);
            
        } catch (\Exception $e) {
            // Log en cas d'erreur pour le développement
            $verificationUrl = $this->urlGenerator->generate('api_auth_verify_email', [
                'token' => $user->getVerificationToken()
            ], UrlGeneratorInterface::ABSOLUTE_URL);
            
            error_log("Erreur envoi email pour {$user->getEmail()}: " . $e->getMessage());
            error_log("URL de vérification pour {$user->getEmail()}: {$verificationUrl}");
            
            // Relancer l'exception pour que le contrôleur puisse la gérer si besoin
            throw $e;
        }
    }

    public function sendWelcomeEmail(User $user): void
    {
        try {
            $email = (new Email())
                ->from('noreply@places-discovery.com')
                ->to($user->getEmail())
                ->subject('Bienvenue sur Places Discovery !')
                ->html($this->getWelcomeEmailTemplate($user));

            $this->mailer->send($email);
            
        } catch (\Exception $e) {
            error_log("Erreur envoi email de bienvenue pour {$user->getEmail()}: " . $e->getMessage());
            throw $e;
        }
    }

    private function getVerificationEmailTemplate(User $user, string $verificationUrl): string
    {
        return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='UTF-8'>
            <title>Vérification d'email - Places Discovery</title>
        </head>
        <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f8f9fa;'>
            <div style='max-width: 600px; margin: 40px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);'>
                <!-- Header -->
                <div style='background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;'>
                    <h1 style='color: white; margin: 0; font-size: 28px; font-weight: 600;'>
                        🌍 Places Discovery
                    </h1>
                    <p style='color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;'>
                        Vérification de votre compte
                    </p>
                </div>
                
                <!-- Content -->
                <div style='padding: 40px 30px;'>
                    <h2 style='color: #333; margin: 0 0 20px 0; font-size: 24px;'>
                        Bonjour {$user->getFirstName()} ! 👋
                    </h2>
                    
                    <p style='color: #666; line-height: 1.6; margin: 0 0 25px 0; font-size: 16px;'>
                        Merci de vous être inscrit sur <strong>Places Discovery</strong> ! 
                        Pour finaliser la création de votre compte, veuillez vérifier votre adresse email 
                        en cliquant sur le bouton ci-dessous :
                    </p>
                    
                    <!-- Button -->
                    <div style='text-align: center; margin: 35px 0;'>
                        <a href='{$verificationUrl}' 
                           style='display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                                  color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; 
                                  font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);'>
                            ✅ Vérifier mon email
                        </a>
                    </div>
                    
                    <p style='color: #999; font-size: 14px; line-height: 1.5; margin: 25px 0 0 0;'>
                        Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :<br>
                        <a href='{$verificationUrl}' style='color: #667eea; word-break: break-all;'>{$verificationUrl}</a>
                    </p>
                    
                    <p style='color: #999; font-size: 14px; margin: 25px 0 0 0;'>
                        Si vous n'avez pas créé de compte, ignorez simplement cet email.
                    </p>
                </div>
                
                <!-- Footer -->
                <div style='background: #f8f9fa; padding: 25px 30px; text-align: center; border-top: 1px solid #eee;'>
                    <p style='margin: 0; color: #999; font-size: 14px;'>
                        © 2024 Places Discovery - Découvrez le monde ensemble
                    </p>
                </div>
            </div>
        </body>
        </html>
        ";
    }

    private function getWelcomeEmailTemplate(User $user): string
    {
        return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='UTF-8'>
            <title>Bienvenue - Places Discovery</title>
        </head>
        <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f8f9fa;'>
            <div style='max-width: 600px; margin: 40px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);'>
                <!-- Header -->
                <div style='background: linear-gradient(135deg, #28a745, #20c997); padding: 40px 30px; text-align: center;'>
                    <h1 style='color: white; margin: 0; font-size: 28px; font-weight: 600;'>
                        🎉 Bienvenue !
                    </h1>
                    <p style='color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;'>
                        Votre compte est maintenant actif
                    </p>
                </div>
                
                <!-- Content -->
                <div style='padding: 40px 30px;'>
                    <h2 style='color: #333; margin: 0 0 20px 0; font-size: 24px;'>
                        Félicitations {$user->getFirstName()} ! ✨
                    </h2>
                    
                    <p style='color: #666; line-height: 1.6; margin: 0 0 25px 0; font-size: 16px;'>
                        Votre email a été vérifié avec succès ! Vous pouvez maintenant profiter 
                        pleinement de <strong>Places Discovery</strong> et découvrir des lieux incroyables.
                    </p>
                    
                    <!-- Button -->
                    <div style='text-align: center; margin: 35px 0;'>
                        <a href='http://localhost:8000/app' 
                           style='display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                                  color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; 
                                  font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);'>
                            🚀 Commencer l'exploration
                        </a>
                    </div>
                </div>
            </div>
        </body>
        </html>
        ";
    }
}