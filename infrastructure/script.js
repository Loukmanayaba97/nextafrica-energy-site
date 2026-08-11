/* ============================================================================
   NEXTAFRICA ENERGY INFRASTRUCTURE™ — SCRIPT PARTAGÉ (script.js)
   ----------------------------------------------------------------------------
   Ce fichier est chargé en bas de chaque page (juste avant </body>).
   Il ne fait QUE de l'interactivité front-end : aucune donnée n'est envoyée
   à un serveur (ce site est 100% statique). Chaque fonctionnalité est
   isolée et commentée séparément ci-dessous :

     1. Année automatique dans le pied de page
     2. Header qui devient opaque au scroll
     3. Barre de progression de lecture (en haut de l'écran)
     4. Menu mobile (burger)
     5. Lien de navigation actif selon la page courante
     6. Apparition progressive des blocs au scroll ("reveal")
     7. Formulaire de contact (validation + message de confirmation)
============================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------
     ACCÈS À LA PLATEFORME SERVICES
     Services est disponible : on active son entrée dans les sélecteurs
     desktop et mobile des autres plateformes.
  -------------------------------------------------------------------- */
  document.querySelectorAll('.site-switch-item, .mobile-sublinks a').forEach(item => {
    if (!item.textContent.includes('Services')) return;
    const servicesUrl = '../services/index.html';

    if (item.matches('a')) {
      item.href = servicesUrl;
      item.textContent = 'Services™';
      item.style.opacity = '';
      item.classList.remove('disabled');
      return;
    }

    const link = document.createElement('a');
    link.href = servicesUrl;
    link.className = 'site-switch-item';
    link.style.textDecoration = 'none';
    link.innerHTML = item.querySelector('div')?.outerHTML || '<div><p class="name">Services™</p></div>';
    item.replaceWith(link);
  });

  /* --------------------------------------------------------------------
     1. ANNÉE AUTOMATIQUE DANS LE PIED DE PAGE
     On repère tous les éléments marqués data-year (il y en a un dans le
     footer de chaque page) et on y insère l'année en cours, pour ne
     jamais avoir à la mettre à jour manuellement chaque 1er janvier.
  -------------------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });


  /* --------------------------------------------------------------------
     2. HEADER QUI DEVIENT OPAQUE AU SCROLL
     En haut de la page, le header est transparent pour se fondre dans
     la photo du hero. Dès que l'utilisateur défile de plus de 24px,
     on ajoute la classe .scrolled (définie dans style.css) qui rend
     le fond sombre + flouté, pour rester lisible sur n'importe quel
     contenu situé derrière.
  -------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const updateHeaderState = () => {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  updateHeaderState();                                  // état initial
  window.addEventListener('scroll', updateHeaderState, { passive:true });


  /* --------------------------------------------------------------------
     3. BARRE DE PROGRESSION DE LECTURE
     Une fine barre colorée (aux 3 couleurs de la marque) se remplit de
     gauche à droite au fur et à mesure que l'utilisateur avance dans
     la page. Calcul : (scroll actuel) / (hauteur totale scrollable).
  -------------------------------------------------------------------- */
  const progressBar = document.getElementById('scroll-progress');
  const updateScrollProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = percent + '%';
  };
  updateScrollProgress();
  window.addEventListener('scroll', updateScrollProgress, { passive:true });
  window.addEventListener('resize', updateScrollProgress);


  /* --------------------------------------------------------------------
     4. MENU MOBILE (BURGER)
     Sur petit écran, la navigation principale est cachée (voir CSS) et
     remplacée par un bouton "burger". Au clic, on affiche un panneau
     plein écran (#mobile-menu) et on bloque le scroll de la page en
     arrière-plan pour éviter un double scroll gênant.
  -------------------------------------------------------------------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu){
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Refermer automatiquement le menu quand on clique sur un lien
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }


  /* --------------------------------------------------------------------
     5. LIEN DE NAVIGATION ACTIF
     On compare le nom du fichier HTML actuel (ex: "groupe.html") à
     l'attribut href de chaque lien marqué data-nav, et on ajoute la
     classe .active à celui qui correspond — ce qui affiche le
     soulignement orange dans le menu.
  -------------------------------------------------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  /* --------------------------------------------------------------------
     6. APPARITION PROGRESSIVE AU SCROLL ("reveal")
     Tous les éléments marqués .reveal démarrent invisibles (voir CSS).
     On utilise un IntersectionObserver, une API native du navigateur
     qui détecte quand un élément entre dans la zone visible de l'écran,
     sans avoir à recalculer les positions à chaque scroll (bien plus
     performant qu'une écoute classique de l'évènement "scroll").
  -------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('in');   // déclenche l'animation CSS
          observer.unobserve(entry.target);   // on ne l'observe plus après
        }
      });
    }, {
      threshold: 0.12,                 // se déclenche dès 12% visible
      rootMargin: '0px 0px -40px 0px'  // légère marge pour anticiper
    });

    revealEls.forEach((el, index) => {
      // Petit décalage croissant entre chaque élément d'une même section,
      // pour un effet "cascade" plus élégant qu'une apparition simultanée.
      el.style.transitionDelay = Math.min(index * 40, 240) + 'ms';
      observer.observe(el);
    });
  } else {
    // Navigateur trop ancien : on affiche tout directement, sans animation.
    revealEls.forEach(el => el.classList.add('in'));
  }


  /* --------------------------------------------------------------------
     7. FORMULAIRE DE CONTACT
     Ce site étant 100% statique (pas de serveur), le formulaire ne peut
     pas réellement envoyer d'email. On simule donc une validation
     complète côté navigateur : chaque champ obligatoire est vérifié,
     les erreurs sont affichées sous les champs concernés, et un message
     de confirmation apparaît si tout est valide.
     → Pour un vrai envoi, il faudra relier ce formulaire à un service
       (ex: Formspree, Netlify Forms, ou une API interne).
  -------------------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  if (form){
    form.addEventListener('submit', (event) => {
      event.preventDefault(); // on empêche le rechargement de la page

      let isFormValid = true;

      form.querySelectorAll('[required]').forEach(field => {
        const wrapper = field.closest('.form-field');
        const isEmailField = field.type === 'email';
        const isFieldValid = isEmailField
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value) // format email simple
          : field.value.trim().length > 0;                 // champ non vide

        if (wrapper) wrapper.classList.toggle('invalid', !isFieldValid);
        if (!isFieldValid) isFormValid = false;
      });

      const statusEl = document.getElementById('form-status');
      if (isFormValid){
        statusEl.textContent = 'Merci. Votre message a bien été transmis à l\'équipe NextAfrica ENERGY.';
        statusEl.style.color = 'var(--emerald-dark)';
        form.reset();
      } else {
        statusEl.textContent = 'Merci de compléter les champs obligatoires.';
        statusEl.style.color = '#C0392B';
      }
    });
  }

  /* --------------------------------------------------------------------
     8. MÉGA-MENU (desktop) — ouverture au survol avec léger délai anti-
     -déclenchement accidentel, + support clavier/clic pour l'accessibilité.
  -------------------------------------------------------------------- */
  document.querySelectorAll('.nav-item.has-mega').forEach(item => {
    let closeTimer = null;
    const open = () => { clearTimeout(closeTimer); document.querySelectorAll('.nav-item.open').forEach(o=>{ if(o!==item) o.classList.remove('open'); }); item.classList.add('open'); };
    const scheduleClose = () => { closeTimer = setTimeout(()=>item.classList.remove('open'), 150); };
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', scheduleClose);
    const trigger = item.querySelector('a');
    if (trigger){
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth >= 1080){ e.preventDefault(); item.classList.toggle('open'); }
      });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.nav-item.open').forEach(o=>o.classList.remove('open'));
  });

  /* --------------------------------------------------------------------
     9. SÉLECTEUR INTER-SITES — "Domaines d'activité"
     Ouverture/fermeture au clic, fermeture si clic en dehors du composant.
  -------------------------------------------------------------------- */
  const siteSwitch = document.getElementById('site-switch');
  if (siteSwitch){
    const btn = siteSwitch.querySelector('.site-switch-btn');
    btn.addEventListener('click', (e) => { e.stopPropagation(); siteSwitch.classList.toggle('open'); });
    document.addEventListener('click', (e) => { if (!siteSwitch.contains(e.target)) siteSwitch.classList.remove('open'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') siteSwitch.classList.remove('open'); });
  }

  /* --------------------------------------------------------------------
     10. ACCORDÉON MOBILE — remplace le méga-menu flottant sur petit écran
  -------------------------------------------------------------------- */
  document.querySelectorAll('.mobile-nav-item .mobile-nav-head').forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.mobile-nav-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.mobile-nav-item.open').forEach(o=>o.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

});
