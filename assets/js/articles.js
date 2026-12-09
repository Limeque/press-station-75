(() => {
  const list = document.querySelector("#article-list");
  const article = document.querySelector("#article-body");
  const title = document.querySelector("#article-title");
  // Resolve the shared article feed from the current page (both article
  // index and reader live one directory below the site root).
  const dataUrl = new URL("../content/articles.json", location.href);

  function inline(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\.\.[^\s)]*)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function renderMarkdown(markdown) {
    const output = [];
    let paragraph = [];
    let listOpen = false;
    const closeParagraph = () => {
      if (paragraph.length) output.push(`<p>${inline(paragraph.join(" "))}</p>`);
      paragraph = [];
    };
    const closeList = () => {
      if (listOpen) output.push("</ul>");
      listOpen = false;
    };
    for (const line of markdown.split("\n")) {
      const trimmed = line.trim();
      if (/^<\/?(details|summary)>/.test(trimmed)) {
        closeParagraph(); closeList(); output.push(trimmed);
      } else if (/^#{1,4}\s/.test(trimmed)) {
        closeParagraph(); closeList();
        const level = trimmed.match(/^#+/)[0].length;
        output.push(`<h${level}>${inline(trimmed.slice(level).trim())}</h${level}>`);
      } else if (/^[-*]\s/.test(trimmed)) {
        closeParagraph();
        if (!listOpen) { output.push("<ul>"); listOpen = true; }
        output.push(`<li>${inline(trimmed.slice(2))}</li>`);
      } else if (!trimmed) {
        closeParagraph(); closeList();
      } else {
        closeList(); paragraph.push(trimmed);
      }
    }
    closeParagraph(); closeList();
    return output.join("\n");
  }

  fetch(dataUrl).then(response => {
    if (!response.ok) throw new Error("Article list could not load");
    return response.json();
  }).then(entries => {
    const selected = new URLSearchParams(location.search).get("post");
    if (article) {
      const post = entries.find(entry => entry.slug === selected);
      if (!post) {
        title.textContent = "Article not found";
        article.textContent = "Choose an article from the Articles page.";
        return;
      }
      document.title = `${post.title} — Press Station 75`;
      title.textContent = post.title;
      article.innerHTML = `<p class="eyebrow">${inline(post.category || "Press Station 75")} · ${inline(post.date || "")}</p>${renderMarkdown(post.body)}`;
      return;
    }
    for (const post of [...entries].sort((a, b) => b.date.localeCompare(a.date))) {
      const card = document.createElement("a");
      card.className = "feature-card";
      card.href = `read.html?post=${encodeURIComponent(post.slug)}`;
      card.innerHTML = `<span class="card-tag">${inline(post.category || "Article")}</span><h2>${inline(post.title)}</h2><p>${inline(post.summary || "")}</p><span class="card-link">Read article ↗</span>`;
      list.append(card);
    }
  }).catch(() => {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "Articles are temporarily unavailable. Reload the page to try again.";
    (list || article).append(message);
  });
})();
