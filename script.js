/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'accent': '#D97A9D',
        'light-primary': '#982155',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#B83B6D',
        'light-on-primary-container': '#FFE5EA',
        'light-secondary': '#934466',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#FF9FC4',
        'light-on-secondary-container': '#7B3152',
        'light-tertiary': '#7D3E52',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#99566B',
        'light-on-tertiary-container': '#FFE5EA',
        'light-error': '#BA1A1A',
        'light-on-error': '#FFFFFF',
        'light-error-container': '#FFDAD6',
        'light-on-error-container': '#93000A',
        'light-background': '#FFF8F9',
        'light-on-background': '#1F1A1D',
        'light-surface': '#FFF8F9',
        'light-surface-dim': '#E2D7DA',
        'light-surface-bright': '#FFF8F9',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#FCF1F4',
        'light-surface-container': '#F6EBEE',
        'light-surface-container-high': '#F0E5E8',
        'light-surface-container-highest': '#EAE0E3',
        'light-on-surface': '#1F1A1D',
        'light-surface-variant': '#F9DBE2',
        'light-on-surface-variant': '#564147',
        'light-outline': '#897177',
        'light-outline-variant': '#DCBFC6',
        'light-inverse-surface': '#342F31',
        'light-inverse-on-surface': '#F9EEF1',
        'light-inverse-primary': '#FFB1C7',
        'light-shadow': '#000000',
        'light-scrim': '#000000',
        'dark-primary': '#FFB1C7',
        'dark-on-primary': '#650032',
        'dark-primary-container': '#B83B6D',
        'dark-on-primary-container': '#FFE5EA',
        'dark-secondary': '#FFB0CD',
        'dark-on-secondary': '#5A1637',
        'dark-secondary-container': '#792F50',
        'dark-on-secondary-container': '#FB9CC1',
        'dark-tertiary': '#FFB1C6',
        'dark-on-tertiary': '#541D31',
        'dark-tertiary-container': '#99566B',
        'dark-on-tertiary-container': '#FFE5EA',
        'dark-error': '#FFB4AB',
        'dark-on-error': '#690005',
        'dark-error-container': '#93000A',
        'dark-on-error-container': '#FFDAD6',
        'dark-background': '#171214',
        'dark-on-background': '#EAE0E3',
        'dark-surface': '#171214',
        'dark-surface-dim': '#171214',
        'dark-surface-bright': '#3D383A',
        'dark-surface-container-lowest': '#110D0F',
        'dark-surface-container-low': '#1F1A1D',
        'dark-surface-container': '#231E21',
        'dark-surface-container-high': '#2E282B',
        'dark-surface-container-highest': '#393336',
        'dark-on-surface': '#EAE0E3',
        'dark-surface-variant': '#564147',
        'dark-on-surface-variant': '#DCBFC6',
        'dark-outline': '#A48A90',
        'dark-outline-variant': '#564147',
        'dark-inverse-surface': '#EAE0E3',
        'dark-inverse-on-surface': '#342F31',
        'dark-inverse-primary': '#A92F61',
        'dark-shadow': '#000000',
        'dark-scrim': '#000000',
      },
      borderRadius: {
        'none': '0px',
        'xs': '2px',
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '6px',
        'lg': '12px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '48px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Fraunces"', 'sans-serif'],
        'headline': ['"Fraunces"', 'sans-serif'],
        'title': ['"Newsreader"', 'sans-serif'],
        'body': ['"Newsreader"', 'sans-serif'],
        'label': ['"Fira Code"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['44px', { lineHeight: '52px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '500' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '500' }],
        'title-md': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.6px', fontWeight: '400' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'seal-break': '320ms',
        'flap-lift': '500ms',
        'letter-unfold': '650ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'seal-break': '0ms',
        'flap-lift': '180ms',
        'letter-unfold': '420ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'seal-break': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'flap-lift': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'letter-unfold': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;

 document.addEventListener('DOMContentLoaded', function () {
(function () {
      var envelopeStage = document.getElementById('envelopeStage');
      var envelopeTrigger = document.getElementById('envelopeTrigger');
      var letterStage = document.getElementById('letterStage');
      var letterSheet = document.getElementById('letterSheet');
      var letterSheen = document.getElementById('letterSheen');
      var openTimer = null;
      var closeTimer = null;
      var isClosing = false;
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var petalLayer = document.getElementById('petalLayer');

      if (petalLayer && !prefersReduced) {
        var petalColors = ['#FFD9E6', '#FFC4DA', '#F7B0CB', '#FFE6F0', '#F4A8C4'];
        var petalCount = 36;
        for (var i = 0; i < petalCount; i++) {
          var petal = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          var size = 12 + (i % 5) * 3;
          var leftPct = ((i * 29 + 7) % 96) + 2;
          var dur = 7.5 + (i % 6) * 1.25;
          var delay = -((i * 1.7) % dur);
          var drift = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)) + 'px';
          var color = petalColors[i % petalColors.length];

          petal.setAttribute('viewBox', '0 0 24 28');
          petal.setAttribute('aria-hidden', 'true');
          petal.classList.add('falling-petal');
          petal.style.left = leftPct + '%';
          petal.style.width = size + 'px';
          petal.style.height = Math.round(size * 1.15) + 'px';
          petal.style.setProperty('--dur', dur.toFixed(2) + 's');
          petal.style.setProperty('--delay', delay.toFixed(2) + 's');
          petal.style.setProperty('--drift', drift);

          var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', 'M12 2 C18 6 22 14 18 22 C15 26 9 26 6 22 C2 14 6 6 12 2 Z');
          path.setAttribute('fill', color);
          petal.appendChild(path);
          petalLayer.appendChild(petal);
        }
      }

      function bind3DTilt(targetEl, sheenEl, maxX, maxY) {
        if (prefersReduced || !targetEl) return;

        targetEl.addEventListener('pointermove', function (e) {
          if (targetEl === letterSheet && (isClosing || letterSheet.getAttribute('data-visible') !== 'true')) return;
          var rect = targetEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (e.clientX - rect.left) / rect.width;
          var y = (e.clientY - rect.top) / rect.height;
          var rotY = (x - 0.5) * maxY * 2;
          var rotX = (0.5 - y) * maxX * 2;
          targetEl.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
          if (sheenEl) {
            sheenEl.style.opacity = '1';
            sheenEl.style.background = 'radial-gradient(circle at ' + (x * 100).toFixed(1) + '% ' + (y * 100).toFixed(1) + '%, rgba(255, 217, 226, 0.35), transparent 60%)';
          }
        });

        targetEl.addEventListener('pointerleave', function () {
          targetEl.style.transform = '';
          if (sheenEl) {
            sheenEl.style.opacity = '0';
          }
        });
      }

      bind3DTilt(envelopeTrigger, null, 8, 10);
      bind3DTilt(letterSheet, letterSheen, 10, 12);

      function openEnvelope() {
        if (envelopeStage.getAttribute('data-state') !== 'closed') return;
        if (closeTimer) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
        isClosing = false;
        envelopeTrigger.style.transform = '';
        envelopeStage.setAttribute('data-state', 'opening');

        var delay = prefersReduced ? 0 : 760;

        openTimer = window.setTimeout(function () {
          envelopeStage.setAttribute('data-state', 'open');
          envelopeStage.hidden = true;
          letterStage.hidden = false;
          window.requestAnimationFrame(function () {
            letterSheet.setAttribute('data-visible', 'true');
          });
        }, delay);
      }

      function closeLetter() {
        if (isClosing || letterStage.hidden) return;
        if (openTimer) {
          window.clearTimeout(openTimer);
          openTimer = null;
        }
        isClosing = true;
        letterSheet.style.transform = '';
        if (letterSheen) letterSheen.style.opacity = '0';
        letterSheet.setAttribute('data-visible', 'false');

        var foldDelay = prefersReduced ? 0 : 520;

        closeTimer = window.setTimeout(function () {
          letterStage.hidden = true;
          envelopeStage.hidden = false;
          envelopeStage.setAttribute('data-state', 'opening');

          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              envelopeStage.setAttribute('data-state', 'closed');
              isClosing = false;
            });
          });
        }, foldDelay);
      }

      envelopeTrigger.addEventListener('click', openEnvelope);
      envelopeTrigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEnvelope();
        }
      });

      letterSheet.addEventListener('click', closeLetter);
      letterSheet.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeLetter();
        }
      });
    })();
 });
// =========================================
// BACKGROUND MUSIC
// =========================================

document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");

    if (!music || !musicToggle) return;

    musicToggle.addEventListener("click", async function () {
        if (music.paused) {
            try {
                await music.play();
                musicToggle.textContent = "♫ Pause Music";
            } catch (error) {
                console.error("Music playback failed:", error);
            }
        } else {
            music.pause();
            musicToggle.textContent = "♫ Play Music";
        }
    });
});