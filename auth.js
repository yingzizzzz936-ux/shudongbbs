/* 樹洞 BBS · 登入狀態（所有頁面共用） */
(function () {
  var LOGGED = null;
  try { LOGGED = localStorage.getItem("hl_login"); } catch (e) {}
  window.HL_LOGGED = (LOGGED === "moon");

  function apply() {
    var w = document.getElementById("whoami");
    var lb = document.getElementById("loginbar");

    if (window.HL_LOGGED) {
      if (w) w.innerHTML = '登錄中：<b>半個月亮</b>';
      if (lb) {
        lb.innerHTML =
          '半個月亮　·　' +
          '<a href="pm.html" style="color:#2b4a7a;text-decoration:none;">私信匣</a>　' +
          '<a href="logout.html" style="color:#2b4a7a;text-decoration:none;">登出</a>　' +
          '<a href="index.html" style="color:#2b4a7a;text-decoration:none;">回版塊</a>';
      }
    } else {
      if (w) w.textContent = "未登錄";
      if (lb) {
        lb.innerHTML =
          '訪客　·　未登錄　·　' +
          '<a href="login.html" style="color:#2b4a7a;text-decoration:none;">登錄</a>　' +
          '<a href="register.html" style="color:#2b4a7a;text-decoration:none;">註冊</a>';
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
