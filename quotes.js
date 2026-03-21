const quotes = [
  // 엄마에게
  { text: "세상에서 가장 위대한 직업은 엄마입니다.", author: "작자 미상", category: "mom" },
  { text: "엄마의 사랑은 어떤 말로도 다 표현할 수 없습니다.", author: "작자 미상", category: "mom" },
  { text: "완벽한 엄마는 없습니다. 그저 아이를 사랑하는 엄마가 있을 뿐입니다.", author: "작자 미상", category: "mom" },
  { text: "오늘 하루 아이를 먹이고, 재우고, 안아준 것만으로 충분합니다.", author: "작자 미상", category: "mom" },
  { text: "엄마가 행복해야 아이도 행복합니다. 오늘 나를 먼저 돌봐주세요.", author: "작자 미상", category: "mom" },
  { text: "아이는 당신이 최선을 다하고 있다는 걸 알고 있습니다.", author: "작자 미상", category: "mom" },
  { text: "지금 이 순간이 힘들어도, 나중에 가장 그리울 시간입니다.", author: "작자 미상", category: "mom" },

  // 아빠에게
  { text: "아버지의 등은 아이에게 가장 안전한 세상입니다.", author: "작자 미상", category: "dad" },
  { text: "퇴근 후 집에 돌아와 아이를 안아주는 그 순간, 당신은 영웅입니다.", author: "작자 미상", category: "dad" },
  { text: "아빠가 아이와 함께하는 시간은 어떤 선물보다 값집니다.", author: "작자 미상", category: "dad" },
  { text: "가족을 위해 오늘도 애쓰는 아빠, 정말 수고했습니다.", author: "작자 미상", category: "dad" },
  { text: "아이는 아빠의 뒷모습을 보며 자랍니다.", author: "작자 미상", category: "dad" },

  // 아이에게
  { text: "너는 태어난 것만으로도 내 삶을 완성시켜 줬단다.", author: "작자 미상", category: "baby" },
  { text: "네가 태어난 날, 나는 처음으로 사랑이 무엇인지 알았단다.", author: "작자 미상", category: "baby" },
  { text: "너의 웃음 한 번이 엄마 아빠의 하루를 살게 해준단다.", author: "작자 미상", category: "baby" },
  { text: "아가야, 천천히 자라도 괜찮아. 엄마 아빠는 항상 여기 있을게.", author: "작자 미상", category: "baby" },
  { text: "네가 세상에 온 순간부터 우리는 가족이 되었단다.", author: "작자 미상", category: "baby" },
  { text: "잘 먹고 잘 자는 것만으로도 넌 오늘 최선을 다한 거야.", author: "작자 미상", category: "baby" },

  // 힘들 때
  { text: "지금 이 힘든 시간도 언젠가는 지나갑니다. 조금만 더 힘내세요.", author: "작자 미상", category: "hard" },
  { text: "울고 싶을 때는 울어도 됩니다. 강한 부모도 쉬어가는 시간이 필요합니다.", author: "작자 미상", category: "hard" },
  { text: "잠 못 자고 하루를 버텨낸 당신, 정말 대단합니다.", author: "작자 미상", category: "hard" },
  { text: "육아가 힘든 건 당신이 약해서가 아닙니다. 원래 힘든 일입니다.", author: "작자 미상", category: "hard" },
  { text: "모든 부모는 처음입니다. 실수해도 괜찮습니다.", author: "작자 미상", category: "hard" },
  { text: "지쳐도 내일 또 일어나는 당신이 진짜 슈퍼히어로입니다.", author: "작자 미상", category: "hard" },
  { text: "완벽한 하루가 아니어도 됩니다. 오늘 곁에 있어준 것으로 충분합니다.", author: "작자 미상", category: "hard" },

  // 성장
  { text: "아이가 자라는 만큼 부모도 함께 자랍니다.", author: "작자 미상", category: "growth" },
  { text: "아이의 눈에 비친 세상은 언제나 처음이고, 그게 얼마나 아름다운지 모릅니다.", author: "작자 미상", category: "growth" },
  { text: "아이를 키우는 것은 매일 기적을 목격하는 일입니다.", author: "작자 미상", category: "growth" },
  { text: "아이의 첫 걸음마는 당신의 두 번째 탄생입니다.", author: "작자 미상", category: "growth" },
  { text: "아이가 '엄마', '아빠'를 처음 부를 때, 그 순간을 평생 잊지 마세요.", author: "작자 미상", category: "growth" },
  { text: "육아는 아이를 키우는 일이지만, 결국 나를 키우는 일이기도 합니다.", author: "작자 미상", category: "growth" },
];

const categoryNames = {
  mom: "엄마에게",
  dad: "아빠에게",
  baby: "아이에게",
  hard: "힘들 때",
  growth: "성장",
};

function setTodayQuote() {
  const today = new Date();
  const index = (today.getFullYear() * 365 + today.getMonth() * 30 + today.getDate()) % quotes.length;
  const q = quotes[index];
  document.getElementById("todayQuote").textContent = q.text;
  document.getElementById("todayAuthor").textContent = "— " + q.author;
}

function renderQuotes(list) {
  const grid = document.getElementById("quotesGrid");
  grid.innerHTML = list.map(q => `
    <div class="quote-card">
      <div class="quote-text">${q.text}</div>
      <div class="quote-footer">
        <span class="quote-author">— ${q.author}</span>
        <div style="display:flex; gap:6px; align-items:center;">
          <span class="quote-category cat-${q.category}">${categoryNames[q.category]}</span>
          <button class="copy-btn" onclick="copyQuote(this, '${q.text.replace(/'/g, "\\'")} — ${q.author}')">복사</button>
        </div>
      </div>
    </div>
  `).join("");
}

function filterQuotes(category, event) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (event) event.target.classList.add("active");
  const filtered = category === "all" ? quotes : quotes.filter(q => q.category === category);
  renderQuotes(filtered);
}

function copyQuote(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = "복사됨 ✓";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "복사";
      btn.classList.remove("copied");
    }, 2000);
  });
}

setTodayQuote();
renderQuotes(quotes);
