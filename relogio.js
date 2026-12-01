(function () {
  if (document.getElementById('relogio-virtual')) return;
  const style = document.createElement('style');
  style.textContent = `
    #relogio-virtual {
      position: fixed;
      top: 12px;
      right: 12px;
      z-index: 10000;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(11, 11, 16, 0.82);
      color: #fff;
      border: 2px solid #d90429;
      box-shadow: 0 0 0 2px rgba(18, 63, 140, 0.55), 0 6px 16px rgba(0,0,0,0.35);
      font-family: "Oswald", "Segoe UI", Arial, sans-serif;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 1px;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      pointer-events: none;
      user-select: none;
    }
    @media (max-width: 600px) {
      #relogio-virtual { top: 8px; right: 8px; font-size: 12px; padding: 5px 8px; }
    }
  `;
  document.head.appendChild(style);

  const el = document.createElement('div');
  el.id = 'relogio-virtual';
  el.setAttribute('aria-label', 'Relógio');
  document.body.appendChild(el);

  function atualizar() {
    const agora = new Date();
    el.textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  atualizar();
  setInterval(atualizar, 1000);
})();
