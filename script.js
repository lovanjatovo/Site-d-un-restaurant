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