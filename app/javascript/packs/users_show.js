// app/javascript/packs/users_show.js (Webpackerの場合)
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("fetch-record");
  if (!button) return;

  button.addEventListener("click", () => {
    const date = document.getElementById("record-date").value;
    const userId = window.location.pathname.split("/").pop();

    fetch(`/users/${userId}/posts_count?date=${date}`)
      .then(response => response.json())
      .then(data => {
        // 案内を消す
        const guide = document.getElementById("record-guide");
        guide.innerText = `検索結果`;

        // テーブルのtbodyに結果を追加
        const tbody = document.getElementById("record-result");
        tbody.innerHTML = ""; // 前の結果を消す
        const row = document.createElement("tr");
        row.innerHTML = `<td>${data.count}</td>`;
        tbody.appendChild(row);
      })
      .catch(error => {
        console.error("Error:", error);
      });

  });
});
