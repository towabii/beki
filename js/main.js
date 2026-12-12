// ==================== フォールバック画像（画像未配置時用） ====================
function createFallbackLogo() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#f7f6f2"/><text x="48" y="76" font-size="62" font-weight="800" text-anchor="middle" fill="#111315" font-family="serif">冪</text><text x="92" y="45" font-size="18" font-weight="600" text-anchor="middle" fill="#111315" font-family="serif">べ</text><text x="92" y="68" font-size="18" font-weight="600" text-anchor="middle" fill="#111315" font-family="serif">き</text><rect x="78" y="78" width="16" height="16" rx="2" fill="#b83a2b"/><text x="50" y="108" font-size="13" font-weight="600" letter-spacing="4" text-anchor="middle" fill="#111315" font-family="sans-serif">BEKI</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function createPlaceholderImg(label, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eeece6"/><path d="M 80 430 C 320 425, 580 370, 720 70" stroke="${color}" stroke-opacity="0.28" stroke-width="3" fill="none"/><text x="400" y="245" font-size="25" font-weight="700" text-anchor="middle" fill="#111315" font-family="serif">${label}</text><text x="400" y="280" font-size="12" text-anchor="middle" fill="#5f6368" font-family="monospace">IMAGE PLACEHOLDER</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// ==================== ニュースデータ（ここを編集して記事を追加できます） ====================
const newsData = [
  {
    id: 1,
    date: '2025.05.01',
    category: '実績',
    title: 'ココナラにて「ゴールドランク」を突破しました',
    img: 'images/news-1.jpg',
    excerpt: '丁寧なヒアリングと迅速・高品質な制作対応により、ゴールドランクを達成いたしました。',
    body: 'いつもクリエイティブグループ「冪（べき）」をご利用いただきありがとうございます。\n\nこの度、メンバー全員の「迅速・丁寧・最高品質」の積み重ねにより、ココナラにてゴールドランクを突破いたしました。\n\n今後も動画制作、イラスト、SNS運用、プログラミングの掛け算で、クライアント様のビジネスに飛躍をお届けしてまいります。'
  },
  {
    id: 2,
    date: '2025.04.18',
    category: 'リリース',
    title: '「冪」公式Webサイトを公開しました',
    img: 'images/news-2.jpg',
    excerpt: '私たちの理念・提供サービスをまとめた公式ホームページを公開いたしました。',
    body: 'クリエイティブ＆ITグループ「冪」の公式Webサイトを公開いたしました。\n\n動画編集や3Dモデリング、SNS運用代行、システム開発のご依頼から複合案件のお見積りまで、フォームよりスムーズにご相談いただけます。'
  },
  {
    id: 3,
    date: '2025.04.05',
    category: 'お知らせ',
    title: '動画×SNS×3Dの複合クリエイティブ支援を強化',
    img: 'images/service-3d.jpg',
    excerpt: '窓口一つで企画から動画・3D・運用・開発までを一貫してサポートする体制を拡充。',
    body: '複数ジャンルを横断するご要望の増加に伴い、動画制作・3Dモデリング・SNS運用・システム導線設計を一貫して手がける支援体制をさらに強化いたしました。\n\nPremiere Pro / YMM4 / CapCut / Canva Proなど用途に応じた最適なツールを選定し、最短翌日納品から継続運用まで柔軟に対応いたします。'
  }
];

// ==================== ページ読み込み後の初期化 ====================
document.addEventListener('DOMContentLoaded', () => {
  // 1. ヘッダーのスクロール連動シャドウ
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // 2. モバイルメニュー開閉
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // 3. ニュース描画＆モーダル（先に生成してからスクロール監視に登録）
  const modal = document.getElementById('newsModal');
  const modalClose = document.getElementById('modalClose');

  function openNewsModal(item) {
    if (!modal) return;
    document.getElementById('modalMeta').innerHTML = `<span>${item.date}</span><span class="news-cat">${item.category}</span>`;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalImgBox').innerHTML = `<img src="${item.img}" alt="${item.title}" onerror="this.onerror=null; this.src=createPlaceholderImg('${item.category}', '#16428c');" />`;
    document.getElementById('modalBody').textContent = item.body;
    modal.classList.add('open');
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  }

  function renderNews(list, targetId) {
    const container = document.getElementById(targetId);
    if (!container) return;
    container.innerHTML = '';
    list.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'apple-card reveal';
      card.style.cursor = 'pointer';
      card.style.transitionDelay = `${(idx % 3) * 0.08}s`;
      card.innerHTML = `
        <div class="media-box">
          <img src="${item.img}" alt="${item.title}" onerror="this.onerror=null; this.src=createPlaceholderImg('${item.category}', '#16428c');" />
        </div>
        <div class="news-meta">
          <span>${item.date}</span>
          <span class="news-cat">${item.category}</span>
        </div>
        <h3 class="mincho" style="font-size:1.1rem; margin-bottom:8px;">${item.title}</h3>
        <p style="color:var(--text-sub); font-size:0.88rem;">${item.excerpt}</p>
      `;
      card.addEventListener('click', () => openNewsModal(item));
      container.appendChild(card);
    });
  }

  renderNews(newsData.slice(0, 3), 'homeNewsGrid');
  renderNews(newsData, 'newsListGrid');

  // 4. スクロール連動スタガーアニメーション
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  function observeAllReveals() {
    // 同じグリッド内の要素に自動でスタガー遅延を付与
    document.querySelectorAll('.bento-grid, .grid-2, .grid-3, .grid-4').forEach(group => {
      const items = group.querySelectorAll('.reveal');
      items.forEach((el, i) => {
        if (!el.style.transitionDelay) {
          el.style.transitionDelay = `${(i % 4) * 0.08}s`;
        }
      });
    });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  observeAllReveals();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      renderNews(f === 'all' ? newsData : newsData.filter(n => n.category === f), 'newsListGrid');
      observeAllReveals();
    });
  });

  // 5. 依頼フォーム（request.html）
  const requestForm = document.getElementById('requestForm');
  if (requestForm) {
    requestForm.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('requestAlert').style.display = 'block';
    });
  }

  // 6. お問い合わせフォーム（contact.html）
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('contactAlert').style.display = 'block';
    });
  }

  // 7. スタッフ専用認証（staff.html）
  const staffLoginForm = document.getElementById('staffLoginForm');
  const staffLogoutBtn = document.getElementById('staffLogoutBtn');
  if (staffLoginForm) {
    staffLoginForm.addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('staffIdInput').value.trim() || 'メンバー';
      const pass = document.getElementById('staffPassInput').value;
      const err = document.getElementById('staffLoginError');
      if (pass === 'beki2025') {
        err.style.display = 'none';
        document.getElementById('staffLoginCard').style.display = 'none';
        document.getElementById('staffDashboard').style.display = 'block';
        document.getElementById('staffWelcome').textContent = `ようこそ、${id} さん`;
      } else {
        err.style.display = 'block';
      }
    });
  }
  if (staffLogoutBtn) {
    staffLogoutBtn.addEventListener('click', () => {
      document.getElementById('staffDashboard').style.display = 'none';
      document.getElementById('staffLoginCard').style.display = 'block';
      document.getElementById('staffPassInput').value = '';
    });
  }
});