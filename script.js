document.addEventListener('DOMContentLoaded', () => {

    // 1. GESTION DU BOUTON "ORDER NOW" & INTERACTIONS
    const orderBtn = document.querySelector('.btn-dark');
    if (orderBtn) {
        orderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Merci ! Votre commande a été prise en compte. Nous vous contacterons sous peu.');
        });
    }

    // 2. GESTION DU PANIER (INTERACTION BOUTONS PRODUITS)
    const cartButtons = document.querySelectorAll('.add-to-cart');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const dishName = this.closest('.dish-info').querySelector('h3').innerText;
            const dishPrice = this.closest('.dish-footer').querySelector('.price').innerText;
            
            // Animation visuelle (feedback utilisateur)
            this.style.backgroundColor = '#0f2a27';
            this.innerHTML = '<i class="fas fa-check"></i>';
            
            setTimeout(() => {
                this.style.backgroundColor = '#2c4a46';
                this.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            }, 1500);

            // Simulation ajout au panier
            console.log(`Produit ajouté au panier : ${dishName} - ${dishPrice}`);
            alert(`${dishName} (${dishPrice}) ajouté au panier !`);
        });
    });

    // 3. EFFET DE RÉVÉLATION (FADE IN) AU SCROLL
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Sélection des éléments à animer
    const animatedElements = document.querySelectorAll(
        '.feature-card, .dish-card, .dishes-content, .chef-content, .chef-image-wrapper'
    );

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // 4. ANIMATION DE RECHERCHE (PLACEHOLDER DYNAMIQUE)
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query.length > 0) {
                alert(`Recherche en cours pour : "${query}"...`);
                searchInput.value = '';
            } else {
                alert('Veuillez entrer un plat ou un ingrédient.');
                searchInput.focus();
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchBtn.click();
            }
        });
    }

    // 5. BONUS : GESTION DU BADGE "ORDER NOW" (FIXED HEADER SIMULATION)
    // (Pas de menu burger mobile complexe requis ici, mais on gère l'interactivité)
    console.log('Site web Fresh & Healthy chargé avec succès !');
});