const categories = [
  {
    id: "hospital-mom",
    label: "🏥 산모 입원 가방",
    color: "bg-hospital-mom",
    items: [
      { text: "산모수첩 (임신확인서)", essential: true },
      { text: "신분증", essential: true },
      { text: "건강보험증", essential: true },
      { text: "진통·분만복 (병원 제공 여부 확인)", essential: true },
      { text: "세면도구 (칫솔, 치약, 샴푸 등)", essential: false },
      { text: "수유브라 2~3개", essential: true },
      { text: "산후 패드 (병원 지참용)", essential: false },
      { text: "편한 슬리퍼", essential: false },
      { text: "속옷 여분", essential: false },
      { text: "핸드폰 충전기", essential: false },
      { text: "간식·음료 (진통 중)", essential: false },
      { text: "퇴원 후 입을 옷 (헐렁한 것)", essential: false },
    ]
  },
  {
    id: "hospital-baby",
    label: "👶 아기 입원 가방",
    color: "bg-hospital-baby",
    items: [
      { text: "배냇저고리 1~2벌", essential: true },
      { text: "신생아 모자", essential: true },
      { text: "신생아 양말", essential: true },
      { text: "속싸개 2~3장", essential: true },
      { text: "겉싸개 1장", essential: true },
      { text: "기저귀 (신생아용, 소량)", essential: true },
      { text: "물티슈 (신생아용)", essential: true },
      { text: "퇴원 시 입힐 옷", essential: true },
    ]
  },
  {
    id: "feeding",
    label: "🍼 수유 용품",
    color: "bg-feeding",
    items: [
      { text: "젖병 2~3개 (160ml, 240ml)", essential: true },
      { text: "젖병 세정제", essential: true },
      { text: "젖병 세척 솔", essential: true },
      { text: "젖병 소독기 (또는 전자레인지 소독백)", essential: true },
      { text: "분유 (모유수유 시 여분)", essential: false },
      { text: "분유포트 또는 전기포트", essential: false },
      { text: "수유쿠션", essential: true },
      { text: "유축기 (모유수유 시)", essential: false },
      { text: "모유 저장팩", essential: false },
      { text: "유두크림 (라놀린)", essential: false },
      { text: "수유패드 (일회용 또는 면)", essential: false },
      { text: "수유 가운/수유복", essential: false },
    ]
  },
  {
    id: "sleep",
    label: "😴 잠자리 / 침구",
    color: "bg-sleep",
    items: [
      { text: "아기 침대 또는 바구니 침대", essential: true },
      { text: "신생아 매트리스", essential: true },
      { text: "방수 매트커버 2~3장", essential: true },
      { text: "아기 이불 (얇은 것)", essential: true },
      { text: "속싸개 / 스와들 3~4장", essential: true },
      { text: "모빌 (청각·시각 발달용)", essential: false },
      { text: "공기청정기", essential: false },
      { text: "가습기", essential: false },
    ]
  },
  {
    id: "bath",
    label: "🛁 목욕 / 위생 용품",
    color: "bg-bath",
    items: [
      { text: "신생아 욕조", essential: true },
      { text: "신생아 샴푸·바디워시", essential: true },
      { text: "목욕 타월 3~4장", essential: true },
      { text: "베이비 로션·오일", essential: true },
      { text: "신생아 기저귀 (신생아·1단계)", essential: true },
      { text: "물티슈 (신생아용, 무향)", essential: true },
      { text: "면봉 (신생아용)", essential: true },
      { text: "손발톱 가위 또는 줄", essential: true },
      { text: "체온계", essential: true },
      { text: "콧물흡입기", essential: false },
      { text: "배꼽 소독 세트", essential: true },
      { text: "기저귀 발진 크림", essential: false },
    ]
  },
  {
    id: "clothes",
    label: "👕 의류 / 소품",
    color: "bg-clothes",
    items: [
      { text: "신생아 바디수트 (우주복) 5~7벌", essential: true },
      { text: "배냇저고리 3~5벌", essential: true },
      { text: "신생아 양말 5켤레", essential: true },
      { text: "신생아 모자 2~3개", essential: true },
      { text: "손싸개 2~3쌍", essential: false },
      { text: "계절별 겉옷 1~2벌", essential: false },
      { text: "턱받이 5~10개", essential: false },
    ]
  },
  {
    id: "outdoor",
    label: "🚗 외출 / 이동 용품",
    color: "bg-outdoor",
    items: [
      { text: "신생아 카시트 (필수)", essential: true },
      { text: "유모차 (신생아용 또는 절충형)", essential: true },
      { text: "아기띠 또는 슬링", essential: false },
      { text: "기저귀 가방", essential: true },
      { text: "외출용 기저귀 교환 패드", essential: false },
      { text: "외출용 물티슈", essential: false },
      { text: "휴대용 젖병 보온백", essential: false },
    ]
  }
];

const STORAGE_KEY = "baby_checklist";

function getChecked() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
}

function saveChecked(checked) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
}

function toggleItem(id) {
  const checked = getChecked();
  checked[id] = !checked[id];
  saveChecked(checked);
  renderAll(currentCategory);
}

function updateProgress() {
  const checked = getChecked();
  const total = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("progressText").textContent = `${done} / ${total} (${pct}%)`;
  document.getElementById("progressFill").style.width = pct + "%";
}

function renderSection(cat, checked) {
  const doneCount = cat.items.filter((_, i) => checked[`${cat.id}_${i}`]).length;

  return `
    <div class="cl-section" data-category="${cat.id}">
      <div class="cl-section-title ${cat.color}">
        <span>${cat.label}</span>
        <span class="cl-count">${doneCount} / ${cat.items.length}</span>
      </div>
      <div class="cl-items">
        ${cat.items.map((item, i) => {
          const id = `${cat.id}_${i}`;
          const isChecked = !!checked[id];
          return `
            <div class="cl-item ${isChecked ? "checked" : ""}" onclick="toggleItem('${id}')">
              <div class="cl-checkbox">${isChecked ? "✓" : ""}</div>
              <span class="cl-text">${item.text}</span>
              ${item.essential ? '<span class="cl-badge essential">필수</span>' : '<span class="cl-badge">선택</span>'}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

let currentCategory = "all";

function renderAll(category = "all") {
  currentCategory = category;
  const checked = getChecked();
  const container = document.getElementById("checklistContainer");

  const filtered = category === "all" ? categories : categories.filter(c => c.id === category);
  container.innerHTML = filtered.map(cat => renderSection(cat, checked)).join("");
  updateProgress();
}

function showCategory(category, event) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (event) event.target.classList.add("active");
  renderAll(category);
}

function resetAll() {
  if (confirm("모든 체크를 초기화할까요?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderAll(currentCategory);
  }
}

renderAll();
