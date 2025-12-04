// Получение CSRF-токена
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie) {
        const cookies = document.cookie.split(';');
        for (let c of cookies) {
            c = c.trim();
            if (c.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(c.slice(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}
const csrftoken = getCookie("csrftoken");

const form = document.getElementById("comment-form");

if (form) {
    const textarea = document.getElementById("comment-text");
    const btn = document.getElementById("comment-submit");
    const msg = document.getElementById("form-msg");
    const list = document.getElementById("comments-list");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const comment = textarea.value.trim();
        if (!comment) {
            msg.textContent = "Комментарий пустой!";
            msg.classList.add("error");
            return;
        }

        btn.disabled = true;
        msg.textContent = "Отправка...";
        msg.classList.remove("error");

        try {
            const res = await fetch(form.action, {
                method: "POST",
                headers: {
                    "X-CSRFToken": csrftoken,
                    "Content-Type": "application/json",
                    "X-Requested-With": "XMLHttpRequest"
                },
                body: JSON.stringify({ comment })
            });

            if (res.ok) {
                const contentType = res.headers.get("content-type");

                // Если пришёл JSON → AJAX работает
                if (contentType && contentType.includes("application/json")) {
                    const data = await res.json();
                    addCommentToList(data);
                    textarea.value = "";
                    msg.textContent = "Готово!";
                    setTimeout(() => msg.textContent = "", 1500);
                } else {
                    // Сервер сделал редирект — fallback
                    location.reload();
                }
            }
        } catch (err) {
            msg.textContent = "Ошибка отправки!";
            msg.classList.add("error");
        } finally {
            btn.disabled = false;
        }
    });
}

// Добавление нового комментария
function addCommentToList(data) {
    const list = document.getElementById("comments-list");
    const empty = document.getElementById("no-comments");
    if (empty) empty.remove();

    const div = document.createElement("div");
    div.className = "comment-card";

    const avatar = data.username[0].toUpperCase();

    div.innerHTML = `
        <div class="comment-meta">
          <div class="avatar">${avatar}</div>
          <div class="comment-author">${data.username}</div>
          <div class="comment-time">${data.comment_time}</div>
        </div>
        <div class="comment-body">${escapeHtml(data.comment)}</div>
    `;

    list.prepend(div);
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, m => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[m]));
}
