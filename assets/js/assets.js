(function () {
  const style = document.createElement('style');
  style.textContent = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background-color: rgb(10, 21, 14); font-family: 'Montserrat', sans-serif; }
    nav#qnav { position: fixed; top: 8px; left: 50%; transform: translateX(-50%); width: 85vw; height: 48px; background-color: rgba(15, 28, 20, 0.85); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: flex-start; padding: 0 18px; border-radius: 14px; border: 1px solid rgba(60, 130, 80, 0.25); z-index: 9999; gap: 4px; }
    #qlogo { height: 28px; transition: all 0.2s ease-in-out; opacity: 0.9; }
    #qlogo:hover { rotate: -10deg; cursor: pointer; opacity: 1; }
    .nav-home { display: flex; align-items: center; flex-shrink: 0; margin-right: 8px; }
    .right-container { margin-left: auto; display: flex; align-items: center; gap: 2px; }
    .navlink { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 9px; text-decoration: none; transition: background-color 0.18s ease; flex-shrink: 0; }
    .navlink:hover { background-color: rgba(50, 110, 70, 0.3); cursor: pointer; }
    .navlink img { height: 22px; width: 22px; object-fit: contain; opacity: 0.65; transition: opacity 0.18s ease; }
    .navlink:hover img { opacity: 1; }
    .nav-divider { width: 1px; height: 20px; background: rgba(60, 130, 80, 0.2); margin: 0 4px; flex-shrink: 0; }
    #frame-wrapper { position: fixed; top: 0; left: 0; right: 0; bottom: 0; }
    #frame-wrapper iframe { width: 100%; height: 100%; border: none; }
  `;
  document.head.appendChild(style);

  const setup = document.createElement('script');
  setup.src = '/setup.js';
  document.head.appendChild(setup);

  const nav = document.createElement('nav');
  nav.id = 'qnav';
  nav.style.display = 'none';
  nav.innerHTML = `
    <a class="nav-home" href="#" id="home-link">
      <img id="qlogo" src="/assets/images/brand/logo.png">
    </a>
    <div class="right-container">
      <a class="navlink" href="#" data-page="/pages/flashcards.html"><img src="/assets/images/symbols/g.svg"></a>
      <a class="navlink" href="#" data-page="/pages/tools.html"><img src="/assets/images/symbols/t.svg"></a>
      <a class="navlink" href="#" data-page="/pages/media.html"><img src="/assets/images/symbols/m.svg"></a>
      <a class="navlink" href="#" data-page="/pages/music.html"><img src="/assets/images/symbols/mus.svg"></a>
      <div class="nav-divider"></div>
      <a class="navlink" href="#" data-page="/pages/library.html"><img src="/assets/images/symbols/l.svg"></a>
      <a class="navlink" href="#" data-page="/pages/ai.html"><img src="/assets/images/symbols/ai.svg"></a>
      <a class="navlink" href="#" data-page="/pages/settings.html"><img src="/assets/images/symbols/s.svg"></a>
      <a class="navlink" href="#" data-page="/pages/extra.html"><img src="/assets/images/symbols/e.svg"></a>
      <a class="navlink" href="#" data-page="/pages/account.html"><img src="/assets/images/symbols/a.svg"></a>
    </div>
  `;

  const wrapper = document.createElement('div');
  wrapper.id = 'frame-wrapper';
  const iframe = document.createElement('iframe');
  iframe.id = 'main-frame';
  iframe.src = '/academy.html';
  wrapper.appendChild(iframe);

  document.body.appendChild(wrapper);
  document.body.appendChild(nav);

  function navigate(url) {
    iframe.src = url;
  }

  document.getElementById('home-link').addEventListener('click', (e) => {
    e.preventDefault();
    navigate('/pages/home.html');
  });

  document.querySelectorAll('.navlink[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.dataset.page);
    });
  });

  setTimeout(() => {
    navigate('/pages/home.html');
    nav.style.display = 'flex';
    wrapper.style.top = '65px';
  }, 750);
})();