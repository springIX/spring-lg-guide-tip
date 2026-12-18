(function($){
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  $(document).ready(function() {
    
    var winH = $(window).height();
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    // **************** nav ****************
    var $nav = $('#designlg nav[aria-label="본문 섹션 탐색"]');
    var $links = $nav.find('a');
    var sections = ['#STORY', '#DESIGN', '#INTERVIEW', '#INSPIRATION', '#BANNER'];
    var mobileViewport = window.matchMedia('(max-width: 767px)');
    var mobileHeader = document.querySelector('header.header.gnb-new-mo') ||
      document.querySelector('header.header');
    var backBar = mobileHeader && mobileHeader.querySelector('.mobile-nav-wrap.sub-renew-nav-wrap');
    var offsetSource = backBar || mobileHeader;
    var $interviewInfo = $('#INTERVIEW .interview-list .interview-info');
    var movingHeaders = new Set();
    var offsetFrame = 0;

    function getMobileHeaderBottom() {
      if (!mobileViewport.matches || !offsetSource) return 0;

      var style = window.getComputedStyle(offsetSource);
      var rect = offsetSource.getBoundingClientRect();
      if (!rect.height || style.visibility !== 'visible' || rect.top >= window.innerHeight) return 0;
      if (style.position !== 'fixed' && rect.top > 0) return 0;

      return Math.max(0, rect.bottom);
    }

    function syncStickyOffset() {
      if (offsetFrame) return;
      offsetFrame = window.requestAnimationFrame(function() {
        offsetFrame = 0;
        var topGap = getMobileHeaderBottom();

        $nav.css('top', topGap + 'px');
        $interviewInfo.css('top', mobileViewport.matches ? (topGap + ($nav.outerHeight() || 0)) + 'px' : $nav.height() + 'px');

        // Match the rendered header position throughout its CSS transition.
        if (mobileViewport.matches && movingHeaders.size) syncStickyOffset();
      });
    }

    function onHeaderTransition(event) {
      if (event.propertyName !== 'top' || (event.target !== mobileHeader && event.target !== offsetSource)) return;

      if (event.type === 'transitionrun') {
        movingHeaders.add(event.target);
      } else {
        movingHeaders.delete(event.target);
      }
      syncStickyOffset();
    }

    if (mobileHeader) {
      if (typeof MutationObserver !== 'undefined') {
        var headerObserver = new MutationObserver(syncStickyOffset);
        var attributes = {
          attributes: true,
          attributeFilter: ['class', 'style']
        };
        headerObserver.observe(mobileHeader, attributes);
        if (backBar) headerObserver.observe(backBar, attributes);
      }
      if (typeof ResizeObserver !== 'undefined') {
        var sizeObserver = new ResizeObserver(syncStickyOffset);
        sizeObserver.observe(offsetSource);
        if ($nav.length) sizeObserver.observe($nav[0]);
      }
      mobileHeader.addEventListener('transitionrun', onHeaderTransition);
      mobileHeader.addEventListener('transitionend', onHeaderTransition);
      mobileHeader.addEventListener('transitioncancel', onHeaderTransition);
    }

    $(window).on('resize', syncStickyOffset);
    syncStickyOffset();

    function setActiveNav(target) {
      if (!target) return;
      var $targetLink = $nav.find('a[href="' + target + '"]');
      if (!$targetLink.length) return;

      $nav.find('li.active').removeClass('active');
      $targetLink.parent().addClass('active');

      // 스크린리더용 "현재 위치" 정보는 링크에 부여
      $nav.find('a[aria-current]').removeAttr('aria-current');
      $targetLink.attr('aria-current', 'location');
    }

    // 클릭 시 부드럽게 이동
    $links.on('click', function(e) {
      e.preventDefault();
      var target = $(this).attr('href');
      var offsetTop = $(target).offset().top - ($nav.outerHeight() || 0);

      // 클릭 시 즉시 현재 선택 정보 갱신(스크린리더 인지 보강)
      setActiveNav(target);

      $('html, body').animate({ scrollTop: offsetTop }, 600, 'swing',
        function () {

          const $heading = $(target).find('.title').eq(0);

          if ($heading.length) {
            $heading.attr('tabindex', '-1').focus();
          
            // 포커스가 이동하면 제거
            $heading.one('blur', function () {
              $(this).removeAttr('tabindex');
            });
          }
          
        }
      );
    });



    // 스크롤 시 섹션 감지
    $(window).on('scroll', function() {
      var wTop = $(window).scrollTop();
      var current = '';

      sections.forEach(function(id) {
        var $section = $(id);
        // var secTop = $section.offset().top - $(window).innerHeight()/2;
        var secTop = $section.offset().top;
        var bottom = secTop + $section.outerHeight();
    
        // 현재 위치보다 위에 있는 섹션도 on 추가
        if (wTop >= secTop - $(window).innerHeight()/2) {
          if (!$section.hasClass('on')) {
            $section.addClass('on');
          }
        }
    
        // 현재 보이는 섹션 판별
        if (wTop >= secTop-200 && wTop < bottom) {
          current = id;
        }
      });

      // 네비 활성화 표시 — 변경될 때만
      if (current) {
        var $currentLi = $nav.find('a[href="' + current + '"]').parent();
        if (!$currentLi.hasClass('active')) setActiveNav(current);
      }


      syncStickyOffset();
    });

    // 초기 상태에서도 aria-current 동기화
    var $initial = $nav.find('li.active > a').eq(0);
    if ($initial.length) {
      $nav.find('a[aria-current]').removeAttr('aria-current');
      $initial.attr('aria-current', 'location');
    }


    // **************** Disclaimer btn more ****************
    
    $('#designlg').on('click', '.disclaimer button[aria-controls]', function() {
      var $btn = $(this);
      var $disclaimer = $btn.closest('.disclaimer');
      var targetId = $btn.attr('aria-controls');
      var $panel = $('#' + targetId);
      var isOpen = $btn.attr('aria-expanded') === 'true' || $btn.attr('aria-selected') === 'true';
    
      if (isOpen) {
        $btn.attr({'aria-expanded': 'false', 'aria-selected': 'false'});
        $panel.attr('hidden', true);
    
        // ▼ 텍스트/라벨 동기화
        $btn.text('더보기').attr('aria-label', '더보기');
    
      } else {
        $disclaimer.find('button[aria-controls]').attr({'aria-expanded': 'false', 'aria-selected': 'false'});
        $disclaimer.find('.disclaimer-copy').attr('hidden', true);
    
        $btn.attr({'aria-expanded': 'true', 'aria-selected': 'true'});
        $panel.removeAttr('hidden');
    
        // ▼ 텍스트/라벨 동기화
        $btn.text('닫기').attr('aria-label', '닫기');
      }
    });

    (function initVideoToggleControls() {
      var videos = Array.prototype.slice.call(
        document.querySelectorAll('#designlg video')
      );
      if (!videos.length) return;

      var IDLE_HIDE_MS_FINE = 1500;
      var IDLE_HIDE_MS_COARSE = 2000;

      var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
      var mqCoarse = window.matchMedia('(pointer: coarse)');

      function isFine() { return mqFine.matches; }
      function isCoarse() { return mqCoarse.matches; }

      function rafThrottle(fn) {
        var ticking = false;
        return function () {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(function () {
            ticking = false;
            fn();
          });
        };
      }

      function safePlay(video) {
        if (!video || !video.paused) return;
        var p = video.play && video.play();
        if (p && p.catch) p.catch(function () {});
      }

      function safePause(video) {
        if (!video || video.paused) return;
        try { video.pause(); } catch (_) {}
      }

      function getOrCreateToggleButton(video, idx) {
        if (!video.id) video.id = 'designlg-video-' + (idx + 1);

        var btn = document.querySelector(
          '.js-video-toggle[aria-controls="' + video.id + '"]'
        );
        if (btn) return btn;

        var wrap = video.closest('.video-inner-wrap');
        if (!wrap) {
          wrap = video.parentElement;
          if (!wrap) return null;
          wrap.classList.add('video-inner-wrap');
        }

        var control = document.createElement('div');
        control.className = 'controller-wrap video-btn';

        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'js-video-toggle pause';
        btn.setAttribute('aria-controls', video.id);
        btn.setAttribute('data-play-text', 'Play video');
        btn.setAttribute('data-pause-text', 'Pause video');
        btn.setAttribute('aria-label', 'Pause video');

        control.appendChild(btn);
        wrap.appendChild(control);
        return btn;
      }

      videos.forEach(function (video, idx) {
        try {
          video.setAttribute('playsinline', '');
          video.setAttribute('webkit-playsinline', '');
          video.muted = true;
        } catch (_) {}

        var btn = getOrCreateToggleButton(video, idx);
        if (!btn) return;

        var wrap = btn.closest('.video-inner-wrap');
        if (!wrap) return;

        var playText = btn.getAttribute('data-play-text') || 'Play video';
        var pauseText = btn.getAttribute('data-pause-text') || 'Pause video';
        btn.setAttribute('data-play-text', playText);
        btn.setAttribute('data-pause-text', pauseText);

        var hideTimer = 0;
        var lastInputWasPointer = false;

        function clearHideTimer() {
          if (!hideTimer) return;
          clearTimeout(hideTimer);
          hideTimer = 0;
        }

        function showControls() {
          wrap.classList.add('is-controls-visible');
        }

        function hideControls() {
          if (wrap.matches(':focus-within')) return;
          wrap.classList.remove('is-controls-visible');
        }

        function scheduleHide(ms) {
          clearHideTimer();
          hideTimer = setTimeout(hideControls, ms);
        }

        function updateUI() {
          var isPlaying = !video.paused;
          btn.classList.toggle('pause', isPlaying);
          btn.classList.toggle('play', !isPlaying);
          btn.setAttribute('aria-label', isPlaying ? pauseText : playText);

          if (isFine()) {
            showControls();
            scheduleHide(IDLE_HIDE_MS_FINE);
          }
        }

        hideControls();
        updateUI();

        btn.addEventListener('pointerdown', function () {
          lastInputWasPointer = true;
        }, { passive: true });

        btn.addEventListener('keydown', function (e) {
          if (e.key === ' ' || e.key === 'Enter') {
            lastInputWasPointer = false;
            e.preventDefault();
            btn.click();
          }
        });

        btn.addEventListener('click', function (e) {
          e.preventDefault();
          if (video.paused) safePlay(video);
          else safePause(video);

          if (lastInputWasPointer && isFine()) {
            try { btn.blur(); } catch (_) {}
          }

          if (isCoarse()) {
            clearHideTimer();
            hideControls();
            return;
          }

          updateUI();
        });

        wrap.addEventListener('focusin', function () {
          showControls();
          clearHideTimer();
        });

        wrap.addEventListener('focusout', function () {
          scheduleHide(isCoarse() ? IDLE_HIDE_MS_COARSE : IDLE_HIDE_MS_FINE);
        });

        var onMove = rafThrottle(function () {
          if (!isFine()) return;
          showControls();
          scheduleHide(IDLE_HIDE_MS_FINE);
        });
        wrap.addEventListener('mousemove', onMove, { passive: true });
        wrap.addEventListener('mouseleave', hideControls, { passive: true });

        wrap.addEventListener('pointerdown', function () {
          if (!isCoarse()) return;
          showControls();
          scheduleHide(IDLE_HIDE_MS_COARSE);
        }, { passive: true });

        ['play', 'pause', 'ended', 'loadedmetadata'].forEach(function (ev) {
          video.addEventListener(ev, updateUI, { passive: true });
        });
      });
    })();
    
  });
})(jQuery);
