const Encore = require('@symfony/webpack-encore');

// Vider le répertoire de sortie avant chaque build
if (!Encore.isRuntimeEnvironmentConfigured()) {
    Encore.configureRuntimeEnvironment(process.env.NODE_ENV || 'dev');
}

Encore
    // Répertoire où seront stockés les fichiers compilés
    .setOutputPath('public/build/')
    // Chemin public utilisé par le serveur web pour accéder au répertoire de sortie
    .setPublicPath('/build')
    
    // Point d'entrée principal de l'application React
    .addEntry('app', './assets/app.jsx')
    
    // Active React
    .enableReactPreset()
    
    // Optimisations
    .enableSingleRuntimeChunk()
    .enableSourceMaps(!Encore.isProduction())
    .cleanupOutputBeforeBuild()
    .enableBuildNotifications()
    
    // Active le support des fichiers CSS/SCSS
    .enableSassLoader()
    
    // Active le support des images
    .configureImageRule({
        type: 'asset',
    })
;

module.exports = Encore.getWebpackConfig();