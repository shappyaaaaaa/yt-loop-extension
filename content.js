let loopEnabled = false;
let btn = null;

// 自动跳过广告
setInterval(() => {
  const video = document.querySelector('video');
  const skipBtn = document.querySelector('.ytp-skip-ad-button') ||
    document.querySelector('.ytp-ad-player-overlay-layout__skip-or-preview-container button');

  if (skipBtn) {
    // 方法1: 直接跳到视频结尾，触发广告结束
    const adVideo = document.querySelector('.ad-showing video') ||
                    (document.querySelector('.ad-showing') && video);
    if (adVideo) {
      adVideo.currentTime = adVideo.duration;
    }
  }
}, 500);

function createButton() {
  btn = document.createElement('button');
  btn.textContent = '🔁 循环: 关';
  btn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    z-index: 9999;
    background: rgba(0,0,0,0.8);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    font-size: 14px;
    cursor: pointer;
  `;
  btn.addEventListener('click', toggleLoop);
  document.body.appendChild(btn);
}

function toggleLoop() {
  const video = document.querySelector('video');
  if (!video) return;

  loopEnabled = !loopEnabled;
  video.loop = loopEnabled;
  btn.textContent = loopEnabled ? '🔁 循环: 开' : '🔁 循环: 关';
  btn.style.background = loopEnabled ? 'rgba(255,0,0,0.85)' : 'rgba(0,0,0,0.8)';
}

// YouTube 是单页应用，URL 变化时重新初始化
let lastUrl = '';
const observer = new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    if (btn) btn.remove();
    loopEnabled = false;
    setTimeout(() => {
      if (location.pathname === '/watch') createButton();
    }, 1500);
  }
});

observer.observe(document.body, { childList: true, subtree: true });

if (location.pathname === '/watch') {
  setTimeout(createButton, 1500);
}
