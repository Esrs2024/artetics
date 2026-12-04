
    (function(){
            var PROJECTS = {
        concluida: {
          title: 'Moradia — Fachada terminada',
          photos: [
            { src:'images/img-001.jpg', alt:'Moradia concluída com fachada branca revestida em sistema ETICS, estores escuros, ripado de madeira e relvado verde', cap:'Moradia concluída com fachada branca revestida em sistema ETICS, estores escuros, ripado de madeira e relvado verde' },
            { src:'images/img-002.jpg', alt:'Moradia concluída com fachada branca em capoto, grandes vãos envidraçados e piscina', cap:'Moradia concluída com fachada branca em capoto, grandes vãos envidraçados e piscina' },
            { src:'images/img-007.jpg', alt:'Moradia concluída vista da rua, com fachada branca, revestimento de madeira e vedação', cap:'Moradia concluída vista da rua, com fachada branca, revestimento de madeira e vedação' },
            { src:'images/img-008.jpg', alt:'Parede com revestimento imitação madeira e pérgola escura com sombras sobre o caminho', cap:'Parede com revestimento imitação madeira e pérgola escura com sombras sobre o caminho' },
            { src:'images/img-009.jpg', alt:'Fachada concluída em branco e cinzento, com estores escuros e revestimento imitação madeira', cap:'Fachada concluída em branco e cinzento, com estores escuros e revestimento imitação madeira' },
            { src:'images/img-010.jpg', alt:'Esquina de moradia concluída combinando fachada branca e revestimento imitação madeira', cap:'Esquina de moradia concluída combinando fachada branca e revestimento imitação madeira' },
            { src:'images/img-011.jpg', alt:'Detalhe de janela de caixilho escuro com reflexo de pinheiros e aplique de parede', cap:'Detalhe de janela de caixilho escuro com reflexo de pinheiros e aplique de parede' },
            { src:'images/img-012.jpg', alt:'Fachada concluída em branco, com janela de caixilho escuro e estore enrolável', cap:'Fachada concluída em branco, com janela de caixilho escuro e estore enrolável' },
          ]
        },
        capoto: {
          title: 'Capoto — Placas de isolamento',
          photos: [
            { src:'images/img-003.jpg', alt:'Placas de isolamento ETICS já fixadas à fachada, com os pontos de fixação bem visíveis', cap:'Placas de isolamento ETICS já fixadas à fachada, com os pontos de fixação bem visíveis' },
            { src:'images/img-004.jpg', alt:'Fachada com placas de isolamento aplicadas junto à pérgola de betão', cap:'Fachada com placas de isolamento aplicadas junto à pérgola de betão' },
            { src:'images/img-005.jpg', alt:'Placas de isolamento ETICS aplicadas nas fachadas do pátio, junto às escadas da piscina em construção', cap:'Placas de isolamento ETICS aplicadas nas fachadas do pátio, junto às escadas da piscina em construção' },
            { src:'images/img-006.jpg', alt:'Esquina de moradia com placas de isolamento ETICS e andaime montado para a aplicação', cap:'Esquina de moradia com placas de isolamento ETICS e andaime montado para a aplicação' },
            { src:'images/img-013.jpg', alt:'Fachada com placas de isolamento ETICS e pontos de fixação, com grandes vãos de janela em tijolo visto', cap:'Fachada com placas de isolamento ETICS e pontos de fixação, com grandes vãos de janela em tijolo visto' },
            { src:'images/img-014.jpg', alt:'Fachada com placas de isolamento ETICS, andaimes e tubos, durante a aplicação do sistema', cap:'Fachada com placas de isolamento ETICS, andaimes e tubos, durante a aplicação do sistema' },
            { src:'images/img-015.jpg', alt:'Moradia em obra com placas de isolamento brancas, andaime e palete de sacos de argamassa', cap:'Moradia em obra com placas de isolamento brancas, andaime e palete de sacos de argamassa' },
          ]
        },
        base: {
          title: 'Camada de base',
          photos: [
            { src:'images/img-016.jpg', alt:'Parede com camada de base cinzenta sob a pérgola de betão, com as sombras das vigas projetadas na fachada', cap:'Parede com camada de base cinzenta sob a pérgola de betão, com as sombras das vigas projetadas na fachada' },
            { src:'images/img-017.jpg', alt:'Fachada em camada de base cinzenta, com betoneira e carrinha de obra ao fundo', cap:'Fachada em camada de base cinzenta, com betoneira e carrinha de obra ao fundo' },
            { src:'images/img-018.jpg', alt:'Muro com lâminas verticais de betão junto à pérgola, ainda em fase de obra', cap:'Muro com lâminas verticais de betão junto à pérgola, ainda em fase de obra' },
            { src:'images/img-019.jpg', alt:'Dois trabalhadores da Artetics, de costas, a trabalhar na fachada em obra', cap:'Dois trabalhadores da Artetics, de costas, a trabalhar na fachada em obra' },
            { src:'images/img-020.jpg', alt:'Moradia de dois pisos em estrutura de betão, com oliveira em primeiro plano', cap:'Moradia de dois pisos em estrutura de betão, com oliveira em primeiro plano' },
          ]
        }
      };

      /* Header on scroll */
      var header = document.getElementById('siteHeader');
      function onScroll(){ header.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.72); }
      window.addEventListener('scroll', onScroll, { passive:true });
      onScroll();

      /* Gentle reveal — content is visible by default; only elements far below
         the fold are pre-hidden and observed, and a safety timer reveals
         everything after a few seconds no matter what. */
      var revealEls = document.querySelectorAll('.reveal');
      if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        try {
          var io = new IntersectionObserver(function(entries){
            entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
          }, { threshold:.12 });
          revealEls.forEach(function(el){
            if(el.getBoundingClientRect().top > window.innerHeight * 0.92){
              el.classList.add('pre');
              io.observe(el);
            }
          });
          setTimeout(function(){
            revealEls.forEach(function(el){ el.classList.add('in'); });
          }, 6000);
        } catch(err) {
          revealEls.forEach(function(el){ el.classList.remove('pre'); });
        }
      }

      /* Gallery */
      var gallery   = document.getElementById('gallery');
      var gImg      = document.getElementById('galleryImg');
      var gTitle    = document.getElementById('galleryTitle');
      var gCount    = document.getElementById('galleryCount');
      var gCaption  = document.getElementById('galleryCaption');
      var gSub      = document.getElementById('gallerySub');
      var stage     = document.getElementById('galleryStage');
      var current   = null;
      var index     = 0;
      var lastFocus = null;
      var touchX    = 0;

      function two(n){ return (n < 10 ? '0' : '') + n; }

      function render(){
        var photo = current.photos[index];
        gImg.classList.remove('show');
        var pre = new Image();
        pre.onload = function(){
          gImg.src = photo.src;
          gImg.alt = photo.alt;
          requestAnimationFrame(function(){ gImg.classList.add('show'); });
        };
        pre.onerror = function(){
          gImg.src = photo.src;
          gImg.alt = photo.alt;
          gImg.classList.add('show');
        };
        pre.src = photo.src;
        gCaption.textContent = photo.cap;
        gCount.textContent = two(index + 1) + ' / ' + two(current.photos.length);
        gSub.textContent = current.title;
        /* preload neighbours */
        [index + 1, index - 1].forEach(function(i){
          var j = (i + current.photos.length) % current.photos.length;
          var im = new Image(); im.src = current.photos[j].src;
        });
      }

      function openGallery(key, trigger){
        current = PROJECTS[key];
        if(!current) return;
        index = 0;
        lastFocus = trigger || document.activeElement;
        gTitle.textContent = current.title;
        gallery.classList.add('open');
        gallery.setAttribute('aria-hidden','false');
        document.body.classList.add('locked');
        render();
        document.getElementById('backButton').focus();
      }

      function closeGallery(){
        gallery.classList.remove('open');
        gallery.setAttribute('aria-hidden','true');
        document.body.classList.remove('locked');
        if(lastFocus && lastFocus.focus) lastFocus.focus();
        var target = document.getElementById('projecten');
        if(target) target.scrollIntoView({ block:'start' });
      }

      function step(d){
        index = (index + d + current.photos.length) % current.photos.length;
        render();
      }

      document.querySelectorAll('[data-project]').forEach(function(card){
        card.addEventListener('click', function(){ openGallery(card.getAttribute('data-project'), card); });
      });
      document.getElementById('backButton').addEventListener('click', closeGallery);
      document.getElementById('prevButton').addEventListener('click', function(){ step(-1); });
      document.getElementById('nextButton').addEventListener('click', function(){ step(1); });

      document.addEventListener('keydown', function(event){
        if(!gallery.classList.contains('open')) return;
        if(event.key === 'Escape'){ closeGallery(); }
        else if(event.key === 'ArrowRight'){ step(1); }
        else if(event.key === 'ArrowLeft'){ step(-1); }
      });

      stage.addEventListener('touchstart', function(e){ touchX = e.changedTouches[0].clientX; }, { passive:true });
      stage.addEventListener('touchend', function(e){
        var dx = e.changedTouches[0].clientX - touchX;
        if(Math.abs(dx) > 48){ step(dx < 0 ? 1 : -1); }
      }, { passive:true });
    })();
  