const now = new Date();

const pad = (value) => String(value).padStart(2, "0");
const timeText = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

document.getElementById("status-time").textContent = timeText;
document.getElementById("lock-time").textContent = timeText;
document.getElementById("lock-date").textContent =
  `星期${"日一二三四五六"[now.getDay()]} ${now.getMonth() + 1}月${now.getDate()}日`;
document.getElementById("calendar-day").textContent = now.getDate();

const searchTrigger = document.getElementById("search-trigger");
const searchPanel = document.getElementById("search-panel");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const appWindow = document.getElementById("app-window");
const appTitle = document.getElementById("app-title");
const appContent = document.getElementById("app-content");
const toast = document.getElementById("toast");

function openSearch() {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  setTimeout(() => searchInput.focus(), 180);
}

function closeSearch() {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
  searchInput.value = "";
  filterApps("");
}

searchTrigger.addEventListener("click", openSearch);
searchTrigger.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") openSearch();
});

searchInput.addEventListener("input", (event) => filterApps(event.target.value));

const appNames = ["Photos", "Camera", "Messages", "Weather", "Maps", "Music", "Notes", "Settings", "Phone", "Safari", "Mail", "Calendar"];

function filterApps(query) {
  const normalized = query.trim().toLowerCase();
  [...searchResults.querySelectorAll("button")].forEach((button) => {
    const name = button.dataset.app.toLowerCase();
    button.hidden = normalized && !name.includes(normalized);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1500);
}

function appMarkup(name) {
  if (name === "Weather") {
    return `<h2>天气</h2><div class="card weather-card"><p>北京 · 当前天气</p><div class="weather-temp">22°</div><p>晴朗，高温 26°，低温 15°</p></div><div class="card"><p>今日行程适合户外活动，傍晚可能有微风。</p></div>`;
  }
  if (name === "Photos") {
    const colors = [
      ["#6d9eff","#c8e7ff"],["#f5bd65","#ee7d67"],["#75c4a3","#b6e6c8"],
      ["#ba91dd","#edd7f5"],["#ef8597","#ffd4b8"],["#64b1df","#c2ebf3"],
      ["#4d668f","#9aaec9"],["#df7e55","#ffd1a1"],["#7a6ca8","#cfbfdf"]
    ];
    return `<h2>照片</h2><p>最近回忆</p><div class="photos-grid">${colors.map(([a,b]) => `<span style="--a:${a};--b:${b}"></span>`).join("")}</div>`;
  }
  if (name === "Notes") {
    return `<h2>备忘录</h2><textarea class="notes-editor" aria-label="备忘录内容">今日灵感

打造更自然、更流畅的 iOS 体验。</textarea>`;
  }
  if (name === "Settings") {
    return `<h2>设置</h2><div class="card"><div class="settings-row"><span>无线局域网</span><strong>Studio 5G</strong></div><div class="settings-row"><span>蓝牙</span><strong>已开启</strong></div><div class="settings-row"><span>深色模式</span><span class="toggle"></span></div></div><div class="card"><div class="settings-row"><span>蜂窝网络</span><strong>已开启</strong></div><div class="settings-row"><span>个人热点</span><strong>关闭</strong></div></div>`;
  }
  if (name === "Calendar") {
    return `<h2>日历</h2><div class="card"><strong>${now.getMonth() + 1}月${now.getDate()}日</strong><p>星期${"日一二三四五六"[now.getDay()]}</p></div><div class="card"><strong>09:30</strong><p>团队设计评审</p><strong>14:00</strong><p>产品规划</p><strong>18:30</strong><p>晚餐</p></div>`;
  }
  if (name === "Messages") {
    return `<h2>信息</h2><div class="card"><strong>设计小组</strong><p>今天的原型看起来很棒！</p></div><div class="card"><strong>林</strong><p>晚上见。</p></div>`;
  }
  if (name === "Music") {
    return `<h2>音乐</h2><div class="card"><strong>正在播放</strong><p>轻音乐 · Quiet Morning</p></div><div class="card"><p style="font-size:42px;text-align:center;margin:8px">◀ &nbsp; Ⅱ &nbsp; ▶</p></div>`;
  }
  if (name === "Camera") {
    return `<h2>相机</h2><div class="card" style="height:360px;background:linear-gradient(145deg,#cadbdb,#7aa0a5);display:grid;place-items:center;color:#fff"><span style="font-size:64px">◉</span></div>`;
  }
  if (name === "Safari") {
    return `<h2>Safari</h2><div class="card"><strong>浏览器示例</strong><p>https://www.apple.com.cn</p></div>`;
  }
  if (name === "Maps") {
    return `<h2>地图</h2><div class="card" style="height:310px;background:linear-gradient(145deg,#dfe6cf,#c0d8d1);display:grid;place-items:center"><strong style="color:#ef4d54;font-size:28px">● 北京</strong></div>`;
  }
  if (name === "Mail") {
    return `<h2>邮件</h2><div class="card"><strong>欢迎使用 iOS Mock</strong><p>这是一个纯前端的桌面体验演示。</p></div>`;
  }
  if (name === "Phone") {
    return `<h2>电话</h2><div class="card"><strong>最近通话</strong><p>未知联系人 · 刚刚</p></div>`;
  }
  return `<h2>${name}</h2><div class="card"><strong>${name} 应用示例</strong><p>该应用已成功打开。</p></div>`;
}

function openApp(name) {
  closeSearch();
  appTitle.textContent = name;
  appContent.innerHTML = appMarkup(name);
  appWindow.classList.add("open");
  appWindow.setAttribute("aria-hidden", "false");
}

document.querySelectorAll("[data-app]").forEach((element) => {
  element.addEventListener("click", (event) => {
    event.stopPropagation();
    openApp(element.dataset.app);
  });
});

document.getElementById("app-close").addEventListener("click", () => {
  appWindow.classList.remove("open");
  appWindow.setAttribute("aria-hidden", "true");
});

document.querySelector(".home-indicator").addEventListener("click", () => {
  closeSearch();
  appWindow.classList.remove("open");
  appWindow.setAttribute("aria-hidden", "true");
});

document.getElementById("desktop").addEventListener("dblclick", () => {
  showToast("桌面已整理");
});
