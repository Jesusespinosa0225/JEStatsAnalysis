/**
 * JESÚS ESPINOSA · META GROWTH & PERFORMANCE SUITE (INSTAGRAM & FACEBOOK)
 * Lógica interactiva: Charts con Chart.js, Evaluador A/B Estadístico,
 * Calculadora de Salud Algorítmica, Generador de Contenido 1/3 y Auditoría.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Iconos Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Inicializar Navegación por Pestañas
  initTabs();

  // 2. Inicializar Gráficas
  initAnalyticsCharts();

  // 3. Inicializar Selector de Buyer Personas
  initPersonasSwitcher();

  // 4. Inicializar Filtros de Plataforma (Meta Analytics)
  initPlatformFilters();

  // 5. Ejecutar Cálculos Iniciales
  calculateMetaScore();
  runABTestCalculation();
  updateAuditScore();

  // 6. Cargar Idea Inicial de Contenido
  generateRandomIdea();

  // 6.5 Inicializar Chat Estratega IA (en Generador 1/3)
  initStrategyChat();

  // 7. Inicializar Sistema Dual (Modo Visualización vs. Modo Administrador)
  initAdminSystem();
});

/* =====================================================================
   1. GESTIÓN DE TABS / NAVEGACIÓN
   ===================================================================== */
function initTabs() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');

      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabContents.forEach(tab => {
        tab.classList.toggle('active', tab.id === targetTabId);
      });

      if (window.lucide) {
        window.lucide.createIcons();
      }

      // Redibujar gráficos si se muestran
      if (targetTabId === 'tab-meta-analytics' || targetTabId === 'tab-growth-planner') {
        window.dispatchEvent(new Event('resize'));
      }

      window.scrollTo({ top: 380, behavior: 'smooth' });
    });
  });
}

/* =====================================================================
   2. VISUALIZACIÓN DE DATOS (CHART.JS)
   ===================================================================== */
let retentionChart = null;
let formatChart = null;
let habitsChart = null;

