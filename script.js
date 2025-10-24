document.addEventListener('DOMContentLoaded', function() {
    
    const loaderWrapper = document.querySelector('.loader-wrapper');
    const loaderContent = document.querySelector('.loader-content');
    const logo = document.getElementById('animated-logo');
    
    // 1. INICIA O FADE IN DO CONTEÚDO DO LOADER (para que apareça suavemente)
    // Usamos o CSS para animar a entrada do loader-content (opacity de 0 para 1).
    loaderContent.style.opacity = 1;
    loaderContent.style.transform = 'translateY(0)';

    // Duração da animação da barra de carregamento (1.5s)
    const loaderAnimationDuration = 1500; 
    
    // O tempo que o JS espera (1.5s) para começar a remover o loader.
    const loaderDelay = loaderAnimationDuration; 
    
    // 2. FADE OUT DO LOADER E FADE IN DO CONTEÚDO PRINCIPAL
    setTimeout(() => {
        // INICIA O FADE OUT DO LOADER (a transição é suave e dura 1.5s no CSS)
        loaderWrapper.classList.add('hidden');
        
        // INICIA O FADE IN DO TÍTULO (ao mesmo tempo)
        logo.style.opacity = 1;
        logo.style.transform = 'translateY(0)';
        
    }, loaderDelay); 


    // 3. INTERAÇÃO DOS BOTÕES (Mantido)
    const primaryButton = document.querySelector('.cta-button.primary');
    const secondaryButton = document.querySelector('.cta-button.secondary');

    primaryButton.addEventListener('mouseover', function() {
        primaryButton.style.color = '#f1c40f'; 
    });
    primaryButton.addEventListener('mouseout', function() {
        primaryButton.style.color = 'white'; 
    });

    secondaryButton.addEventListener('mouseover', function() {
        secondaryButton.style.backgroundColor = '#2a5298'; 
        secondaryButton.style.color = 'white';
    });
    secondaryButton.addEventListener('mouseout', function() {
        secondaryButton.style.backgroundColor = 'white';
        secondaryButton.style.color = '#2a5298';
    });
});