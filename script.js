/* script.js - builds the page from content.js. You normally do NOT need to edit this file. */

(function () {
  var $ = function (id) { return document.getElementById(id); };

  // Small helper to create elements safely (text is never treated as HTML)
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function linkBtn(label, href, cls) {
    var a = el("a", cls, label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  /* ---------- Theme toggle (remembers your choice) ---------- */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  $("themeToggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  $("menuToggle").addEventListener("click", function () {
    $("navLinks").classList.toggle("open");
  });
  $("navLinks").addEventListener("click", function () {
    $("navLinks").classList.remove("open");
  });

  /* ---------- Hero + About ---------- */
  $("navLogo").textContent = PROFILE.name;
  $("heroName").textContent = PROFILE.name;
  $("heroTagline").textContent = PROFILE.tagline;
  $("heroIntro").textContent = PROFILE.intro;
  $("footerText").textContent = "© " + new Date().getFullYear() + " " + PROFILE.name + ". Built with HTML, CSS and JavaScript.";

  if (PROFILE.resume) {
    var r = $("resumeBtn");
    r.href = PROFILE.resume;
    r.hidden = false;
  }

  var avatar = $("avatar");
  if (PROFILE.photo) {
    var img = el("img");
    img.src = PROFILE.photo;
    img.alt = PROFILE.name;
    img.onerror = function () { avatar.textContent = PROFILE.name.charAt(0); };
    avatar.appendChild(img);
  } else {
    avatar.textContent = PROFILE.name.charAt(0);
  }

  PROFILE.about.forEach(function (line) { $("aboutText").appendChild(el("p", "", line)); });

  PROFILE.facts.forEach(function (f) {
    var li = el("li");
    li.appendChild(el("strong", "", f.label + ":"));
    li.appendChild(document.createTextNode(" " + f.value));
    $("facts").appendChild(li);
  });

  /* ---------- Skills ---------- */
  SKILLS.forEach(function (s) { $("skillList").appendChild(el("span", "", s)); });

  /* ---------- Contact links ---------- */
  if (PROFILE.email) {
    var mail = el("a", "btn btn-primary", "Email me");
    mail.href = "mailto:" + PROFILE.email;
    $("contactLinks").appendChild(mail);
  }
  if (PROFILE.github) $("contactLinks").appendChild(linkBtn("GitHub", PROFILE.github, "btn btn-ghost"));
  if (PROFILE.linkedin) $("contactLinks").appendChild(linkBtn("LinkedIn", PROFILE.linkedin, "btn btn-ghost"));

  /* ---------- Projects ---------- */
  var grid = $("projectGrid");
  var filterBar = $("filters");

  function renderProjects(category) {
    grid.innerHTML = "";
    var list = PROJECTS.filter(function (p) { return category === "All" || p.category === category; });

    if (list.length === 0) {
      grid.appendChild(el("p", "empty", "No projects here yet."));
      return;
    }

    list.forEach(function (p) {
      var card = el("article", "card");

      var imgBox = el("div", "card-img");
      if (p.image) {
        var im = el("img");
        im.src = p.image;
        im.alt = p.title;
        im.loading = "lazy";
        im.onerror = function () { imgBox.innerHTML = ""; imgBox.textContent = p.title.charAt(0); };
        imgBox.appendChild(im);
      } else {
        imgBox.textContent = p.title.charAt(0);
      }
      card.appendChild(imgBox);

      var body = el("div", "card-body");
      if (p.category) body.appendChild(el("span", "card-cat", p.category));
      body.appendChild(el("h3", "", p.title));
      body.appendChild(el("p", "", p.description));

      var tags = el("div", "tags");
      (p.tech || []).forEach(function (t) { tags.appendChild(el("span", "", t)); });
      body.appendChild(tags);

      var links = el("div", "card-links");
      if (p.github) links.appendChild(linkBtn("View Code", p.github, "btn btn-ghost btn-small"));
      if (p.demo) links.appendChild(linkBtn("Live Demo", p.demo, "btn btn-primary btn-small"));
      if (links.children.length) body.appendChild(links);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  // Filter buttons are created automatically from each project's category
  var categories = ["All"];
  PROJECTS.forEach(function (p) {
    if (p.category && categories.indexOf(p.category) === -1) categories.push(p.category);
  });

  categories.forEach(function (c, i) {
    var b = el("button", "filter-btn" + (i === 0 ? " active" : ""), c);
    b.addEventListener("click", function () {
      var all = filterBar.querySelectorAll(".filter-btn");
      for (var k = 0; k < all.length; k++) all[k].classList.remove("active");
      b.classList.add("active");
      renderProjects(c);
    });
    filterBar.appendChild(b);
  });
  if (categories.length <= 2) filterBar.hidden = true; // no need for filters with one category

  renderProjects("All");
})();
