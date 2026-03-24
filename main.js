// ============================================================
// MAIN.JS — Logique du site (navigation, quiz, memory, animations)
// ============================================================
// Ce fichier gère toute la logique. Ne modifiez que content.js
// pour changer le contenu du site.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const C = SITE_CONTENT;

  // ──────────────────────────────────────────────
  // PRELOADER
  // ──────────────────────────────────────────────
  const preloader = document.getElementById('preloader');
  const loaderBar = document.getElementById('loader-bar');
  
  if (preloader && loaderBar) {
    let loadProgress = 0;
    
    // Simuler un chargement visuel (de 0 à 90%)
    const loadInterval = setInterval(() => {
      loadProgress += Math.random() * 15;
      if (loadProgress >= 90) {
        loadProgress = 90;
        clearInterval(loadInterval);
      }
      loaderBar.style.width = loadProgress + '%';
    }, 100);

    // Terminer le chargement, atteindre 100% et disparaître
    const finishLoading = () => {
      clearInterval(loadInterval);
      loaderBar.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 600); // Nettoyage DOM
      }, 400); // Petite pause une fois à 100%
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading);
      setTimeout(finishLoading, 3000); // Sécurité (max 3 secondes)
    }
  }

  // ──────────────────────────────────────────────
  // INITIALISATION SUPABASE & STORAGE
  // ──────────────────────────────────────────────
  window.ecoSessionId = localStorage.getItem('eco_session_id');
  if (!window.ecoSessionId) {
    window.ecoSessionId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('eco_session_id', window.ecoSessionId);
  }

  if (C.supabase && C.supabase.url && C.supabase.key && window.supabase) {
    window.supabaseClient = window.supabase.createClient(C.supabase.url, C.supabase.key);
    console.log("🟢 Supabase connecté !");
    
    // Charger les notes cloud existantes
    const loadNotes = async () => {
      const { data, error } = await window.supabaseClient
        .from('user_notes')
        .select('*')
        .eq('session_id', window.ecoSessionId)
        .single();
      
      if (data && data.content) {
        const textarea = document.getElementById('mes-gestes-textarea');
        if (textarea) textarea.value = data.content;
      }
    };
    loadNotes();
  } else {
    // Fallback : charger les notes locales
    const localNotes = localStorage.getItem('eco_notes_locales');
    const textarea = document.getElementById('mes-gestes-textarea');
    if (localNotes && textarea) textarea.value = localNotes;
  }

  // ──────────────────────────────────────────────
  // NAVIGATION
  // ──────────────────────────────────────────────
  const navLinks = document.getElementById('nav-links');
  const navToggle = document.getElementById('nav-toggle');
  const pages = document.querySelectorAll('.page');

  // Build nav links from content.js
  C.navigation.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = item.label;
    a.dataset.page = item.id;
    if (item.id === 'accueil') a.classList.add('active');
    li.appendChild(a);
    navLinks.appendChild(li);
  });

  // Bouton Quitter
  const quitLi = document.createElement('li');
  const quitBtn = document.createElement('a');
  quitBtn.href = '#';
  quitBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Quitter';
  quitBtn.className = 'nav-quit-btn';
  
  const quitModal = document.getElementById('quit-modal');
  const btnCancelQuit = document.getElementById('btn-cancel-quit');
  const btnConfirmQuit = document.getElementById('btn-confirm-quit');

  quitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if(quitModal) quitModal.hidden = false;
  });

  if(btnCancelQuit) {
    btnCancelQuit.addEventListener('click', () => {
      quitModal.hidden = true;
    });
  }

  if(btnConfirmQuit) {
    btnConfirmQuit.addEventListener('click', () => {
      window.close(); 
      document.body.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; background:var(--bg); color:var(--text); text-align:center; font-family: 'Outfit', sans-serif;">
          <h1 style="color:var(--primary-dark); font-size:2.5rem; margin-bottom:1rem;">À bientôt ! 🌿</h1>
          <p style="font-size:1.2rem;">Merci pour votre engagement écologique.</p>
          <p style="color:var(--text-light); margin-top:2rem; font-size:1rem; opacity:0.8;">Vous pouvez maintenant fermer cet onglet en toute sécurité.</p>
        </div>
      `;
    });
  }

  quitLi.appendChild(quitBtn);
  navLinks.appendChild(quitLi);

  function navigateTo(pageId, isPopState = false) {
    pages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) {
      target.classList.add('active');
      target.style.animation = 'none';
      target.offsetHeight; // reflow
      target.style.animation = '';

      // Mise à jour de l'historique si ce n'est pas un retour arrière
      if (!isPopState) {
        window.history.pushState({ pageId }, "", "#" + pageId);
      }
    }
    // Update nav active state
    navLinks.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.dataset.page === pageId);
    });
    // Close mobile menu
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    // Reset defi success message when leaving
    if (pageId !== 'defi') {
      const defiSuccess = document.getElementById('defi-success');
      if (defiSuccess) defiSuccess.hidden = true;
    }
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Trigger fade-in animations
    setTimeout(() => observeFadeIns(), 100);
  }

  // Gestion du bouton "Précédent" du navigateur
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.pageId) {
      navigateTo(e.state.pageId, true);
    } else {
      // Retour par défaut à l'accueil si pas d'état (ex: premier chargement)
      navigateTo('accueil', true);
    }
  });

  // État initial pour le premier chargement
  window.history.replaceState({ pageId: 'accueil' }, "", "#accueil");

  // Nav click handlers
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      e.preventDefault();
      navigateTo(e.target.dataset.page);
    }
  });

  // Logo click
  document.getElementById('nav-logo-link').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('accueil');
  });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 20);
  });

  // All data-page buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (btn) {
      e.preventDefault();
      navigateTo(btn.dataset.page);
    }
  });

  // ──────────────────────────────────────────────
  // PAGE D'ACCUEIL
  // ──────────────────────────────────────────────
  // Hero Particles & Scroll
  const heroParticles = document.getElementById('hero-particles');
  if (heroParticles) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 10 + 10) + 's';
      p.style.animationDelay = (Math.random() * 5) + 's';
      heroParticles.appendChild(p);
    }
  }

  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      navigateTo('ecogestes');
    });
  }
  document.getElementById('hero-titre').textContent = C.accueil.titre;
  document.getElementById('hero-soustitre').textContent = C.accueil.sousTitre;
  document.getElementById('btn-ecogestes').textContent = C.accueil.boutonEcogestes;
  document.getElementById('btn-jeux').textContent = C.accueil.boutonJeux;

  // Hero media
  const heroMedia = document.getElementById('hero-media');
  if (C.accueil.heroType === 'video') {
    heroMedia.innerHTML = `<video autoplay muted loop playsinline><source src="${C.accueil.heroImage}" type="video/mp4"></video>`;
  } else {
    heroMedia.innerHTML = `<img src="${C.accueil.heroImage}" alt="Écogestes au quotidien" loading="eager">`;
  }

  // Explanation
  const heroExplanation = document.getElementById('hero-explanation');
  C.accueil.explication.forEach(text => {
    const p = document.createElement('p');
    p.textContent = text;
    heroExplanation.appendChild(p);
  });

  // ──────────────────────────────────────────────
  // PAGE ÉCOGESTES
  // ──────────────────────────────────────────────
  document.getElementById('ecogestes-titre').textContent = C.ecogestes.titre;
  document.getElementById('ecogestes-soustitre').textContent = C.ecogestes.sousTitre;
  document.getElementById('btn-defi-link').textContent = C.ecogestes.boutonDefi;

  const categoriesContainer = document.getElementById('ecogestes-categories');
  C.ecogestes.categories.forEach(cat => {
    const section = document.createElement('div');
    section.className = 'category-section fade-in';

    const title = document.createElement('h3');
    title.className = 'category-title';
    title.textContent = cat.nom;
    section.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'cards-grid';

    cat.gestes.forEach(geste => {
      const wrapper = document.createElement('div');
      wrapper.className = 'eco-card-wrapper';

      const inner = document.createElement('div');
      inner.className = 'eco-card-inner';

      // Front face
      const front = document.createElement('div');
      front.className = 'eco-card-front';
      front.innerHTML = `
        <span class="eco-card-icon">${geste.icone}</span>
        <h4>${geste.titre}</h4>
        <p>${geste.description}</p>
        <span class="eco-card-flip-hint">🔄 Clique pour en savoir plus</span>
      `;

      // Back face
      const back = document.createElement('div');
      back.className = 'eco-card-back';
      back.innerHTML = `
        <div class="eco-card-back-title">${geste.icone} ${geste.titre}</div>
        <p class="eco-card-back-text">${geste.explication || geste.description}</p>
        <span class="eco-card-back-hint">🔄 Clique pour revenir</span>
      `;

      inner.appendChild(front);
      inner.appendChild(back);
      wrapper.appendChild(inner);

      // Click to flip
      wrapper.addEventListener('click', () => {
        wrapper.classList.toggle('flipped');
      });

      grid.appendChild(wrapper);
    });

    section.appendChild(grid);
    categoriesContainer.appendChild(section);
  });

  // ──────────────────────────────────────────────
  // PAGE DÉFI DU JOUR
  // ──────────────────────────────────────────────
  document.getElementById('defi-titre').textContent = C.defi.titre;
  document.getElementById('defi-soustitre').textContent = C.defi.sousTitre;
  document.getElementById('defi-message-reussite').textContent = C.defi.messageReussite;

  const btnRelever = document.getElementById('btn-relever-defi');
  const btnSuivant = document.getElementById('btn-defi-suivant');
  const defiMedia = document.getElementById('defi-media');
  let currentDefiIndex = 0;

  btnSuivant.textContent = C.defi.boutonSuivant;

  function loadDefi(index) {
    const defi = C.defi.defis[index];
    document.getElementById('defi-texte').textContent = defi.texte;
    document.getElementById('defi-compteur').textContent = defi.compteur;

    // Media
    if (defi.mediaType === 'video') {
      defiMedia.innerHTML = `<video controls playsinline><source src="${defi.image}" type="video/mp4"></video>`;
    } else {
      defiMedia.innerHTML = `<img src="${defi.image}" alt="Illustration du défi" loading="lazy">`;
    }

    // Reset button state
    btnRelever.classList.remove('completed');
    btnRelever.textContent = C.defi.boutonRelever;
    btnRelever.disabled = false;
    document.getElementById('defi-success').hidden = true;
    btnSuivant.hidden = true;
  }

  // Initial load
  loadDefi(currentDefiIndex);

  // "Je relève le défi" click
  btnRelever.addEventListener('click', () => {
    btnRelever.classList.add('completed');
    btnRelever.textContent = '✓ ' + C.defi.boutonRelever;
    btnRelever.disabled = true;
    document.getElementById('defi-success').hidden = false;
    // Show "Défi suivant" button
    btnSuivant.hidden = false;
  });

  // "Défi suivant" click
  btnSuivant.addEventListener('click', () => {
    currentDefiIndex = (currentDefiIndex + 1) % C.defi.defis.length;
    loadDefi(currentDefiIndex);
  });

  // ──────────────────────────────────────────────
  // PAGE JEUX — QUIZ
  // ──────────────────────────────────────────────
  document.getElementById('jeux-titre').textContent = C.jeux.titre;
  document.getElementById('quiz-titre').textContent = C.jeux.quiz.titre;
  document.getElementById('quiz-soustitre').textContent = C.jeux.quiz.sousTitre;
  document.getElementById('quiz-restart').textContent = C.jeux.quiz.boutonRecommencer;

  const quizContainer = document.getElementById('quiz-container');
  const quizData = C.jeux.quiz;
  let quizScore = 0;
  let quizAnswered = 0;

  function buildQuiz() {
    quizContainer.innerHTML = '';
    quizScore = 0;
    quizAnswered = 0;
    document.getElementById('quiz-result').hidden = true;

    quizData.questions.forEach((q, qi) => {
      const div = document.createElement('div');
      div.className = 'quiz-question';
      div.innerHTML = `
        <p class="quiz-question-text">
          <span class="quiz-question-number">${qi + 1}</span>
          ${q.question}
        </p>
        <div class="quiz-answers" id="quiz-answers-${qi}"></div>
        <div class="quiz-feedback" id="quiz-feedback-${qi}" hidden></div>
      `;
      quizContainer.appendChild(div);

      const answersDiv = div.querySelector(`#quiz-answers-${qi}`);
      q.reponses.forEach((rep, ri) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-answer';
        btn.textContent = rep;
        btn.addEventListener('click', () => handleQuizAnswer(qi, ri, btn));
        answersDiv.appendChild(btn);
      });
    });
  }

  function handleQuizAnswer(questionIndex, answerIndex, button) {
    const q = quizData.questions[questionIndex];
    const feedback = document.getElementById(`quiz-feedback-${questionIndex}`);
    const answersDiv = document.getElementById(`quiz-answers-${questionIndex}`);
    const allBtns = answersDiv.querySelectorAll('.btn-answer');

    if (button.classList.contains('correct') || button.classList.contains('wrong')) return;

    if (answerIndex === q.correcte) {
      button.classList.add('correct');
      feedback.textContent = '✨ ' + quizData.messageBravo;
      feedback.className = 'quiz-feedback bravo';
      feedback.hidden = false;
      quizScore++;
      quizAnswered++;
      // Disable all buttons for this question
      allBtns.forEach(b => b.disabled = true);
      checkQuizComplete();
    } else {
      button.classList.add('wrong');
      feedback.textContent = quizData.messageEssaie;
      feedback.className = 'quiz-feedback essaie';
      feedback.hidden = false;
      // Remove wrong styling after 1.5s
      setTimeout(() => {
        button.classList.remove('wrong');
        feedback.hidden = true;
      }, 1500);
    }
  }

  function checkQuizComplete() {
    if (quizAnswered === quizData.questions.length) {
      setTimeout(() => {
        const resultDiv = document.getElementById('quiz-result');
        document.getElementById('quiz-score-text').textContent =
          quizData.messageResultat(quizScore, quizData.questions.length);
        resultDiv.hidden = false;
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 800);
    }
  }

  document.getElementById('quiz-restart').addEventListener('click', buildQuiz);
  buildQuiz();

  // ──────────────────────────────────────────────
  // PAGE JEUX — TRI SÉLECTIF
  // ──────────────────────────────────────────────
  document.getElementById('tri-titre').textContent = C.jeux.tri.titre;
  document.getElementById('tri-soustitre').textContent = C.jeux.tri.sousTitre;
  document.getElementById('tri-restart').textContent = C.jeux.tri.boutonRecommencer;

  const triBinsContainer = document.getElementById('tri-bins');
  const triItemIcon = document.getElementById('tri-item-icon');
  const triItemName = document.getElementById('tri-item-name');
  const triFeedback = document.getElementById('tri-feedback');
  const triDisplay = document.getElementById('tri-item-display');
  
  let triScore = 0;
  let currentTriIndex = 0;
  let shuffledTriItems = [];
  let triLocked = false;

  // Build the bins
  C.jeux.tri.poubelles.forEach(bin => {
    const btn = document.createElement('button');
    btn.className = 'tri-bin-btn';
    btn.innerHTML = `
      <span class="tri-bin-icon">${bin.icone}</span>
      <span class="tri-bin-name">${bin.nom}</span>
    `;
    btn.style.boxShadow = `0 4px 0 ${bin.couleur}`;
    btn.addEventListener('click', () => handleTriSort(bin.id, btn, bin.couleur));
    triBinsContainer.appendChild(btn);
  });

  function buildTri() {
    triScore = 0;
    currentTriIndex = 0;
    triLocked = false;
    document.getElementById('tri-result').hidden = true;
    
    // Shuffle items
    shuffledTriItems = shuffleArray([...C.jeux.tri.objets]);
    
    showNextTriItem();
  }

  function showNextTriItem() {
    if (currentTriIndex >= shuffledTriItems.length) {
      // Game over
      setTimeout(() => {
        const resultDiv = document.getElementById('tri-result');
        document.getElementById('tri-score-text').textContent = 
          C.jeux.tri.messageResultat(triScore, shuffledTriItems.length);
        resultDiv.hidden = false;
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
      return;
    }

    const item = shuffledTriItems[currentTriIndex];
    triItemIcon.textContent = item.icone;
    triItemName.textContent = item.nom;
    triFeedback.hidden = true;
    triDisplay.style.borderColor = 'var(--primary-light)';
    triDisplay.style.background = 'rgba(255,255,255,0.8)';
    triItemIcon.style.animation = 'none';
    triItemIcon.offsetHeight; // reflow
    triItemIcon.style.animation = 'bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    triLocked = false;
  }

  function handleTriSort(binId, btn, color) {
    if (triLocked) return;
    triLocked = true;

    const item = shuffledTriItems[currentTriIndex];
    const isCorrect = (item.cible === binId);

    if (isCorrect) {
      triScore++;
      triFeedback.textContent = '✅ ' + C.jeux.tri.messageBravo;
      triFeedback.style.color = '#27ae60';
      triDisplay.style.borderColor = '#27ae60';
      triDisplay.style.background = 'rgba(39, 174, 96, 0.1)';
    } else {
      triFeedback.textContent = '❌ ' + C.jeux.tri.messageEssaie;
      triFeedback.style.color = '#e74c3c';
      triDisplay.style.borderColor = '#e74c3c';
      triDisplay.style.background = 'rgba(231, 76, 60, 0.1)';
      triItemIcon.style.animation = 'shake 0.5s ease';
    }

    triFeedback.hidden = false;

    // Highlight button
    const oldTransform = btn.style.transform;
    btn.style.transform = 'scale(0.95)';
    btn.style.background = color;
    btn.style.color = '#fff';
    
    setTimeout(() => {
      btn.style.transform = oldTransform;
      btn.style.background = 'var(--bg-card)';
      btn.style.color = 'var(--text)';
      currentTriIndex++;
      showNextTriItem();
    }, 1200);
  }

  document.getElementById('tri-restart').addEventListener('click', buildTri);
  buildTri();

  // ──────────────────────────────────────────────
  // PAGE JEUX — MEMORY
  // ──────────────────────────────────────────────
  document.getElementById('memory-titre').textContent = C.jeux.memory.titre;
  document.getElementById('memory-soustitre').textContent = C.jeux.memory.sousTitre;
  document.getElementById('memory-restart').textContent = C.jeux.memory.boutonRecommencer;

  const memoryGrid = document.getElementById('memory-grid');
  let memoryCards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let memoryLocked = false;

  function buildMemory() {
    memoryGrid.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    memoryLocked = false;
    document.getElementById('memory-result').hidden = true;

    // Create card data: each pair has icon card + text card
    const pairsData = C.jeux.memory.paires;
    memoryCards = [];
    pairsData.forEach((pair, i) => {
      memoryCards.push({ type: 'icon', content: pair.icone, pairId: i });
      memoryCards.push({ type: 'text', content: pair.texte, pairId: i });
    });

    // Shuffle
    memoryCards = shuffleArray(memoryCards);

    memoryCards.forEach((cardData, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.index = index;
      card.dataset.pairId = cardData.pairId;

      const inner = document.createElement('div');
      inner.className = 'memory-card-inner';

      const front = document.createElement('div');
      front.className = 'memory-card-front';

      const back = document.createElement('div');
      back.className = 'memory-card-back';
      if (cardData.type === 'icon') {
        back.innerHTML = `<span class="memory-emoji">${cardData.content}</span>`;
      } else {
        back.textContent = cardData.content;
      }

      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);

      card.addEventListener('click', () => handleMemoryClick(card));
      memoryGrid.appendChild(card);
    });
  }

  function handleMemoryClick(card) {
    if (memoryLocked) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      memoryLocked = true;
      const [card1, card2] = flippedCards;

      if (card1.dataset.pairId === card2.dataset.pairId) {
        // Match!
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        memoryLocked = false;

        if (matchedPairs === C.jeux.memory.paires.length) {
          setTimeout(() => {
            const resultDiv = document.getElementById('memory-result');
            document.getElementById('memory-victory-text').textContent = C.jeux.memory.messageVictoire;
            resultDiv.hidden = false;
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 600);
        }
      } else {
        // No match — flip back
        setTimeout(() => {
          card1.classList.remove('flipped');
          card2.classList.remove('flipped');
          flippedCards = [];
          memoryLocked = false;
        }, 1200);
      }
    }
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  document.getElementById('memory-restart').addEventListener('click', buildMemory);
  buildMemory();

  // ──────────────────────────────────────────────
  // PAGE RESSOURCES
  // ──────────────────────────────────────────────
  document.getElementById('ressources-titre').textContent = C.ressources.titre;
  document.getElementById('ressources-soustitre').textContent = C.ressources.sousTitre;
  document.getElementById('ressources-label-h3').textContent = C.ressources.labelTextarea;
  document.getElementById('mes-gestes-textarea').placeholder = C.ressources.placeholderTextarea;
  document.getElementById('btn-enregistrer').textContent = C.ressources.boutonEnregistrer;
  document.getElementById('btn-partager').textContent = C.ressources.boutonPartager;
  document.getElementById('galerie-titre').textContent = C.ressources.galerieTitre;

  // FEATURE : Bilan d'impact express
  document.getElementById('bilan-titre').textContent = C.ressources.bilan.titre;
  document.getElementById('bilan-soustitre').textContent = C.ressources.bilan.sousTitre;

  const checklistBilan = document.getElementById('bilan-checklist');
  const progBar = document.getElementById('bilan-progress-bar');
  const txtR = document.getElementById('bilan-resultat');
  
  let scoreBilan = 0;
  const totalG = C.ressources.bilan.gestes.length;

  function updateBilanUI() {
    const pct = (scoreBilan / totalG) * 100;
    progBar.style.width = pct + '%';
    
    let currentLvl = C.ressources.bilan.niveaux[C.ressources.bilan.niveaux.length - 1];
    for (let niv of C.ressources.bilan.niveaux) {
      if (scoreBilan <= niv.max) {
        currentLvl = niv;
        break;
      }
    }
    
    if (scoreBilan === 0) {
      txtR.textContent = "Coche tes gestes pour évaluer ton impact !";
      txtR.style.color = "var(--text-light)";
      progBar.style.background = "var(--glass-border)";
    } else {
      txtR.textContent = currentLvl.texte;
      txtR.style.color = currentLvl.couleur;
      progBar.style.background = currentLvl.couleur;
      txtR.style.animation = 'none';
      txtR.offsetHeight;
      txtR.style.animation = 'bounceIn 0.5s ease';
    }
  }

  C.ressources.bilan.gestes.forEach(geste => {
    const item = document.createElement('div');
    item.className = 'bilan-item';
    item.innerHTML = `
      <div class="bilan-checkbox"><i class="fa-solid fa-check"></i></div>
      <div class="bilan-text">${geste}</div>
    `;
    item.addEventListener('click', () => {
      const isChecked = item.classList.toggle('checked');
      if (isChecked) {
        scoreBilan++;
      } else {
        scoreBilan--;
      }
      updateBilanUI();
    });
    checklistBilan.appendChild(item);
  });
  updateBilanUI();

  // Bouton "Voir mes ressources" et Liste
  document.getElementById('btn-voir-ressources').textContent = C.ressources.boutonVoirRessources;
  const listContainer = document.getElementById('ressources-list');
  
  C.ressources.liensUtiles.forEach(lien => {
    const a = document.createElement('a');
    a.href = lien.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "ressource-link-card";
    a.innerHTML = `
      <div class="ressource-link-info">
        <h4>${lien.nom}</h4>
        <p>${lien.description}</p>
      </div>
      <span class="ressource-link-icon"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
    `;
    listContainer.appendChild(a);
  });

  const btnVoir = document.getElementById('btn-voir-ressources');
  btnVoir.addEventListener('click', () => {
    listContainer.hidden = !listContainer.hidden;
    if (!listContainer.hidden) {
      setTimeout(() => listContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }
  });

  // Gallery
  const galerieGrid = document.getElementById('galerie-grid');
  galerieGrid.innerHTML = '';
  C.ressources.galerie.forEach(item => {
    const wrapper = document.createElement('div');
    wrapper.className = 'galerie-card-wrapper';
    wrapper.innerHTML = `
      <div class="galerie-card-inner">
        <div class="galerie-card-front">
          <img src="${item.src}" alt="${item.alt}" loading="lazy">
          <div class="galerie-card-front-overlay">
            <h4>${item.titre}</h4>
          </div>
        </div>
        <div class="galerie-card-back">
          <h4>${item.titre}</h4>
          <p>${item.explication}</p>
        </div>
      </div>
    `;
    wrapper.addEventListener('click', () => {
      wrapper.classList.toggle('flipped');
    });
    galerieGrid.appendChild(wrapper);
  });

  // Save button with Supabase Cloud Save logic + Fallback LocalStorage
  document.getElementById('btn-enregistrer').addEventListener('click', async () => {
    const text = document.getElementById('mes-gestes-textarea').value;
    const feedback = document.getElementById('save-feedback');
    
    if (window.supabaseClient) {
      // Cloud Save in Supabase
      const { error } = await window.supabaseClient
        .from('user_notes')
        .upsert({ session_id: window.ecoSessionId, content: text, updated_at: new Date() });
        
      if (error) {
        console.error("Erreur de sauvegarde Supabase:", error);
        feedback.textContent = "Erreur de sauvegarde ❌";
        feedback.style.color = "#e74c3c";
      } else {
        feedback.textContent = "✓ Notes sauvegardées sur le Cloud !";
        feedback.style.color = "var(--primary)";
      }
    } else {
      // Offline Save in LocalStorage
      localStorage.setItem('eco_notes_locales', text);
      feedback.textContent = "✓ Notes enregistrées localement !";
      feedback.style.color = "var(--primary-dark)";
    }
    
    feedback.hidden = false;
    setTimeout(() => { feedback.hidden = true; }, 3000);
  });

  // Share button
  document.getElementById('btn-partager').addEventListener('click', () => {
    const text = document.getElementById('mes-gestes-textarea').value || C.ressources.messagePartage;
    const shareText = C.ressources.messagePartage + '\n\n' + text;

    if (navigator.share) {
      navigator.share({ title: 'Mes écogestes', text: shareText });
    } else {
      // Fallback: open WhatsApp
      const encodedText = encodeURIComponent(shareText);
      window.open(`https://wa.me/?text=${encodedText}`, '_blank');
    }
  });

  // ──────────────────────────────────────────────
  // PAGE À PROPOS
  // ──────────────────────────────────────────────
  document.getElementById('apropos-titre').textContent = C.apropos.titre;
  document.getElementById('apropos-soustitre').textContent = C.apropos.sousTitre;
  document.getElementById('btn-retour-accueil').textContent = C.apropos.boutonAccueil;

  const aproposContent = document.getElementById('apropos-content');
  C.apropos.paragraphes.forEach(text => {
    const p = document.createElement('p');
    p.textContent = text;
    aproposContent.appendChild(p);
  });

  // ──────────────────────────────────────────────
  // ANIMATIONS AU DÉFILEMENT (IntersectionObserver)
  // ──────────────────────────────────────────────
  function observeFadeIns() {
    const fadeEls = document.querySelectorAll('.fade-in:not(.visible)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }

  // Initial observe
  observeFadeIns();

  // Also trigger on page show for the accueil page
  setTimeout(() => {
    document.querySelectorAll('#accueil .fade-in').forEach(el => el.classList.add('visible'));
  }, 200);
});
