import css from "./effect-css.json";

const interactions = `
(() => {
  const root = document.currentScript.previousElementSibling;
  root.querySelectorAll('.fx-ripple').forEach(el => el.addEventListener('click', () => {
    el.classList.remove('is-rippling'); void el.offsetWidth; el.classList.add('is-rippling');
  }));
  root.querySelectorAll('.fx-menu-pill, .fx-menu-underline').forEach(menu => menu.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    menu.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button));
  })));
  root.querySelectorAll('.fx-menu-expand').forEach(menu => menu.querySelector('button').addEventListener('click', () => menu.classList.toggle('open')));
  root.querySelectorAll('.fx-image-compare').forEach(el => el.querySelector('input').addEventListener('input', event => {
    el.querySelector('.compare-after').style.width = event.target.value + '%';
    el.querySelector('.compare-line').style.left = event.target.value + '%';
  }));
  root.querySelectorAll('.fx-scroll-reveal').forEach(el => el.addEventListener('scroll', () => el.classList.add('scrolled')));
  root.querySelectorAll('.fx-scroll-progress').forEach(el => el.addEventListener('scroll', () => {
    el.style.setProperty('--progress', (el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight) * 100) + '%');
  }));
  root.querySelectorAll('.fx-spotlight, .fx-cursor-follow, .fx-cursor-spot, .fx-tilt-zone').forEach(el => {
    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect(); const x = event.clientX - rect.left; const y = event.clientY - rect.top;
      el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px');
      el.style.setProperty('--rx', ((y / rect.height - .5) * -12) + 'deg');
      el.style.setProperty('--ry', ((x / rect.width - .5) * 12) + 'deg');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });
})();`;

export function exportEffect(markup: string, accent: string, speed: number, size: number) {
  return `<style>
.effectary-demo{--accent:${accent};--custom-accent:${accent};--custom-speed:${speed}s;--font-geist-mono:monospace;--serif:Georgia,serif;display:grid;place-items:center;width:100%;min-height:280px;padding:24px;color:${accent};font-family:Arial,sans-serif;font-size:${size}px;font-weight:750;text-align:center;letter-spacing:-.055em}
.effectary-demo *,.effectary-demo *::before,.effectary-demo *::after{box-sizing:border-box}
.effectary-demo button,.effectary-demo input{font:inherit}
.effectary-demo button{cursor:pointer}
.effectary-demo p{margin:0}
${css}
@media(prefers-reduced-motion:reduce){.effectary-demo *,.effectary-demo *::before,.effectary-demo *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition:none!important}}
</style>
<div class="effectary-demo">${markup}</div>
<script>${interactions}</script>`;
}