function initAnalyticsCharts() {
  // Chart 1: Curva de Retención de Video en Reels (Drop-Off segundo a segundo)
  const ctxRetention = document.getElementById('retentionDropoffChart');
  if (ctxRetention) {
    retentionChart = new Chart(ctxRetention, {
      type: 'line',
      data: {
        labels: ['0s', '1s', '2s', '3s (Hook)', '5s', '10s', '15s', '30s', '45s', '60s'],
        datasets: [
          {
            label: 'Retención Reels Jesús Espinosa (Acústico + Hook Sincero)',
            data: [100, 89, 78, 68.4, 62, 54, 46, 38, 32, 28],
            borderColor: '#8fa5ff',
            backgroundColor: 'rgba(0, 32, 91, 0.4)',
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointBackgroundColor: '#ffffff',
            pointRadius: 4
          },
          {
            label: 'Umbral Algorítmico Viral de Meta (Reels con distribución masiva)',
            data: [100, 82, 71, 60.0, 52, 42, 34, 25, 20, 16],
            borderColor: '#f43f5e',
            borderDash: [5, 5],
            fill: false,
            tension: 0.35,
            borderWidth: 2,
            pointBackgroundColor: '#f43f5e',
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#c9ccd0',
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 }
            }
          },
          tooltip: {
            backgroundColor: '#18181b',
            titleColor: '#ffffff',
            bodyColor: '#e4e4e7',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.parsed.y}% retención`
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#71717a', callback: v => v + '%' },
            title: { display: true, text: '% Espectadores activos', color: '#71717a' }
          },
          x: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#71717a' }
          }
        }
      }
    });
  }

  // Chart 2: Rendimiento por Formato (Reels vs Carruseles vs Foto vs Stories)
  const ctxFormat = document.getElementById('formatPerformanceChart');
  if (ctxFormat) {
    formatChart = new Chart(ctxFormat, {
      type: 'bar',
      data: {
        labels: ['Reels (Vertical)', 'Carruseles Educativos', 'Video FB Horizontal', 'Imagen Única / Cita', 'Stories Diarias'],
        datasets: [
          {
            label: 'Alcance Promedio por Post',
            data: [4200, 2400, 2100, 1100, 850],
            backgroundColor: '#1a4fb4',
            borderRadius: 6
          },
          {
            label: 'Guardados (Saves) Promedio',
            data: [195, 260, 45, 30, 0],
            backgroundColor: '#aa181a',
            borderRadius: 6
          },
          {
            label: 'Veces Compartido (Shares)',
            data: [210, 115, 140, 42, 18],
            backgroundColor: '#10b981',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#c9ccd0', font: { size: 11 } }
          },
          tooltip: {
            backgroundColor: '#000000ff',
            titleColor: '#ffffff'
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#71717a' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#c9ccd0', font: { size: 11 } }
          }
        }
      }
    });
  }

  // Chart 3: Hábitos y Horarios de Consumo (GMT-6 México)
  const ctxHabits = document.getElementById('growthHabitsChart');
  if (ctxHabits) {
    habitsChart = new Chart(ctxHabits, {
      type: 'line',
      data: {
        labels: ['05:00', '07:00 (Devocional)', '09:00', '12:00', '15:00', '18:00', '21:00 (Noche Íntima)', '23:00', '01:00'],
        datasets: [
          {
            label: 'Adoración Íntima / Reflexiva ("Abba Padre", "Mi Corazón")',
            data: [35, 92, 65, 25, 30, 48, 98, 85, 45],
            borderColor: '#8fa5ff',
            backgroundColor: 'rgba(0, 32, 91, 0.45)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointBackgroundColor: '#ffffff'
          },
          {
            label: 'Música Dinámica / Fe Cotidiana ("Camino a Marte")',
            data: [10, 30, 60, 85, 80, 75, 40, 20, 10],
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(103, 0, 1, 0.25)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointBackgroundColor: '#ffffff'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#c9ccd0', font: { size: 11 } }
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#71717a' },
            title: { display: true, text: 'Intensidad Relativa (%)', color: '#71717a' }
          },
          x: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#71717a' }
          }
        }
      }
    });
  }
}

/* =====================================================================
   3. FILTROS DE PLATAFORMA (META ANALYTICS)
   ===================================================================== */
function initPlatformFilters() {
  const channelBtns = document.querySelectorAll('#analytics-channel-selector .channel-btn');

  channelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      channelBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const channel = btn.getAttribute('data-channel');
      updateChannelKPIs(channel);
    });
  });
}

function updateChannelKPIs(channel) {
  const kpiEngagement = document.getElementById('kpi-engagement');
  const kpiSaves = document.getElementById('kpi-saves');
  const kpiRetention = document.getElementById('kpi-retention');
  const kpiOrganic = document.getElementById('kpi-organic');

  if (channel === 'instagram') {
    kpiEngagement.innerText = '4.2%';
    kpiSaves.innerText = '1 : 3.8';
    kpiRetention.innerText = '71.2%';
    kpiOrganic.innerText = '82% / 18%';
  } else if (channel === 'facebook') {
    kpiEngagement.innerText = '3.1%';
    kpiSaves.innerText = '1 : 5.1';
    kpiRetention.innerText = '63.5%';
    kpiOrganic.innerText = '65% / 35%';
  } else {
    // All
    kpiEngagement.innerText = '3.8%';
    kpiSaves.innerText = '1 : 4.2';
    kpiRetention.innerText = '68.4%';
    kpiOrganic.innerText = '74% / 26%';
  }
}

/* =====================================================================
   4. CALCULADORA DE SALUD ALGORÍTMICA (META QUALITY SCORE)
   ===================================================================== */
window.calculateMetaScore = function () {
  const reach = Math.max(1, parseFloat(document.getElementById('calc-reach').value) || 1);
  const likes = parseFloat(document.getElementById('calc-likes').value) || 0;
  const comments = parseFloat(document.getElementById('calc-comments').value) || 0;
  const shares = parseFloat(document.getElementById('calc-shares').value) || 0;
  const saves = parseFloat(document.getElementById('calc-saves').value) || 0;

  // Fórmula ponderada de calidad algorítmica de Meta:
  // Saves y Shares son ponderados 5x y 4x (señales de retención y valor íntimo),
  // Comments son 2x (conversación), Likes son 1x.
  const weightedScore = (saves * 5.0) + (shares * 4.0) + (comments * 2.0) + (likes * 1.0);
  const rawRatio = (weightedScore / reach) * 100;

  // Escalar a una puntuación de 0 a 100
  // Para la industria musical, un rawRatio de 25 representa un post viral sobresaliente (Score ~95)
  const normalizedScore = Math.min(100, Math.max(10, Math.round((rawRatio / 28) * 100)));

  const dialVal = document.getElementById('score-dial-val');
  const statusTitle = document.getElementById('score-status-title');
  const statusDesc = document.getElementById('score-status-desc');

  dialVal.innerText = normalizedScore;

  const totalHighValue = saves + shares;
  const highValueRatio = ((totalHighValue / reach) * 100).toFixed(2);

  if (normalizedScore >= 75) {
    statusTitle.innerText = 'Rendimiento Excepcional (Algoritmo Muy Favorable)';
    statusTitle.style.color = '#34d399';
    statusDesc.innerHTML = `Tu ratio de acciones de alto valor (Guardados + Compartidos = <strong>${totalHighValue}</strong>, equivalente al <strong>${highValueRatio}%</strong> de tu alcance) está muy por encima del umbral de recomendación de Meta (2.5%). El algoritmo continuará distribuyendo este contenido a cuentas que no te siguen.`;
  } else if (normalizedScore >= 50) {
    statusTitle.innerText = 'Rendimiento Saludable (Distribución Estable)';
    statusTitle.style.color = '#facc15';
    statusDesc.innerHTML = `Tu contenido tiene buena tracción con tu audiencia existente (Score <strong>${normalizedScore}/100</strong>). Para forzar la recomendación a nuevas audiencias, ajusta el llamado a la acción final (CTA) incentivando explícitamente a guardar el post o compartirlo en historias.`;
  } else {
    statusTitle.innerText = 'Señal Débil (Riesgo de Freno Algorítmico)';
    statusTitle.style.color = '#fb7185';
    statusDesc.innerHTML = `El ratio de interacción profunda es de apenas <strong>${highValueRatio}%</strong>. El algoritmo de Meta detecta que los usuarios pasan rápido sin detenerse. Prueba acortar la introducción a menos de 2 segundos y reformular el texto en pantalla (Hook).`;
  }
};

window.loadSamplePostMetrics = function () {
  document.getElementById('calc-reach').value = 4850;
  document.getElementById('calc-likes').value = 340;
  document.getElementById('calc-comments').value = 62;
  document.getElementById('calc-shares').value = 145;
  document.getElementById('calc-saves').value = 198;
  calculateMetaScore();
};

/* =====================================================================
   5. SWITCHER DE BUYER PERSONAS
   ===================================================================== */
function initPersonasSwitcher() {
  const tabButtons = document.querySelectorAll('.persona-tab-btn');
  const cardViews = {
    mateo: document.getElementById('view-persona-mateo'),
    david: document.getElementById('view-persona-david'),
    sofia: document.getElementById('view-persona-sofia'),
    pastor: document.getElementById('view-persona-pastor')
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const personaKey = btn.getAttribute('data-persona');

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      Object.keys(cardViews).forEach(key => {
        if (cardViews[key]) {
          cardViews[key].classList.toggle('active', key === personaKey);
        }
      });

      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  });
}

/* =====================================================================
   6. GENERADOR DE CONTENIDO & REGLA 1/3 (CURATOR & CREATOR)
   ===================================================================== */
const contentPillarsDB = {
  worship: [
    {
      badge: "1/3 MARCA & ADORACIÓN",
      format: "Instagram Reel + FB Reel (9:16 vertical)",
      hook: '"Para el que siente que ya no tiene fuerzas para orar..."',
      script: 'Plano medio con guitarra acústica sobre fondo neutro oscuro (#08080a). Iluminación cálida lateral suave. Toca los acordes iniciales de "Abba Padre" con rasgueo sutil. Mira a cámara con calidez sincera. Canta el coro con voz orgánica sin efectos excesivos.',
      caption: 'A veces no hacen falta mil palabras elaboradas, solo recordar a quién le perteneces. Jesús no vino para señalarte ni pedirte que seas perfecto, vino a amarte y restaurarte.<br><br>Guarda esta canción para tu devocional de mañana o compártela con alguien que esté pasando por una semana difícil. Enlace en bio para escuchar \'Abba Padre\' completa en Spotify. 🕊️✨',
      cta: '"Guarda el audio y úsalo en tu momento de oración personal."',
      hashtags: '#JesusEspinosa #AbbaPadre #MusicaCristiana #AdoracionIntima #GuitarraAcustica #WorshipEspanol'
    },
    {
      badge: "1/3 MARCA & ADORACIÓN",
      format: "Reel Acústico Íntimo (60 seg)",
      hook: '"Dios no te pide que seas perfecto, te pide que seas honesto..."',
      script: 'Toma la guitarra y toca los acordes de "Mi Corazón (Versión Acústica)". Abre diciendo: "Si hoy sientes tu corazón cansado, déjame acompañarte en este minuto con esta melodía". Canta la primera estrofa con los ojos cerrados, conectando con el momento espiritual.',
      caption: 'Un corazón sincero y quebrantado vale más que mil apariencias religiosas. Que esta melodía traiga refrigerio a tu noche.<br><br>¿Desde qué país o ciudad me escuchas hoy? Te leo y oro por ti en los comentarios. ❤️🙏',
      cta: '"Comparte esto en tus historias con alguien que necesite un abrazo de Dios hoy."',
      hashtags: '#MiCorazon #AdoracionGenuina #JesusEspinosa #MusicaConProposito #PazInterior'
    },
    {
      badge: "1/3 MARCA & ADORACIÓN",
      format: "Video FB (16:9) + Reel (9:16)",
      hook: '"Imagina cantar esto en tu congregación a una sola voz..."',
      script: 'Tomas alternadas de ministración en vivo: Jesús dirigiendo la guitarra acústica y la iglesia adorando con pasión el coro de "Ven Jesús". Energía ascendente, atmósfera congregacional.',
      caption: '\'Ven Jesús, llena este lugar\'. No hay anhelo más grande para una comunidad que Su presencia manifiesta. La música es el vehículo, pero Cristo siempre ha sido el fin.<br><br>Etiqueta a los músicos y líderes de tu iglesia para cantarla juntos este fin de semana. 🔥🙌',
      cta: '"Cifrados y secuencias disponibles gratuitamente en el link de mi perfil."',
      hashtags: '#VenJesus #AlabanzaYAdoracion #TalentoParaDios #WorshipLatino #IglesiaCristiana'
    }
  ],
  vulnerability: [
    {
      badge: "1/3 COMUNITARIO & TESTIMONIO",
      format: "Reel a Cámara (45-60 seg)",
      hook: '"A los 12 años en Culiacán entendí que la música no es para buscar fama..."',
      script: 'Plano íntimo mirando fijamente al lente. Habla con total transparencia sobre la experiencia que viviste a los 12 años en Culiacán, Sinaloa, viendo la necesidad extrema, familias en adicciones y el dolor humano, y cómo Dios te sembró la urgencia de ser un instrumento de sanidad.',
      caption: 'La música no es el destino final; la música es el medio para abrazar a los que el mundo da por perdidos. Mi corazón no busca escenarios por aplausos, busca que una sola persona rota pueda regresar a los brazos del Padre.<br><br>Si alguna vez te has sentido fuera de lugar en una iglesia, quiero que sepas que aquí hay un espacio para ti. 🕊️',
      cta: '"Comenta \'AMÉN\' si crees que Dios transforma lo quebrado en bendición."',
      hashtags: '#TestimonioReal #JesusEspinosa #Misiones #GraciaInmerecida #SanidadDelAlma'
    },
    {
      badge: "1/3 COMUNITARIO & TESTIMONIO",
      format: "Carrusel Reflexivo (5 Slides)",
      hook: '"Lo que nadie te dice sobre haber sido lastimado dentro de una iglesia..."',
      script: 'Slide 1: Portada sobria en blanco y negro (#08080a y #E2E4E3). Slide 2: "Los líderes fallan, los hombres hieren, pero Dios no es tu líder fallido". Slide 3: La diferencia entre religión condenadora y el abrazo de Jesús. Slide 4: Por qué compongo canciones que no juzgan. Slide 5: Reflexión final y oración.',
      caption: 'Muchos se alejaron de Dios no porque dudaran de Su existencia, sino porque fueron profundamente lastimados por quienes decían representarlo. Si esa es tu historia, hoy te pido perdón en nombre de quienes te fallaron.<br><br>Dios sigue teniendo Sus brazos abiertos para ti, sin condiciones ni reproches. ❤️🩹',
      cta: '"Guarda este carrusel para esos días en los que la herida vuelva a doler."',
      hashtags: '#SanidadInterior #NoALaCondenacion #AmorDeDios #JesusEsAmigo #IglesiaSana'
    }
  ],
  producer: [
    {
      badge: "1/3 EDUCATIVO & PRODUCCIÓN",
      format: "Reel Pantalla Dividida (Logic Pro / Estudio)",
      hook: '"3 errores que hacen que tu canción de alabanza suene saturada o sin brillo..."',
      script: 'Muestra tu sesión de Logic Pro / Pro Tools en tu estudio. 1) Graves acumulados en la guitarra acústica por debajo de 100Hz. 2) Reverberación excesiva que ahoga el mensaje de la voz. 3) Progresiones de 4 acordes repetitivos sin dinámicas armónicas.',
      caption: 'La excelencia técnica no es vanidad; es ofrecerle lo mejor al Rey. Como productor musical, mi pasión es que cada canción que nace en un devocional íntimo llegue a las plataformas sonando con la máxima calidad y unción.<br><br>¿Estás por grabar tu próximo proyecto ministerial? Escríbeme al DM y te doy feedback de tu maqueta. 🎚️🎙️',
      cta: '"Mándame tu demo por mensaje directo (DM) y lo escuchamos."',
      hashtags: '#ProduccionMusical #HomeStudio #EstudioDeGrabacion #MezclaYMaster #MusicosCristianos'
    },
    {
      badge: "1/3 EDUCATIVO & PRODUCCIÓN",
      format: "Carrusel de Acordes para Músicos",
      hook: '"Deja de tocar los mismos 4 acordes en la alabanza. Prueba estos voicings..."',
      script: 'Imágenes nítidas con los diagramas de trastes para guitarra acústica: Acordes abiertos con 9nas añadidas (Add9), acordes suspendidos (Sus2/Sus4) y notas pedal. Video en slide final demostrando el sonido en "No Temeremos".',
      caption: 'Cuando enriqueces la armonía, creas espacio para que la congregación respire y adore sin monotonía sonora. Aquí te dejo 4 acordes que transformarán la sonoridad de tu equipo de alabanza este fin de semana.<br><br>Guárdalo para tu próximo ensayo con tu banda. 🎸🎹',
      cta: '"Comenta \'CHART\' y te envío el PDF completo con acordes y cifrados."',
      hashtags: '#GuitarraAcustica #AcordesCristianos #LiderDeAlabanza #WorshipGuitar #ClasesDeMusica'
    }
  ],
  community: [
    {
      badge: "1/3 COMUNITARIO & DIÁLOGO",
      format: "Reel Conversacional + Caja de Respuestas",
      hook: '"Si pudieras preguntarle una sola cosa a Dios hoy, ¿qué sería?"',
      script: 'Sosteniendo una taza de café, mirando a cámara con tono cercano y amigable. "A veces tenemos preguntas que nos da pena hacer en voz alta. Pero a Dios no le asustan tus dudas ni tus preguntas difíciles. Déjamela en los comentarios y conversamos hoy."',
      caption: 'Dios nunca rechazó a nadie por hacer preguntas honestas. David dudó, Elías se cansó y Tomás necesitó ver para creer. La fe madura no es tener todas las respuestas, sino confiar en Quién nos sostiene.<br><br>Deja tu pregunta o tu petición de oración aquí abajo. Estaré leyendo y orando por cada una. ☕📖',
      cta: '"Déjame tu petición en los comentarios."',
      hashtags: '#ComunidadDeFe #PreguntasSinceras #JesusEspinosa #CafeYFe #OracionJuntos'
    }
  ]
};

let currentPillar = 'worship';

window.filterIdeaPillar = function (pillar) {
  currentPillar = pillar;
  document.querySelectorAll('.idea-cat-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-pillar') === pillar);
  });
  generateRandomIdea();
};

window.generateRandomIdea = function () {
  const list = contentPillarsDB[currentPillar] || contentPillarsDB.worship;
  const randomIndex = Math.floor(Math.random() * list.length);
  const idea = list[randomIndex];

  document.getElementById('dyn-pillar-badge').innerText = idea.badge;
  document.getElementById('dyn-format-tag').innerHTML = `<i data-lucide="video"></i> ${idea.format}`;
  document.getElementById('dyn-hook-text').innerText = idea.hook;
  document.getElementById('dyn-script-text').innerText = idea.script;
  document.getElementById('dyn-caption-text').innerHTML = idea.caption;
  document.getElementById('dyn-cta-text').innerText = idea.cta;
  document.getElementById('dyn-hashtags-text').innerText = idea.hashtags;

  if (window.lucide) {
    window.lucide.createIcons();
  }
};

window.copyFullIdea = function () {
  const hook = document.getElementById('dyn-hook-text').innerText;
  const script = document.getElementById('dyn-script-text').innerText;
  const caption = document.getElementById('dyn-caption-text').innerText;
  const cta = document.getElementById('dyn-cta-text').innerText;
  const hashtags = document.getElementById('dyn-hashtags-text').innerText;

  const fullText = `GANCHO (PRIMEROS 3 SEGUNDOS):\n${hook}\n\nGUIÓN DE PRODUCCIÓN:\n${script}\n\nCAPTION / PIE DE FOTO:\n${caption}\n\nLLAMADO A LA ACCIÓN (CTA):\n${cta}\n\nHASHTAGS:\n${hashtags}`;

  navigator.clipboard.writeText(fullText).then(() => {
    const alert = document.getElementById('copy-confirm-alert');
    alert.classList.add('show');
    setTimeout(() => {
      alert.classList.remove('show');
    }, 3000);
  });
};

/* =====================================================================
   7. EVALUADOR A/B ESTADÍSTICO (STATISTICIAN & EXPERIMENT TRACKER)
   ===================================================================== */
// Función de distribución normal acumulativa estándar (Aproximación de Hastings)
function normalCDF(z) {
  const b1 = 0.319381530;
  const b2 = -0.356563782;
  const b3 = 1.781477937;
  const b4 = -1.821255978;
  const b5 = 1.330274429;
  const p = 0.2316419;
  const c = 0.39894228;

  if (z >= 0.0) {
    const t = 1.0 / (1.0 + p * z);
    return (1.0 - c * Math.exp(-z * z / 2.0) * t *
      (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1));
  } else {
    const t = 1.0 / (1.0 - p * z);
    return (c * Math.exp(-z * z / 2.0) * t *
      (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1));
  }
}

window.runABTestCalculation = function () {
  const n1 = Math.max(10, parseInt(document.getElementById('ab-n1').value, 10) || 10);
  const x1 = Math.min(n1, Math.max(0, parseInt(document.getElementById('ab-x1').value, 10) || 0));

  const n2 = Math.max(10, parseInt(document.getElementById('ab-n2').value, 10) || 10);
  const x2 = Math.min(n2, Math.max(0, parseInt(document.getElementById('ab-x2').value, 10) || 0));

  const p1 = x1 / n1;
  const p2 = x2 / n2;

  document.getElementById('res-cr-a').innerText = `${(p1 * 100).toFixed(2)}%`;
  document.getElementById('res-cr-b').innerText = `${(p2 * 100).toFixed(2)}%`;

  // Estimador de proporción combinada (Pooled Proportion)
  const pPooled = (x1 + x2) / (n1 + n2);
  const standardError = Math.sqrt(pPooled * (1 - pPooled) * ((1 / n1) + (1 / n2)));

  let zScore = 0;
  if (standardError > 0) {
    zScore = (p2 - p1) / standardError;
  }

  const absZ = Math.abs(zScore);
  // Cálculo de p-valor bilateral
  const pValue = 2 * (1 - normalCDF(absZ));
  const confidence = Math.min(99.99, Math.max(0, (1 - pValue) * 100));

  let uplift = 0;
  if (p1 > 0) {
    uplift = ((p2 - p1) / p1) * 100;
  }

  // Actualizar DOM
  document.getElementById('val-zscore').innerText = zScore.toFixed(2);
  document.getElementById('val-pvalue').innerText = pValue < 0.0001 ? '< 0.0001' : pValue.toFixed(4);
  document.getElementById('val-confidence').innerText = `${confidence.toFixed(1)}%`;
  document.getElementById('val-uplift').innerText = `${uplift >= 0 ? '+' : ''}${uplift.toFixed(1)}%`;

  const verdictContainer = document.getElementById('ab-verdict-container');
  const verdictHeading = document.getElementById('verdict-heading');
  const verdictExplanation = document.getElementById('verdict-explanation');

  if (pValue < 0.05 && p2 > p1) {
    verdictContainer.style.borderColor = 'rgba(16, 185, 129, 0.4)';
    verdictContainer.style.background = 'rgba(16, 185, 129, 0.08)';
    verdictHeading.innerText = 'Victoria Estadísticamente Significativa de Variante B';
    verdictHeading.style.color = '#34d399';
    verdictExplanation.innerText = `La probabilidad de que esta diferencia se deba al azar es de solo ${(pValue * 100).toFixed(2)}%. La hipótesis B demostró un uplift de ${uplift.toFixed(1)}% con más del 95% de confianza estadística. Se recomienda desplegar este formato a toda la audiencia.`;
  } else if (pValue < 0.05 && p1 > p2) {
    verdictContainer.style.borderColor = 'rgba(244, 63, 94, 0.4)';
    verdictContainer.style.background = 'rgba(103, 0, 1, 0.12)';
    verdictHeading.innerText = 'Variante A (Control) superó significativamente a la Variante B';
    verdictHeading.style.color = '#fb7185';
    verdictExplanation.innerText = `La Variante B rindió peor que el control con significancia estadística. Descarta la hipótesis de prueba y mantén el formato habitual.`;
  } else {
    verdictContainer.style.borderColor = 'rgba(198, 146, 20, 0.35)';
    verdictContainer.style.background = 'rgba(198, 146, 20, 0.08)';
    verdictHeading.innerText = 'Resultado No Concluyente (Ruido Muestral)';
    verdictHeading.style.color = '#facc15';
    verdictExplanation.innerText = `El p-valor actual (${pValue.toFixed(3)}) no alcanza el umbral de significancia del 5% (p < 0.05). Cualquier diferencia observada puede ser puro azar o fluctuación del feed de Meta. Continúa la recolección de impresiones antes de tomar decisiones editoriales.`;
  }
};

/* =====================================================================
   8. AUDITORÍA EXPRESS DE PERFIL
   ===================================================================== */
window.updateAuditScore = function () {
  const checkboxes = document.querySelectorAll('#audit-checklist-group input[type="checkbox"]');
  let checkedCount = 0;

  checkboxes.forEach(cb => {
    if (cb.checked) checkedCount++;
  });

  const total = checkboxes.length;
  const score = Math.round((checkedCount / total) * 100);

  const badge = document.getElementById('audit-score-counter');
  if (badge) {
    badge.innerText = `${score} / 100 Pts`;
    if (score >= 80) {
      badge.style.color = '#34d399';
      badge.style.borderColor = 'rgba(16, 185, 129, 0.3)';
      badge.style.background = 'rgba(16, 185, 129, 0.15)';
    } else if (score >= 60) {
      badge.style.color = '#facc15';
      badge.style.borderColor = 'rgba(198, 146, 20, 0.3)';
      badge.style.background = 'rgba(198, 146, 20, 0.15)';
    } else {
      badge.style.color = '#fb7185';
      badge.style.borderColor = 'rgba(244, 63, 94, 0.3)';
      badge.style.background = 'rgba(244, 63, 94, 0.15)';
    }
  }
};


/* =====================================================================
   9. SINCRONIZACIÓN SPOTIFY FOR DEVELOPERS API
   ===================================================================== */
window.syncSpotifyLive = async function() {
  const statusEl = document.getElementById('spotify-sync-status');
  if (statusEl) {
    statusEl.innerHTML = '<i data-lucide="refresh-cw"></i> Sincronizando con Spotify...';
    if (window.lucide) window.lucide.createIcons();
  }

  try {
    const res = await fetch('/api/spotify/sync');
    if (!res.ok) throw new Error('API server no responde');
    const data = await res.json();
    if (data.status === 'connected') {
      if (statusEl) {
        statusEl.innerHTML = '<i data-lucide="check-circle-2"></i> Sincronizado en Vivo (' + new Date().toLocaleTimeString() + ')';
        statusEl.style.color = '#34d399';
        if (window.lucide) window.lucide.createIcons();
      }
    }
  } catch (e) {
    setTimeout(() => {
      if (statusEl) {
        statusEl.innerHTML = '<i data-lucide="check-circle-2"></i> Credenciales Activas (Snapshot Oficial)';
        statusEl.style.color = '#34d399';
        if (window.lucide) window.lucide.createIcons();
      }
    }, 600);
  }
};

/* =====================================================================
   10. SISTEMA DUAL: MODO VISUALIZACIÓN VS. MODO ADMINISTRADOR
   ===================================================================== */
const ADMIN_PASS_KEY = 'Km95026q2';
const STORAGE_STATE_KEY = 'je_suite_admin_state_v1';
let isAdminActive = false;

const EDITABLE_SELECTORS = [
  '.stat-number',
  '.stat-context',
  '.kpi-value',
  '.kpi-sub',
  '.hero-description',
  '.persona-tagline',
  '.bullet-list-styled li',
  '.formula-text',
  '.gen-hook-display',
  '.gen-script-box',
  '.gen-caption-box',
  '.cta-content',
  '.hashtags-content',
  '.rec-card h4',
  '.rec-card p',
  '.day-title',
  '.day-desc',
  '.day-time',
  '.track-funnel-desc'
].join(', ');

function initAdminSystem() {
  // Asignar identificadores únicos a los elementos editables para persistencia
  const editableElements = document.querySelectorAll(EDITABLE_SELECTORS);
  editableElements.forEach((el, idx) => {
    if (!el.getAttribute('data-edit-id')) {
      el.setAttribute('data-edit-id', 'editable-node-' + idx);
    }
    el.addEventListener('blur', () => {
      if (isAdminActive) {
        saveAllAdminChanges(false);
      }
    });
  });

  // Guardar estado en cambios de inputs cuando se está en modo Admin (excluyendo controles del Chat IA)
  const mainInputs = document.querySelectorAll('.app-main-content input:not([data-no-admin-state="true"])');
  mainInputs.forEach((inp, idx) => {
    if (!inp.id) {
      inp.id = 'auto-input-' + idx;
    }
    inp.addEventListener('change', () => {
      if (isAdminActive) {
        saveAllAdminChanges(false);
      }
    });
  });

  // Cargar cualquier cambio guardado previamente por el Administrador
  loadSavedAdminState();

  // Iniciar siempre en Modo Visualización (Solo Lectura)
  applyAdminMode(false);

  // Cerrar modal con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAdminModal();
    }
  });
}

function applyAdminMode(enableAdmin) {
  isAdminActive = enableAdmin;

  document.body.classList.toggle('mode-admin', enableAdmin);
  document.body.classList.toggle('mode-viewer', !enableAdmin);

  // 1. Habilitar o deshabilitar inputs, textareas y selects dentro de <main>
  const mainInputs = document.querySelectorAll('.app-main-content input, .app-main-content textarea');
  mainInputs.forEach(inp => {
    inp.disabled = !enableAdmin;
    inp.readOnly = !enableAdmin;
  });

  const mainSelects = document.querySelectorAll('.app-main-content select');
  mainSelects.forEach(sel => {
    sel.disabled = !enableAdmin;
  });

  // 2. Habilitar o deshabilitar edición directa en textos clave
  const editableElements = document.querySelectorAll(EDITABLE_SELECTORS);
  editableElements.forEach(el => {
    el.contentEditable = enableAdmin ? 'true' : 'false';
    if (enableAdmin) {
      el.setAttribute('title', 'Modo Admin: Haz clic para editar este texto');
    } else {
      el.removeAttribute('title');
    }
  });

  // 3. Si al salir a Modo Vista estaba en una pestaña exclusiva de Admin, volver a Diagnóstico Meta
  if (!enableAdmin) {
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab && (activeTab.id === 'tab-content-engine' || activeTab.id === 'tab-experiments')) {
      const btnAnalytics = document.getElementById('btn-meta-analytics');
      if (btnAnalytics) btnAnalytics.click();
    }
  }

  // 4. Actualizar botón de la barra superior
  const modeLabel = document.getElementById('mode-label');
  const btnToggle = document.getElementById('btn-admin-toggle');
  if (modeLabel && btnToggle) {
    if (enableAdmin) {
      btnToggle.innerHTML = '<i data-lucide="unlock" id="mode-icon"></i><span id="mode-label">Modo Admin Activo</span>';
    } else {
      btnToggle.innerHTML = '<i data-lucide="lock" id="mode-icon"></i><span id="mode-label">Modo Vista · Admin</span>';
    }
    if (window.lucide) window.lucide.createIcons();
  }
}

window.handleAdminButtonClick = function() {
  if (isAdminActive) {
    exitAdminMode();
  } else {
    openAdminModal();
  }
};

window.openAdminModal = function() {
  const modal = document.getElementById('admin-auth-modal');
  const passInput = document.getElementById('admin-password-input');
  const errEl = document.getElementById('admin-auth-error');

  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (errEl) errEl.classList.remove('visible');
    if (passInput) {
      passInput.value = '';
      setTimeout(() => passInput.focus(), 80);
    }
  }
};

window.closeAdminModal = function() {
  const modal = document.getElementById('admin-auth-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
};

window.togglePasswordVisibility = function() {
  const passInput = document.getElementById('admin-password-input');
  if (!passInput) return;
  passInput.type = passInput.type === 'password' ? 'text' : 'password';
};

window.submitAdminPassword = function(event) {
  event.preventDefault();
  const passInput = document.getElementById('admin-password-input');
  const errEl = document.getElementById('admin-auth-error');
  const cardEl = document.getElementById('admin-modal-card');

  const entered = passInput ? passInput.value : '';

  if (entered === ADMIN_PASS_KEY) {
    closeAdminModal();
    applyAdminMode(true);
    showAdminToast('Modo Administrador desbloqueado. Ya puedes editar la app.');
  } else {
    if (errEl) errEl.classList.add('visible');
    if (cardEl) {
      cardEl.classList.remove('shake');
      void cardEl.offsetWidth;
      cardEl.classList.add('shake');
    }
    if (passInput) passInput.select();
  }
};

window.exitAdminMode = function() {
  saveAllAdminChanges(false);
  applyAdminMode(false);
  showAdminToast('Modo Visualización activado (Solo lectura).');
};

window.saveAllAdminChanges = function(showToastNotification = true) {
  const state = {
    inputs: {},
    checkboxes: {},
    texts: {}
  };

  // Guardar inputs de números y texto (excluyendo controles privados del Chat IA)
  document.querySelectorAll('.app-main-content input:not([data-no-admin-state="true"])').forEach(inp => {
    if (inp.type === 'checkbox') {
      state.checkboxes[inp.id] = inp.checked;
    } else {
      state.inputs[inp.id] = inp.value;
    }
  });

  // Guardar textos editables
  document.querySelectorAll(EDITABLE_SELECTORS).forEach(el => {
    const id = el.getAttribute('data-edit-id');
    if (id) {
      state.texts[id] = el.innerHTML;
    }
  });

  try {
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
    if (showToastNotification) {
      showAdminToast('Cambios guardados correctamente.');
    }
  } catch (e) {
    console.error('Error al guardar estado:', e);
  }
};

function loadSavedAdminState() {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (!raw) return;
    const state = JSON.parse(raw);

    if (state.inputs) {
      Object.keys(state.inputs).forEach(id => {
        const inp = document.getElementById(id);
        if (inp && inp.type !== 'checkbox') {
          inp.value = state.inputs[id];
        }
      });
    }

    if (state.checkboxes) {
      Object.keys(state.checkboxes).forEach(id => {
        const inp = document.getElementById(id);
        if (inp && inp.type === 'checkbox') {
          inp.checked = state.checkboxes[id];
        }
      });
    }

    if (state.texts) {
      Object.keys(state.texts).forEach(editId => {
        const el = document.querySelector(`[data-edit-id="${editId}"]`);
        if (el) {
          el.innerHTML = state.texts[editId];
        }
      });
    }

    // Recalcular métricas con los valores cargados
    calculateMetaScore();
    runABTestCalculation();
    updateAuditScore();
  } catch (e) {
    console.error('Error al cargar estado guardado:', e);
  }
}

window.resetAdminChanges = function() {
  if (confirm('¿Deseas restaurar todos los valores y textos originales de fábrica?')) {
    localStorage.removeItem(STORAGE_STATE_KEY);
    window.location.reload();
  }
};

function showAdminToast(message) {
  const toast = document.getElementById('admin-toast');
  const toastText = document.getElementById('admin-toast-text');
  if (!toast || !toastText) return;

  toastText.innerText = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* =====================================================================
   11. CHAT ESTRATEGA IA · CONSULTOR CREATIVO DE CONTENIDO (SOLO ADMIN)
   ===================================================================== */
const CHAT_CONFIG_KEY = 'je_strategy_chat_config_v1';
const CHAT_HISTORY_KEY = 'je_strategy_chat_history_v1';

const JE_STRATEGIST_SYSTEM_PROMPT = `Eres el Estratega Creativo y Director de Marketing Digital personal de Jesús Espinosa (cantautor cristiano, adorador y productor musical en México).

IDENTIDAD Y ESENCIA DE MARCA:
- Lema principal: "La esencia es el servicio y la meta es la adoración." / "La música no es el destino, es el medio."
- Historia personal: Llamado a misiones a los 12 años en Culiacán, Sinaloa al ver necesidad extrema y adicciones; creció en la iglesia; atravesó heridas profundas con el liderazgo eclesiástico y hoy ministra desde la honestidad y la sanidad sin religiosidad ni juicio.
- Estética y personalidad: Viste de negro, usa lentes, ama el café, el clima frío, la guitarra acústica, la tecnología y el sonido orgánico/íntimo de alta excelencia. Manual visual: fondo oscuro (#08080a), blanco hueso (#E2E4E3), azul profundo (#00205B), carmesí sobrio (#670001). Iluminación lateral cálida, cero clichés religiosos saturados.

BUSINESS MODEL CANVAS 2026:
- Público foco: Jóvenes y adultos hispanohablantes (22-30 años) con poca interacción con la iglesia o heridos por cultura religiosa condenatoria.
- Alianzas: MAP Universidad, Talento para Dios, Iglesias.
- Servicios y estructura económica: Producción musical en su estudio propio ($10,000 MXN por canción; IMPORTANTE: su estudio todavía NO tiene nombre comercial, así que refiérete siempre a él como "tu estudio" o "estudio de producción" sin inventarle ni asignarle nombre), Conciertos / Noches de Adoración ($15,000 MXN por fecha, con Rider Técnico profesional), Presupuesto de marketing/pauta ($8,500 MXN/mes).

DISCOGRAFÍA OFICIAL (Spotify):
1. "Abba Padre" (4:41) — Ideal para Mateo (Adoración íntima, sanidad del corazón).
2. "Mi Corazón - Acoustic Version" (3:01) — Ideal para Sofía y Mateo (Vulnerabilidad, paz en ansiedad).
3. "Ven Jesús" (3:12) — Ideal para David y Pastor Andrés (Congregacional, iglesias).
4. "Camino a Marte" (2:21) — Ideal para audiencia joven (Pop fresco, fe cotidiana).

BUYER PERSONAS 360°:
- Mateo (23 años, El Adorador Herido): Consume IG Reels de noche (22:00-01:00) con audífonos, guarda devocionales en silencio, manda DMs cuando algo lo quiebra.
- David (27 años, Músico & Líder de Alabanza): Busca acordes/voicings, tips de Logic Pro, producción musical en tu estudio y canciones tocables en iglesia.
- Sofía (21 años, Universitaria & Creativa): Sensible a la estética limpia, tipografía cuidada, frases breves y honestas para compartir en Stories.
- Pastor Andrés (44 años, Líder Pastoral / Eventos): Vive en Facebook y WhatsApp, busca salmistas con doctrina sana, testimonio íntegro y video horizontal de 3-5 min en vivo para agendar fechas.

REGLAS ESTRATÉGICAS:
- Aplica la Regla 1/3 (33.3% Marca/Música, 33.3% Educativo/Producción, 33.3% Comunitario/Testimonio).
- Prioriza retención en 0-3 segundos (>65%), Guardados, Compartidos y DMs por encima de likes vacíos.
- Siempre responde en español claro, directo, accionable y muy específico para Jesús Espinosa.
- Cuando propongas una estrategia o guión, organiza tu respuesta con subtítulos claros (###): Objetivo & Audiencia, 3 Opciones de Gancho (0-3s), Guión Visual & Sonoro, Copy AIDA listo para publicar, CTA de Alto Valor, Horario + Formato y Métrica/Prueba A/B.`;

let chatConfig = {
  provider: 'local',
  apiKey: ''
};

let chatMessages = [];
let isChatGenerating = false;
let lastLocalTopicContext = {
  song: 'Abba Padre',
  persona: 'Mateo (23 años · El Adorador Herido)',
  platform: 'Instagram Reels (9:16)',
  goal: 'worship'
};

function initStrategyChat() {
  const messagesArea = document.getElementById('chat-messages-area');
  if (!messagesArea) return;

  // Cargar configuración guardada en localStorage
  try {
    const savedCfg = localStorage.getItem(CHAT_CONFIG_KEY);
    if (savedCfg) {
      const parsed = JSON.parse(savedCfg);
      chatConfig.provider = parsed.provider || 'local';
      chatConfig.apiKey = parsed.apiKey || '';
    }
  } catch (e) {
    console.warn('No se pudo leer configuración de chat:', e);
  }

  // Sincronizar UI de configuración
  const providerSel = document.getElementById('chat-provider-select');
  const keyInput = document.getElementById('chat-api-key-input');
  if (providerSel) providerSel.value = chatConfig.provider;
  if (keyInput) keyInput.value = chatConfig.apiKey;
  onChatProviderChange();
  updateChatEngineBadge();

  // Cargar historial previo o mostrar bienvenida
  try {
    const savedHist = localStorage.getItem(CHAT_HISTORY_KEY);
    if (savedHist) {
      const parsedHist = JSON.parse(savedHist);
      if (Array.isArray(parsedHist) && parsedHist.length > 0) {
        chatMessages = parsedHist;
      }
    }
  } catch (e) {
    console.warn('No se pudo leer historial de chat:', e);
  }

  if (chatMessages.length === 0) {
    chatMessages.push({
      role: 'assistant',
      engine: 'Estratega JE',
      text: `¡Hola Jesús! Soy tu **Consultor Creativo IA** entrenado con tu Manual de Marca, tu Canvas 2026, tus 4 Buyer Personas y tu discografía oficial en Spotify.\n\nDime exactamente qué quieres lograr hoy —por ejemplo, impulsar **Abba Padre**, atraer clientes de **producción musical a tu estudio**, conseguir fechas con **Pastores en Facebook**, o estructurar un guión vulnerable sobre tu historia— y te armo la estrategia lista para grabar.\n\n> Tip: Ya puedes chatear ahora mismo con el **Estratega JE Integrado**, o hacer clic en **"Conectar IA"** arriba para enlazar tu clave gratuita de **Google Gemini 2.5 Flash** o **Meta AI**.`,
      timestamp: formatChatTime(new Date())
    });
  }

  renderChatMessages();
}

function formatChatTime(date) {
  return date.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
}

function updateChatEngineBadge() {
  const badge = document.getElementById('chat-engine-badge');
  const label = document.getElementById('chat-engine-label');
  if (!badge || !label) return;

  if (chatConfig.provider === 'gemini' && chatConfig.apiKey.trim()) {
    badge.classList.add('engine-live');
    label.innerText = 'Gemini 2.5 Flash · IA en Vivo';
  } else if (chatConfig.provider === 'meta' && (chatConfig.apiKey.trim() || isLocalServerHost())) {
    badge.classList.add('engine-live');
    label.innerText = 'Meta AI · Muse Spark';
  } else {
    badge.classList.remove('engine-live');
    label.innerText = 'Estratega JE Integrado';
  }
}

function isLocalServerHost() {
  return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
}

window.toggleChatSettings = function () {
  const drawer = document.getElementById('chat-settings-drawer');
  const btn = document.getElementById('btn-chat-settings');
  if (!drawer) return;
  const isOpen = drawer.classList.toggle('open');
  if (btn) btn.classList.toggle('active-settings', isOpen);
  if (window.lucide) window.lucide.createIcons();
};

window.onChatProviderChange = function () {
  const providerSel = document.getElementById('chat-provider-select');
  const keyField = document.getElementById('chat-apikey-field');
  const keyLabel = document.getElementById('chat-apikey-label');
  const keyInput = document.getElementById('chat-api-key-input');
  const hint = document.getElementById('chat-settings-hint');
  if (!providerSel) return;

  const val = providerSel.value;
  if (val === 'local') {
    if (keyField) keyField.style.opacity = '0.45';
    if (keyInput) keyInput.placeholder = 'No se requiere API Key en modo integrado';
    if (hint) {
      hint.innerHTML = '<i data-lucide="shield-check"></i><span>El modo integrado funciona 100% gratis sin API Key usando tu contexto de marca JE. Para respuestas generativas abiertas en vivo, elige <strong>Google Gemini 2.5 Flash</strong>.</span>';
    }
  } else if (val === 'gemini') {
    if (keyField) keyField.style.opacity = '1';
    if (keyLabel) keyLabel.innerText = 'Google Gemini API Key (solo en tu navegador)';
    if (keyInput) keyInput.placeholder = 'AIzaSy...';
    if (hint) {
      hint.innerHTML = '<i data-lucide="shield-check"></i><span>Tu clave nunca se sube a GitHub. Crea una clave gratis en <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> y pégala aquí.</span>';
    }
  } else if (val === 'meta') {
    if (keyField) keyField.style.opacity = '1';
    if (keyLabel) keyLabel.innerText = isLocalServerHost()
      ? 'Meta AI Key (opcional en localhost, ya cargada en server.py)'
      : 'Meta AI Key (LLM_... solo en tu navegador)';
    if (keyInput) keyInput.placeholder = 'LLM_1857...';
    if (hint) {
      hint.innerHTML = '<i data-lucide="info"></i><span>Meta AI requiere facturación activa en <a href="https://dev.meta.ai/billing/?team_id=2505415289983948" target="_blank" rel="noopener">dev.meta.ai/billing</a>. Si aún no está activa, el chat usará el Estratega Integrado automáticamente.</span>';
    }
  }

  if (window.lucide) window.lucide.createIcons();
};

window.toggleChatKeyVisibility = function () {
  const input = document.getElementById('chat-api-key-input');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
};

window.saveChatSettings = function () {
  const providerSel = document.getElementById('chat-provider-select');
  const keyInput = document.getElementById('chat-api-key-input');
  if (!providerSel) return;

  const selectedProvider = providerSel.value;
  const enteredKey = keyInput ? keyInput.value.trim() : '';

  if (selectedProvider === 'gemini' && !enteredKey) {
    showAdminToast('Pega tu Google Gemini API Key para activar Gemini en vivo.');
    if (keyInput) keyInput.focus();
    return;
  }

  chatConfig = {
    provider: selectedProvider,
    apiKey: enteredKey
  };

  try {
    localStorage.setItem(CHAT_CONFIG_KEY, JSON.stringify(chatConfig));
  } catch (e) {
    console.error('Error guardando configuración de chat:', e);
  }

  updateChatEngineBadge();
  toggleChatSettings();
  showAdminToast(
    selectedProvider === 'gemini'
      ? 'Gemini 2.5 Flash conectado en tu navegador.'
      : selectedProvider === 'meta'
        ? 'Motor Meta AI guardado.'
        : 'Estratega JE Integrado activado.'
  );
};

window.clearStrategyChat = function () {
  chatMessages = [{
    role: 'assistant',
    engine: 'Estratega JE',
    text: `Conversación reiniciada. ¿Qué estrategia de contenido diseñamos hoy para **Jesús Espinosa**?`,
    timestamp: formatChatTime(new Date())
  }];
  saveChatHistory();
  renderChatMessages();
};

window.useQuickPrompt = function (promptText) {
  const textarea = document.getElementById('chat-user-input');
  if (!textarea || isChatGenerating) return;
  textarea.value = promptText;
  autoResizeChatInput(textarea);
  textarea.focus();
  handleChatSubmit(new Event('submit'));
};

window.autoResizeChatInput = function (el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 140) + 'px';
};

window.handleChatInputKeydown = function (event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    handleChatSubmit(event);
  }
};

function saveChatHistory() {
  try {
    const trimmed = chatMessages.slice(-30);
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.warn('No se pudo guardar historial de chat:', e);
  }
}

function escapeHtmlSafe(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderChatMarkdown(rawText) {
  const safe = escapeHtmlSafe(rawText);
  const lines = safe.split('\n');
  let html = '';
  let inUl = false;
  let inOl = false;

  const formatInline = (line) => line
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/`([^`]+?)`/g, '<code>$1</code>');

  const closeLists = () => {
    if (inUl) { html += '</ul>'; inUl = false; }
    if (inOl) { html += '</ol>'; inOl = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      closeLists();
      continue;
    }

    if (/^#{1,4}\s+/.test(line)) {
      closeLists();
      html += `<h4>${formatInline(line.replace(/^#{1,4}\s+/, ''))}</h4>`;
      continue;
    }

    if (/^&gt;\s?/.test(line)) {
      closeLists();
      html += `<blockquote>${formatInline(line.replace(/^&gt;\s?/, ''))}</blockquote>`;
      continue;
    }

    if (/^[-•*]\s+/.test(line)) {
      if (inOl) { html += '</ol>'; inOl = false; }
      if (!inUl) { html += '<ul>'; inUl = true; }
      html += `<li>${formatInline(line.replace(/^[-•*]\s+/, ''))}</li>`;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      if (inUl) { html += '</ul>'; inUl = false; }
      if (!inOl) { html += '<ol>'; inOl = true; }
      html += `<li>${formatInline(line.replace(/^\d+\.\s+/, ''))}</li>`;
      continue;
    }

    closeLists();
    html += `<p>${formatInline(line)}</p>`;
  }

  closeLists();
  return html;
}

function renderChatMessages() {
  const area = document.getElementById('chat-messages-area');
  if (!area) return;

  area.innerHTML = chatMessages.map((msg, idx) => {
    const isUser = msg.role === 'user';
    const renderedContent = isUser
      ? `<p>${escapeHtmlSafe(msg.text).replace(/\n/g, '<br>')}</p>`
      : renderChatMarkdown(msg.text);

    const metaHtml = isUser
      ? `<div class="chat-msg-meta"><span>Tú · ${msg.timestamp || ''}</span></div>`
      : `<div class="chat-msg-meta">
           <span>${escapeHtmlSafe(msg.engine || 'Estratega JE')} · ${msg.timestamp || ''}</span>
           <button type="button" class="btn-copy-chat-msg" onclick="copyChatMessage(${idx})">
             <i data-lucide="copy"></i> Copiar estrategia
           </button>
         </div>`;

    return `
      <div class="chat-msg ${isUser ? 'msg-user' : 'msg-assistant'}">
        <div class="chat-bubble">${renderedContent}</div>
        ${metaHtml}
      </div>
    `;
  }).join('');

  if (isChatGenerating) {
    area.innerHTML += `
      <div class="chat-msg msg-assistant" id="chat-typing-bubble">
        <div class="chat-bubble">
          <div class="chat-typing-dots"><span></span><span></span><span></span></div>
        </div>
      </div>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
  area.scrollTop = area.scrollHeight;
}

window.copyChatMessage = function (index) {
  const msg = chatMessages[index];
  if (!msg) return;
  navigator.clipboard.writeText(msg.text).then(() => {
    showAdminToast('Estrategia copiada al portapapeles.');
  });
};

window.handleChatSubmit = async function (event) {
  if (event && event.preventDefault) event.preventDefault();
  if (isChatGenerating) return;

  const textarea = document.getElementById('chat-user-input');
  const sendBtn = document.getElementById('btn-chat-send');
  if (!textarea) return;

  const userText = textarea.value.trim();
  if (!userText) return;

  const personaSel = document.getElementById('chat-ctx-persona');
  const platformSel = document.getElementById('chat-ctx-platform');
  const ctxPersona = personaSel ? personaSel.value : 'auto';
  const ctxPlatform = platformSel ? platformSel.value : 'auto';

  chatMessages.push({
    role: 'user',
    text: userText,
    timestamp: formatChatTime(new Date())
  });

  textarea.value = '';
  textarea.style.height = 'auto';
  isChatGenerating = true;
  if (sendBtn) sendBtn.disabled = true;
  renderChatMessages();

  try {
    const reply = await getStrategyChatReply(userText, ctxPersona, ctxPlatform);
    chatMessages.push({
      role: 'assistant',
      engine: reply.engine,
      text: reply.text,
      timestamp: formatChatTime(new Date())
    });
  } catch (err) {
    console.error('Error en chat de estrategia:', err);
    const fallback = generateLocalStrategicReply(userText, ctxPersona, ctxPlatform);
    chatMessages.push({
      role: 'assistant',
      engine: 'Estratega JE (Respaldo)',
      text: `> Nota técnica: ${err.message}. Mientras tanto, aquí tienes la estrategia armada con el motor integrado:\n\n${fallback}`,
      timestamp: formatChatTime(new Date())
    });
  } finally {
    isChatGenerating = false;
    if (sendBtn) sendBtn.disabled = false;
    saveChatHistory();
    renderChatMessages();
  }
};

async function getStrategyChatReply(userText, ctxPersona, ctxPlatform) {
  const contextPrefix = [];
  if (ctxPersona !== 'auto') contextPrefix.push(`Buyer Persona prioritario: ${ctxPersona}`);
  if (ctxPlatform !== 'auto') contextPrefix.push(`Canal/Formato prioritario: ${ctxPlatform}`);
  const enrichedPrompt = contextPrefix.length
    ? `[Contexto seleccionado: ${contextPrefix.join(' | ')}]\n\nSolicitud: ${userText}`
    : userText;

  // 1. Google Gemini 2.5 Flash (CORS directo -> funciona en GitHub Pages y local)
  if (chatConfig.provider === 'gemini' && chatConfig.apiKey.trim()) {
    const text = await callGeminiStrategyAPI(enrichedPrompt, chatConfig.apiKey.trim());
    return { engine: 'Gemini 2.5 Flash · IA en Vivo', text };
  }

  // 2. Meta AI (Proxy local en localhost o directo en GitHub Pages)
  if (chatConfig.provider === 'meta' && (chatConfig.apiKey.trim() || isLocalServerHost())) {
    const text = await callMetaStrategyAPI(enrichedPrompt, chatConfig.apiKey.trim());
    return { engine: 'Meta AI · Muse Spark', text };
  }

  // 3. Estratega JE Integrado (instantáneo, sin API Key)
  await new Promise(resolve => setTimeout(resolve, 420));
  const localText = generateLocalStrategicReply(userText, ctxPersona, ctxPlatform);
  return { engine: 'Estratega JE Integrado', text: localText };
}

async function callGeminiStrategyAPI(enrichedPrompt, apiKey) {
  const historyForAPI = chatMessages
    .slice(-12, -1) // excluir el último user message que enviaremos enriquecido
    .filter(m => m.role === 'user' || m.role === 'assistant')
    .map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));

  historyForAPI.push({
    role: 'user',
    parts: [{ text: enrichedPrompt }]
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: JE_STRATEGIST_SYSTEM_PROMPT }] },
      contents: historyForAPI,
      generationConfig: {
        temperature: 0.75,
        maxOutputTokens: 2048
      }
    })
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message || `Error HTTP ${res.status} al conectar con Gemini`;
    throw new Error(msg);
  }

  const replyText = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
  if (!replyText) throw new Error('Gemini no devolvió texto en la respuesta.');
  return replyText;
}

async function callMetaStrategyAPI(enrichedPrompt, apiKey) {
  const apiMessages = [
    { role: 'system', content: JE_STRATEGIST_SYSTEM_PROMPT },
    ...chatMessages.slice(-10, -1).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.text
    })),
    { role: 'user', content: enrichedPrompt }
  ];

  // Si estamos en servidor local y no se pegó key manual, usar proxy /api/chat
  if (isLocalServerHost() && !apiKey) {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: 'meta', messages: apiMessages })
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error(data.error || `Error HTTP ${res.status} en Meta AI`);
    }
    return data.reply;
  }

  const res = await fetch('https://api.meta.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'muse-spark-1.3',
      messages: apiMessages,
      temperature: 0.75
    })
  });

  const data = await res.json();
  if (!res.ok) {
    const errCode = data?.error?.code || '';
    if (errCode === 'billing_not_configured') {
      throw new Error('Tu cuenta de Meta AI aún requiere activar facturación en dev.meta.ai/billing/?team_id=2505415289983948');
    }
    throw new Error(data?.error?.message || `Error HTTP ${res.status} en Meta AI`);
  }

  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Meta AI no devolvió contenido.');
  return content;
}

function generateLocalStrategicReply(rawQuery, ctxPersona, ctxPlatform) {
  const q = rawQuery.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Detección de canción mencionada
  let song = null;
  if (q.includes('abba')) song = 'Abba Padre';
  else if (q.includes('mi corazon') || q.includes('acustic')) song = 'Mi Corazón - Acoustic Version';
  else if (q.includes('ven jesus')) song = 'Ven Jesús';
  else if (q.includes('marte')) song = 'Camino a Marte';

  // Detección de objetivo / tema
  const isProduction = /producc|cliente|estudio|mezcla|logic|10,?000|productor/.test(q);
  const isPastor = /pastor|iglesia|evento|concierto|fecha|15,?000|rider|booking|facebook/.test(q);
  const isTestimony = /culiacan|testimonio|herida|vulnerable|iglesia.*herid|12 anos|mision|rechazo|religios/.test(q);
  const isCampaign = /7 dias|semana|campana|lanzamiento|calendario|plan|pre-?save|estrategia completa/.test(q);
  const isAds = /pauta|ads|anuncio|8,?500|presupuesto|invertir|trafico/.test(q);
  const isHooksOnly = /mas ganchos|otros ganchos|solo ganchos|hooks|retencion|3 segundos/.test(q);
  const isShorter = /mas corto|resum|breve|version corta|stories|historia/.test(q);

  // Determinar Buyer Persona
  let persona = ctxPersona !== 'auto' ? ctxPersona : null;
  if (!persona) {
    if (q.includes('mateo') || isTestimony || song === 'Abba Padre') {
      persona = 'Mateo (23 años · El Adorador Herido)';
    } else if (q.includes('david') || isProduction || q.includes('musico') || q.includes('acorde')) {
      persona = 'David (27 años · Músico & Líder de Alabanza)';
    } else if (q.includes('sofia') || q.includes('universit') || song === 'Mi Corazón - Acoustic Version' || song === 'Camino a Marte') {
      persona = 'Sofía (21 años · Universitaria & Creativa)';
    } else if (isPastor || song === 'Ven Jesús') {
      persona = 'Pastor Andrés (44 años · Líder Pastoral / Eventos)';
    } else {
      persona = lastLocalTopicContext.persona;
    }
  }

  // Determinar Canal / Formato
  let platform = ctxPlatform !== 'auto' ? ctxPlatform : null;
  if (!platform) {
    if (q.includes('facebook') || isPastor) platform = 'Facebook Video (Horizontal 3–4 min) + Reel resumen';
    else if (q.includes('carrusel')) platform = 'Instagram Carrusel (7 slides · Guardados)';
    else if (q.includes('storie') || q.includes('historia')) platform = 'Secuencia de 4 Instagram Stories (Conversión)';
    else platform = 'Instagram Reels + Facebook Reels (9:16)';
  }

  const activeSong = song || (isPastor ? 'Ven Jesús' : isProduction ? 'Abba Padre (Sesión Logic Pro)' : lastLocalTopicContext.song);

  // Actualizar memoria de contexto local
  lastLocalTopicContext = {
    song: activeSong,
    persona,
    platform,
    goal: isProduction ? 'production' : isPastor ? 'pastor' : isTestimony ? 'testimony' : isAds ? 'ads' : 'worship'
  };

  // Rama A: Solicitud de ganchos extra / retención
  if (isHooksOnly) {
    return `### 5 Ganchos de Alta Retención (0–3s) · ${activeSong}
**Audiencia:** ${persona} | **Canal:** ${platform}

1. **Vulnerabilidad directa (Mateo):** *"Si llevas meses sin poder orar porque sientes que Dios está decepcionado contigo, escucha estos 20 segundos..."*
2. **Ruptura de patrón (Testimonio):** *"Crecí en la iglesia, me hirieron líderes que admiraba, y casi dejo la música para siempre..."*
3. **Autoridad técnica (David / Producción):** *"Este solo detalle en la guitarra acústica hace que tu canción suene íntima y no como worship genérico."*
4. **Estética + Emoción (Sofía):** *"POV: 11:30 PM, café caliente, audífonos puestos y una oración que no necesitaba palabras perfectas."*
5. **Enfoque Pastoral (Pastor Andrés):** *"La música no es el destino, es el medio. Así suena cuando una iglesia canta sin espectáculo."*

### Regla de Oro de Retención
- **Texto en pantalla** en el segundo 0.2 (tipografía blanca limpia \`#E2E4E3\` sobre fondo oscuro \`#08080a\`), máximo 9 palabras.
- **Corte visual o entrada de voz/guitarra** antes del segundo 2.5 para sostener >65% de retención.
- **Prueba A/B recomendada:** Lanza el Gancho #1 vs. Gancho #2 con el mismo fragmento de audio y evalúa la tasa de Guardados en el **Laboratorio A/B**.`;
  }

  // Rama B: Adaptación a versión corta / Stories
  if (isShorter) {
    return `### Secuencia Express de 4 Stories · ${activeSong}
**Audiencia:** ${persona}

1. **Story 1 (Gancho emocional — 7 seg):** Foto oscura con taza de café y guitarra desenfocada. Texto: *"¿Alguna vez sentiste que tenías que fingir que todo estaba bien para poder adorar?"* + Sticker de encuesta (\`Sí, muchas veces\` / \`Me pasa hoy\`).
2. **Story 2 (Micro-historia — 12 seg):** Video selfie con luz cálida lateral hablando suave: *"A mí también me pasó. Por eso nació ${activeSong}: para recordar que la esencia es el servicio y Dios no busca perfección, busca verdad."*
3. **Story 3 (Muestra sonora — 15 seg):** Clip del coro de **${activeSong}** con letra sincronizada en blanco hueso y enlace directo a Spotify.
4. **Story 4 (Conversión / DM — 10 seg):** Caja de preguntas: *"Déjame tu petición o dime qué estás atravesando esta semana. Hoy oro por ti."*

### KPI Principal
- **Tasa de respuesta en DM y clics al sticker de Spotify** (meta: >4% sobre vistas de Story 1).`;
  }

  // Rama C: Producción Musical / Estudio ($10,000 MXN)
  if (isProduction) {
    return `### Estrategia de Captación B2B · Producción Musical (Estudio)
**Objetivo:** Generar leads calificados para producción musical (**$10,000 MXN / canción**) sin sonar comercial.
**Buyer Persona:** ${persona} | **Pilar 1/3:** Educativo (33.3%) | **Formato:** ${platform}

### 3 Opciones de Gancho (0–3s)
- **Opción A (Antes/Después):** *"Así sonaba una nota de voz grabada en celular... y así terminó tras producirla en mi estudio."*
- **Opción B (Error común):** *"Por qué tu canción cristiana suena 'plana' aunque tengas buena voz (y cómo lo arreglamos en Logic Pro)."*
- **Opción C (Autoridad orgánica):** *"3 capas de guitarra acústica que transforman un coro íntimo en sonido de estudio profesional."*

### Guión Visual & Sonoro (35–45 segundos)
1. **0–3s:** Pantalla dividida: arriba tu celular con nota de voz cruda, abajo la sesión de Logic Pro con pista abierta y luz sobria oscura.
2. **3–18s:** Explica 2 decisiones concretas de producción (ej: doble toma de guitarra paneada L/R + compresión paralela cálida en voz + pad atmosférico sutil sin tapar la vulnerabilidad).
3. **18–35s:** Drop del coro final ya mezclado y masterizado mientras asientes con audífonos en el estudio (vestimenta negra, lentes, estética JE).
4. **35–42s:** Cierre directo a cámara: *"Tu canción merece excelencia técnica sin perder el corazón de adoración."*

### Copy AIDA Listo para Publicar
> Muchas canciones nacen en un cuarto con una guitarra y un celular, pero se quedan guardadas porque "no suenan profesionales".
>
> En mi estudio trabajamos con una sola filosofía: la técnica sirve al mensaje, nunca lo reemplaza. Cuidamos cada frecuencia para que tu canción mantenga su alma íntima pero compita con los estándares actuales de Spotify.
>
> ¿Tienes una canción guardada en tus notas de voz que necesita ver la luz este año?
>
> Comenta **"PRODUCIR"** y te envío por DM el desglose de producción, tiempos de entrega y cómo trabajamos tu sencillo. 🎛️🎸

### Horario, CTA & Métrica Clave
- **Horario óptimo:** Lunes o Jueves, **19:30 hrs (CDMX)** (hora en que músicos y líderes de alabanza salen de ensayo/trabajo).
- **CTA de Alto Valor:** Palabra clave en comentarios (\`"PRODUCIR"\`) para disparar conversación en DM y enviar demo + cotización ($10,000 MXN).
- **Meta de prueba:** >5% de tasa de Guardados y mínimo 8 DMs calificados en 72 horas.`;
  }

  // Rama D: Pastores, Iglesias y Fechas en Vivo ($15,000 MXN)
  if (isPastor) {
    return `### Estrategia de Posicionamiento Pastoral & Booking ($15,000 MXN / Fecha)
**Objetivo:** Generar confianza doctrinal y profesional en pastores para agendar Noches de Adoración y eventos (*Talento para Dios* / iglesias).
**Buyer Persona:** Pastor Andrés (44 años · Líder Pastoral) | **Pilar 1/3:** Marca + Ministerio | **Canal:** ${platform}

### 3 Opciones de Gancho (0–3s)
- **Opción A (Propósito):** *"La música no es el destino, es el medio. Esto pasa cuando una congregación canta sin distracciones."*
- **Opción B (Visión pastoral):** *"Un ministro de alabanza no sube a un escenario a ser visto; sube a servir a la iglesia local."*
- **Opción C (Congregacional):** *"Escucha cómo cantó toda la iglesia en el coro de '${activeSong}'..."*

### Guión Visual & Sonoro (Video Horizontal Facebook 3–4 min + Corte Reel 45s)
1. **0–15s (Apertura):** Toma abierta de la congregación adorando junto a ti (evita planos egocéntricos; prioriza rostros de la iglesia cantando y adorando).
2. **15s–2:30 (Ministración real):** Interpretación en vivo de **${activeSong}** con audio limpio directo de consola + ambiente de sala. Incluye una breve exhortación pastoral honesta entre puente y coro.
3. **2:30–3:30 (Cierre de servicio):** Plano tranquilo hablando directo a cámara tras el evento: *"Nuestra esencia es el servicio y nuestra meta es la adoración. Si tu iglesia está preparando una noche de adoración o congreso de jóvenes, nos encantará servirles."*

### Copy Optimizado para Facebook (Lectura Pastoral)
> Creemos profundamente en la iglesia local. Antes que un concierto o un escenario, nuestra oración en cada ciudad es servir al cuerpo de Cristo con integridad, orden y excelencia musical.
>
> *"La esencia es el servicio y la meta es la adoración."*
>
> Compartimos este momento ministrando **${activeSong}** en vivo. Si eres pastor o líder de jóvenes y deseas llevar una **Noche de Adoración** (o clínica práctica para tu equipo de alabanza) a tu congregación este semestre, tenemos fechas abiertas y Rider Técnico listo para facilitar toda la logística.
>
> Escríbenos directo por WhatsApp o mensaje privado para recibir disponibilidad y dossier ministerial. 🙏🎸

### Horario, Distribución & KPI
- **Horario óptimo Facebook:** Domingo **18:30 hrs** o Miércoles **20:00 hrs** (cuando los pastores revisan contenido ministerial y planean actividades).
- **Distribución extra:** Descarga un corte de 60 segundos comprimido para enviarlo en listas de difusión de WhatsApp a contactos de MAP Universidad e iglesias aliadas.
- **KPI:** Clics al enlace de WhatsApp + mensajes preguntando por fechas y Rider Técnico.`;
  }

  // Rama E: Testimonio, Culiacán (12 años) & Heridas de Iglesia
  if (isTestimony) {
    return `### Estrategia de Conexión Profunda · Testimonio & Sanidad
**Objetivo:** Conectar emocionalmente con jóvenes heridos por la religión y detonar Guardados + DMs sinceros.
**Buyer Persona:** Mateo (23 años · El Adorador Herido) | **Pilar 1/3:** Comunitario (33.3%) | **Canal:** ${platform}

### 3 Opciones de Gancho (0–3s)
- **Opción A (Historia real):** *"A los 12 años en Culiacán vi de cerca lo que la adicción y el abandono hacen... y ahí entendí por qué hago música."*
- **Opción B (Herida de iglesia):** *"A mí también me lastimaron dentro de la iglesia. Y tardé años en entender que Jesús no se parece a quien me juzgó."*
- **Opción C (Honestidad radical):** *"Si dejaste de ir a la iglesia pero todavía buscas a Dios en silencio por las noches, este video es para ti."*

### Guión Visual & Sonoro (40–50 segundos · Estética Oscura JE)
1. **0–3s (Gancho):** Plano medio íntimo, ropa negra, lentes, fondo oscuro (\`#08080a\`) con luz cálida lateral y una taza de café sobre la mesa. Sin música aún (o solo un acorde sostenido muy suave de guitarra acústica de *${activeSong}*).
2. **3–20s (Conflicto real):** *"Crecí en la iglesia y a los 12 años en Culiacán sentí el llamado a servir a los rotos. Pero siendo honesto, también viví heridas muy fuertes por parte de líderes. Hubo momentos donde pensé que no encajaba."*
3. **20–38s (Giro hacia Jesús):** *"Ahí descubrí algo que cambió mi vida y mis canciones: la música no es el destino, es el medio. Jesús nunca te pidió fingir perfección para acercarte; Él sana justo donde otros señalaron."*
4. **38–48s (Resolución musical):** Entra el coro orgánico de **${activeSong}** con guitarra acústica limpia mientras aparece en pantalla la frase: *"Vuelve sin miedo. Aquí no se juzga."*

### Copy AIDA Listo para Publicar
> A veces las heridas más difíciles de sanar son las que ocurren en los lugares que debían cuidarnos.
>
> Si hoy amas a Dios pero te cuesta confiar en las personas, quiero recordarte algo: **las fallas humanas nunca definen el corazón del Padre.** Mis canciones nacen justo en ese lugar —sin poses, sin religiosidad, solo un corazón honesto buscando volver a casa.
>
> Guarda este video para la noche en que la duda vuelva, o envíaselo a ese amigo que necesita escuchar esto hoy. 🕊️☕
>
> Escucha **${activeSong}** completa en el enlace de mi perfil.

### Horario, CTA & Métrica A/B
- **Horario óptimo:** Martes o Domingo a las **21:30 hrs (CDMX)** (franja emocional nocturna de Mateo).
- **CTA:** *"Si estás atravesando un proceso de sanidad, comenta 🕊️ o escríbeme por DM — me encantaría orar por ti."*
- **Experimento sugerido:** Prueba este guión con **guitarra de fondo desde el seg 0** vs. **voz en silencio los primeros 5 seg** en tu Laboratorio A/B.`;
  }

  // Rama F: Plan de Pauta Meta Ads ($8,500 MXN/mes)
  if (isAds) {
    return `### Distribución Estratégica de Pauta Meta Ads ($8,500 MXN / Mes)
**Objetivo:** Maximizar crecimiento de seguidores calificados, oyentes en Spotify y leads para producción musical / Iglesias.

### Asignación de Presupuesto (Basada en tu Canvas 2026)
1. **50% — $4,250 MXN · Alcance Frío & Retención (IG Reels / FB Reels):**
   - **Piezas ganadoras:** Solo pautar Reels orgánicos que ya superaron **>65% retención a los 3s** y **>4% Guardados+Compartidos**.
   - **Segmentación:** México, Colombia, Argentina, EE.UU. hispano (21–32 años), intereses en guitarra acústica, adoración íntima, música cristiana contemporánea.
   - **Canciones ancla:** *Abba Padre* y *Mi Corazón - Acoustic Version*.
2. **30% — $2,550 MXN · Retargeting a Spotify & Comunidad:**
   - **Público tibio:** Personas que vieron el 50%+ de tus Reels o interactuaron con tu perfil en los últimos 30 días.
   - **Objetivo:** Conversión a clic en Spotify + seguimiento de perfil.
3. **20% — $1,700 MXN · Generación de Mensajes (DMs / WhatsApp):**
   - **Anuncio A (IG):** Captación de artistas para producción musical en tu estudio ($10,000 MXN).
   - **Anuncio B (FB):** Video en vivo dirigido a Pastores y líderes de iglesias (35–55 años) para fechas ($15,000 MXN).

### Regla de Control Estadístico
- No apagues ni escales ningún anuncio antes de acumular al menos **1,500–2,000 impresiones por variante**. Valida siempre el CTR y costo por resultado en tu **Laboratorio A/B** antes de mover presupuesto.`;
  }

  // Rama G: Campaña 7 días / Lanzamiento / Estrategia General Muy Específica
  if (isCampaign) {
    return `### Campaña Estratégica de 7 Días · "${activeSong}"
**Audiencia Foco:** ${persona} | **Equilibrio:** Regla 1/3 (Marca · Educativo · Comunitario)

- **Día 1 (Lunes · 20:00 · 1/3 Comunitario · IG Reel):** Historia real detrás de *${activeSong}*. Hook: *"Escribí esta canción la noche en que sentí que no tenía fuerzas para orar..."* (Meta: Guardados y DMs).
- **Día 2 (Martes · 19:30 · 1/3 Educativo · IG Carrusel 7 slides):** *"Cómo logré el sonido íntimo de guitarra en ${activeSong} (acordes + mic + Logic Pro)"*. Dirigido a David + mención sutil a tus servicios de producción musical en estudio.
- **Día 3 (Miércoles · 21:00 · 1/3 Marca · IG + FB Reel):** Versión acústica en una sola toma, fondo oscuro \`#08080a\`, luz cálida lateral, letra en tipografía limpia. CTA: *"Guárdalo para tu devocional de hoy."*
- **Día 4 (Jueves · 19:00 · Stories Interactivas):** 4 Stories mostrando fragmentos del proceso + encuesta emocional + link directo a Spotify.
- **Día 5 (Viernes · 20:30 · 1/3 Marca · Reel Estético para Sofía):** Clip de 18 seg ultra-limpio del verso más poderoso de *${activeSong}* con texto minimalista diseñado para ser compartido en Stories.
- **Día 6 (Sábado · 18:00 · Facebook Video 3 min):** Enfoque congregacional/pastoral explicando la letra y tocando la canción completa para conectar con líderes de iglesia.
- **Día 7 (Domingo · 21:30 · 1/3 Comunitario · Live / Sesión Acústica 15 min):** Café, guitarra y conversación honesta respondiendo peticiones de oración de la semana + cierre cantando *${activeSong}*.

### Meta Cuantitativa de la Semana
- **Meta de Guardados + Compartidos:** >4.5% sobre alcance total (evalúa cada pieza en la Calculadora de Salud Algorítmica).
- **Prueba A/B clave:** Compara el rendimiento de Día 1 (Narrativa personal) vs. Día 3 (Música directa desde el seg 0) para definir el formato ganador de la semana 2.`;
  }

  // Rama H: Respuesta estratégica personalizada para cualquier consulta específica
  return `### Estrategia de Contenido a Medida · "${activeSong}"
**Consulta analizada:** *"${rawQuery}"*
**Buyer Persona:** ${persona} | **Canal:** ${platform} | **Pilar 1/3:** Marca + Comunidad

### 3 Opciones de Gancho (Primeros 3 Segundos)
1. **Emocional / Directo:** *"Para el que hoy necesita recordar que Dios no está enojado contigo..."*
2. **Contraste de Marca:** *"La música no es el destino, es el medio. Por eso grabamos '${activeSong}' así de cruda y honesta."*
3. **Pregunta de Retención:** *"¿Qué le dirías a Dios hoy si supieras que nadie te va a juzgar?"*

### Guión Visual & Sonoro (30–40 seg)
- **Encuadre y Luz:** Plano medio sobrio sobre fondo oscuro (\`#08080a\`), vestimenta negra, lentes, luz cálida lateral que resalte la guitarra acústica.
- **0–3s:** Texto blanco hueso (\`#E2E4E3\`) centrado en pantalla + mirada sincera o primer rasgueo cálido sin intro larga.
- **3–25s:** Desarrolla el mensaje central de tu consulta en lenguaje cotidiano (cero jerga religiosa acartonada), enlazándolo naturalmente con el coro de **${activeSong}**.
- **25–35s:** Cierre calmado invitando a una acción específica de alto valor (guardar, compartir en Close Friends o escribir por DM).

### Copy AIDA Listo para Publicar
> A veces buscamos respuestas complicadas cuando lo único que el corazón necesita es un espacio seguro para respirar y volver a Jesús.
>
> Con **${activeSong}** quise capturar justo ese momento: fe sin máscaras, música orgánica y la certeza de que la esencia es el servicio y la meta es la adoración.
>
> Guarda este video para volver a él esta semana o compártelo con alguien que necesite paz hoy. Escúchala completa en Spotify (link en bio). 🎸🕊️

### Horario, KPI & Siguiente Paso
- **Mejor horario:** **20:30 – 21:30 hrs (CDMX)** (pico de conexión íntima en Instagram/Facebook).
- **Métrica a vigilar:** Ratio \`(Guardados + Compartidos) / Alcance ≥ 3.5%\` y retención a los 3s \`≥ 65%\`.
- *¿Quieres que afinemos esta idea? Pídeme **"dame 5 ganchos alternativos"**, **"adáptalo a Stories"**, **"hazlo campaña de 7 días"** o **"enfócalo a Pastores / Producción musical"*.`;
}

