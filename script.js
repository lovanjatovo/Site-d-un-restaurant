// Section vers laquelle on défile (change ce sélecteur si besoin) :
//   '.templates' -> les cartes de recettes (Milkshakes, Matcha...)
//   '#acceuil1'     -> toute la section, en commençant par le formulaire
const CIBLE = '.templates';

const boutonManger = document.querySelector('#manger');
const cible = document.querySelector(CIBLE);

if (boutonManger && cible) {
    boutonManger.addEventListener('click', () => {
        // Respecte le réglage "réduire les animations" de l'appareil
        const reduireAnimation = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        cible.scrollIntoView({
            behavior: reduireAnimation ? 'auto' : 'smooth',
            block: 'start'
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {

    // Chaque catégorie (section) a son propre bouton et sa propre liste
    document.querySelectorAll('.templates section').forEach((categorie) => {
        const menuPlus = categorie.querySelector('span');
        const roll = categorie.querySelector('.rollButton');

        if (!roll || !menuPlus) return;

        roll.addEventListener('click', () => {
            menuPlus.classList.toggle('active');

            const isOpened = menuPlus.classList.contains('active');

            roll.classList.toggle('fa-arrow-down', !isOpened);
            roll.classList.toggle('fa-arrow-up', isOpened);
            roll.classList.toggle('up', isOpened);

            if (!isOpened) {
                roll.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
});

/* =====================================================================
   AMÉLIORATIONS — navigation fluide & finitions
   (tout ce qui est au-dessus est ton code d'origine, inchangé)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const reduireAnimation = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const comportement = reduireAnimation ? 'auto' : 'smooth';

    /* ---------- 1. En-tête : change d'apparence dès qu'on défile ---------- */
    const header = document.querySelector('header');

    /* ---------- 2. Bouton "retour en haut" ---------- */
    const retourHaut = document.createElement('button');
    retourHaut.className = 'retour-haut';
    retourHaut.type = 'button';
    retourHaut.setAttribute('aria-label', 'Retour en haut de la page');
    retourHaut.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(retourHaut);

    retourHaut.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: comportement });
    });

    let enAttente = false;
    const majScroll = () => {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 60);
        retourHaut.classList.toggle('visible', y > 500);
        enAttente = false;
    };

    window.addEventListener('scroll', () => {
        if (!enAttente) {
            enAttente = true;
            requestAnimationFrame(majScroll); // un seul calcul par image : défilement fluide
        }
    }, { passive: true });
    majScroll();

    /* ---------- 3. Clic sur "Acceuil" : retour en douceur en haut ---------- */
    const lienAccueil = document.querySelector('header nav a');
    if (lienAccueil) {
        lienAccueil.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: comportement });
        });
    }

    /* ---------- 4. Boutons flèche accessibles au clavier ---------- */
    document.querySelectorAll('.templates section').forEach((categorie) => {
        const menuPlus = categorie.querySelector('span');
        const roll = categorie.querySelector('.rollButton');
        if (!roll || !menuPlus) return;

        roll.setAttribute('role', 'button');
        roll.setAttribute('tabindex', '0');
        roll.setAttribute('aria-label', 'Afficher ou masquer les autres recettes');
        roll.setAttribute('aria-expanded', 'false');

        // s'exécute après le code d'origine : la classe "active" est déjà à jour
        roll.addEventListener('click', () => {
            roll.setAttribute('aria-expanded', String(menuPlus.classList.contains('active')));
        });

        roll.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                roll.click();
            }
        });
    });

    /* ---------- 5. Formulaire de livraison : retour visuel ---------- */
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);

    let minuteur;
    const afficherMessage = (texte, erreur = false) => {
        toast.textContent = texte;
        toast.classList.toggle('erreur', erreur);
        toast.classList.add('visible');
        clearTimeout(minuteur);
        minuteur = setTimeout(() => toast.classList.remove('visible'), 3500);
    };

    const formulaire = document.querySelector('.livraison form');
    if (formulaire) {
        formulaire.addEventListener('submit', (e) => {
            e.preventDefault();

            const domicile = formulaire.querySelector('#domicile');
            const contact = formulaire.querySelector('input[type="tel"]');

            if (!domicile.value.trim() || !contact.value.trim()) {
                afficherMessage('Indiquez votre domicile et votre contact pour être livré.', true);
                (domicile.value.trim() ? contact : domicile).focus();
                return;
            }

            afficherMessage('Commande envoyée, nous vous livrons bientôt !');
            formulaire.reset();
        });
    }
});