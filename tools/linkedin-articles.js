// Liest alle eigenen LinkedIn-Artikel aus und kopiert sie als JSON in die Zwischenablage.
//
// So geht's:
// 1. In Chrome bei LinkedIn angemeldet die Seite öffnen:
//    https://www.linkedin.com/in/toni-gansel-814813245/recent-activity/articles/
// 2. DevTools öffnen (F12), Tab "Console", dieses Skript einfügen, Enter.
// 3. Warten, bis "fertig: N Artikel" erscheint. Das JSON liegt in der Zwischenablage.
// 4. Den Inhalt von articles.json im Repo damit ersetzen. Neueste Artikel stehen oben.
//
// Liest nur, ändert nichts an LinkedIn. Die Datei wird nicht mit der Website ausgeliefert
// (siehe .assetsignore).
(async () => {
  const collect = () => {
    const m = new Map();
    for (const a of document.querySelectorAll('a[href*="/pulse/"]')) {
      const url = a.href.split("?")[0];
      const t = (a.querySelector("h2,h3,[class*='title']")?.innerText || a.innerText || "").trim().split("\n")[0];
      if (!m.has(url) || (t && t.length > m.get(url).length && t.length < 200)) m.set(url, t || m.get(url) || "");
    }
    return m;
  };
  let last = 0, same = 0;
  while (same < 4) {
    window.scrollTo(0, document.body.scrollHeight);
    const more = [...document.querySelectorAll("button")].find(b => /more results|weitere ergebnisse|show more/i.test(b.textContent));
    if (more) more.click();
    await new Promise(r => setTimeout(r, 1500));
    const n = collect().size;
    if (n === last) same++; else { same = 0; last = n; }
  }
  const clean = s => s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, "").replace(/"$/, "").trim();
  const data = [...collect()].map(([url, title]) => ({ title: clean(title), url }));
  copy(JSON.stringify(data, null, 1) + "\n");
  console.log("fertig: " + data.length + " Artikel, JSON ist in der Zwischenablage");
})();
