/* ============================================================
   PeerUp — app layer
   Local-first demo: all data lives in localStorage, no backend.
   Pages are routed off <body data-page="...">.
   ============================================================ */
(function () {
  "use strict";

  var KEY = "peerup.v2";
  var HOUR = 3600 * 1000;
  var DAY = 24 * HOUR;

  var SUBJECTS = [
    "Math",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "History",
    "Computer Science",
    "Study Skills"
  ];

  /* ================= seed data ================= */
  function seed() {
    var now = Date.now();
    return {
      user: null,
      questions: [
        {
          id: "q1",
          title: "How do I know when to use the chain rule and when to use the product rule?",
          body:
            "I can do both rules on their own, but the second a question mixes them I freeze and just guess.\n\nExample that got me: differentiate x^2 * sin(3x). Do I do product first or chain first?",
          subject: "Math",
          author: "Amira",
          createdAt: now - 3 * HOUR,
          votes: 24,
          myVote: 0,
          solved: true,
          answers: [
            {
              id: "a1",
              author: "Daniel",
              body:
                "Read the expression out loud. If you hear \"times\", it's product rule. If you hear \"of\", it's chain rule.\n\nx^2 * sin(3x) is \"x squared TIMES sine of 3x\" — so product rule is the outer move. Then while you differentiate sin(3x), that's \"sine OF 3x\", so chain rule kicks in inside it.\n\nAnswer: 2x·sin(3x) + x^2·3cos(3x).",
              createdAt: now - 2.5 * HOUR,
              votes: 31,
              myVote: 0,
              accepted: true
            },
            {
              id: "a2",
              author: "Chloe",
              body:
                "Adding to Daniel: always start from the outside in. Ask \"what is the LAST operation done to this expression?\" That operation picks your rule. It never fails.",
              createdAt: now - 2 * HOUR,
              votes: 12,
              myVote: 0,
              accepted: false
            }
          ]
        },
        {
          id: "q2",
          title: "I go blank in timed exams even when I know the material",
          body:
            "At home I can do the whole paper. In the exam hall my mind resets on question 1 and I lose 10 minutes panicking. Anyone actually fixed this?",
          subject: "Study Skills",
          author: "Rina",
          createdAt: now - 9 * HOUR,
          votes: 41,
          myVote: 0,
          solved: true,
          answers: [
            {
              id: "a3",
              author: "Hafiz",
              body:
                "What worked for me: do one full past paper a week under real conditions — timer on, phone in another room, no pausing. The blanking is your brain meeting the exam environment for the first time. Do that five times and it stops being new.\n\nAlso: on the paper itself, spend the first 60 seconds just reading and marking the easy questions. Start there, not at Q1. Momentum kills panic.",
              createdAt: now - 7 * HOUR,
              votes: 38,
              myVote: 0,
              accepted: true
            },
            {
              id: "a4",
              author: "Mei Ling",
              body:
                "Box breathing before you flip the paper: in 4, hold 4, out 4, hold 4. Two rounds. Sounds silly, works.",
              createdAt: now - 6 * HOUR,
              votes: 9,
              myVote: 0,
              accepted: false
            }
          ]
        },
        {
          id: "q3",
          title: "Stoichiometry: the mole ratio step is where I always lose marks",
          body:
            "I can balance the equation and I can convert grams to moles. Then I get to the ratio and I multiply when I should divide. Is there a way to check myself?",
          subject: "Chemistry",
          author: "Zack",
          createdAt: now - 1.2 * DAY,
          votes: 18,
          myVote: 0,
          solved: true,
          answers: [
            {
              id: "a5",
              author: "Amira",
              body:
                "Write the ratio as a fraction with units and cancel them. mol A × (mol B / mol A) = mol B. If your units don't cancel to what you want, you flipped the fraction. That single habit took me from losing 3 marks a paper to zero.",
              createdAt: now - 1.1 * DAY,
              votes: 22,
              myVote: 0,
              accepted: true
            }
          ]
        },
        {
          id: "q4",
          title: "Can someone explain projectile motion without calculus?",
          body:
            "Our teacher jumped straight to the equations. I want to actually picture what is happening before I memorise anything.",
          subject: "Physics",
          author: "Daniel",
          createdAt: now - 1.8 * DAY,
          votes: 27,
          myVote: 0,
          solved: false,
          answers: [
            {
              id: "a6",
              author: "Chloe",
              body:
                "Split it into two completely separate problems that happen to share a clock.\n\nHorizontal: nothing pushes it sideways, so the speed never changes. Distance = speed × time.\nVertical: gravity pulls down the whole time, exactly like dropping it straight off a roof.\n\nThe only thing linking them is time. Solve for time in one, plug it into the other. That's the whole topic.",
              createdAt: now - 1.6 * DAY,
              votes: 19,
              myVote: 0,
              accepted: false
            }
          ]
        },
        {
          id: "q5",
          title: "My argumentative essays keep getting \"structure is weak\" feedback",
          body:
            "I have good points but the teacher says it reads like a list. How do I make paragraphs connect?",
          subject: "English",
          author: "Mei Ling",
          createdAt: now - 2.4 * DAY,
          votes: 15,
          myVote: 0,
          solved: true,
          answers: [
            {
              id: "a7",
              author: "Hafiz",
              body:
                "Each paragraph should answer the question the previous paragraph raised. End a paragraph with the consequence, open the next with the objection to it.\n\nCheap trick that works: after writing, put one sentence between paragraphs starting with \"But\", \"Because of this\", or \"Even so\". If you can't write that sentence, the two paragraphs aren't actually related and one of them is filler.",
              createdAt: now - 2.2 * DAY,
              votes: 26,
              myVote: 0,
              accepted: true
            }
          ]
        },
        {
          id: "q6",
          title: "Fastest way to lock in dates for the WWII unit?",
          body:
            "There are about forty dates and I keep mixing up the order of events in 1941.",
          subject: "History",
          author: "Arjun",
          createdAt: now - 3.1 * DAY,
          votes: 11,
          myVote: 0,
          solved: false,
          answers: []
        },
        {
          id: "q7",
          title: "Python loop prints one item too few — off by one?",
          body:
            "for i in range(1, len(nums)):\n    print(nums[i])\n\nIt skips the first number every time and I can't see why.",
          subject: "Computer Science",
          author: "Rina",
          createdAt: now - 4 * DAY,
          votes: 20,
          myVote: 0,
          solved: true,
          answers: [
            {
              id: "a8",
              author: "Zack",
              body:
                "range(1, len(nums)) starts counting at 1, but Python lists start at index 0 — so nums[0] never gets printed.\n\nUse range(len(nums)), or better: for n in nums: print(n).",
              createdAt: now - 3.9 * DAY,
              votes: 34,
              myVote: 0,
              accepted: true
            }
          ]
        }
      ],
      buddies: [
        {
          id: "b1",
          name: "Amira Zulkifli",
          grade: "Form 5",
          subjects: ["Math", "Physics"],
          goal: "Working through past papers twice a week. Happy to explain out loud — that's how I learn it too.",
          when: "Tue & Thu, after school",
          requested: false
        },
        {
          id: "b2",
          name: "Daniel Chong",
          grade: "Form 5",
          subjects: ["Math", "Chemistry"],
          goal: "Looking for someone to trade practice questions with. I write them, you solve them, then we swap.",
          when: "Weekday evenings",
          requested: false
        },
        {
          id: "b3",
          name: "Hafiz Ismail",
          grade: "Form 4",
          subjects: ["English", "History"],
          goal: "Essay swaps — you mark mine, I mark yours. Brutal honesty preferred.",
          when: "Sunday mornings",
          requested: false
        },
        {
          id: "b4",
          name: "Chloe Tan",
          grade: "Form 5",
          subjects: ["Physics", "Computer Science"],
          goal: "I go quiet when I work but I will answer anything you ask. Best for silent co-study sessions.",
          when: "Mon, Wed, Fri lunch",
          requested: false
        },
        {
          id: "b5",
          name: "Rina Kaur",
          grade: "Form 4",
          subjects: ["Biology", "Chemistry"],
          goal: "Flashcards and diagram drills. I nearly dropped this subject last term, so I know where it gets confusing.",
          when: "Wed & Sat afternoons",
          requested: false
        },
        {
          id: "b6",
          name: "Mei Ling Foo",
          grade: "Form 4",
          subjects: ["Study Skills", "English"],
          goal: "Accountability partner more than a tutor. We check in daily, no missed days.",
          when: "Daily, 15 min check-in",
          requested: false
        },
        {
          id: "b7",
          name: "Zack Lim",
          grade: "Form 5",
          subjects: ["Computer Science", "Math"],
          goal: "Pair programming on assignments. I will not give you the answer, I will ask annoying questions until you find it.",
          when: "Thu evenings",
          requested: false
        },
        {
          id: "b8",
          name: "Arjun Nair",
          grade: "Form 4",
          subjects: ["Biology", "Study Skills"],
          goal: "Building a shared revision timetable for the whole term. Looking for two more people.",
          when: "Flexible",
          requested: false
        }
      ]
    };
  }

  /* ================= store ================= */
  var state;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.questions && parsed.buddies) return parsed;
      }
    } catch (e) {
      /* corrupted or unavailable storage — fall through to seed */
    }
    return seed();
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* private mode / quota — the page still works for this session */
    }
  }

  state = load();

  /* ================= utils ================= */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function timeAgo(ts) {
    var diff = Date.now() - ts;
    if (diff < 60000) return "just now";
    var mins = Math.floor(diff / 60000);
    if (mins < 60) return mins + "m ago";
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + "h ago";
    var days = Math.floor(hrs / 24);
    if (days < 7) return days + "d ago";
    return Math.floor(days / 7) + "w ago";
  }

  function param(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function initials(name) {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map(function (w) {
        return w.charAt(0).toUpperCase();
      })
      .join("");
  }

  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(function () {
      el.classList.add("is-on");
    });
    setTimeout(function () {
      el.classList.remove("is-on");
      setTimeout(function () {
        el.remove();
      }, 320);
    }, 2200);
  }

  function fillSubjects(select, allLabel) {
    var html = allLabel ? '<option value="">' + esc(allLabel) + "</option>" : "";
    SUBJECTS.forEach(function (s) {
      html += '<option value="' + esc(s) + '">' + esc(s) + "</option>";
    });
    select.innerHTML = html;
  }

  /* ================= mobile menu ================= */
  (function menu() {
    var burger = document.querySelector(".burger");
    var overlay = document.querySelector(".menu-overlay");
    var sheet = document.querySelector(".mobile-menu");
    if (!burger || !sheet) return;

    function isOpen() {
      return burger.getAttribute("aria-expanded") === "true";
    }

    function close() {
      sheet.hidden = true;
      overlay.hidden = true;
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("menu-open");
    }

    function open() {
      sheet.hidden = false;
      overlay.hidden = false;
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Close menu");
      document.body.classList.add("menu-open");
    }

    burger.addEventListener("click", function () {
      isOpen() ? close() : open();
    });
    overlay.addEventListener("click", close);
    sheet.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) close();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && isOpen()) close();
    });
  })();

  /* ================= identity ================= */
  function currentUser() {
    return state.user;
  }

  function renderSignIn() {
    var labels = document.querySelectorAll("[data-signin]");
    Array.prototype.forEach.call(labels, function (el) {
      el.textContent = state.user ? state.user : "Sign in";
    });
  }

  var pendingSignIn = null;

  function askName(reason, done) {
    var back = document.getElementById("signin-modal");
    if (!back) {
      done && done(null);
      return;
    }
    pendingSignIn = done || null;
    back.querySelector("[data-reason]").textContent =
      reason || "Pick a display name. It is stored only in this browser.";
    var input = back.querySelector("input");
    input.value = state.user || "";
    back.hidden = false;
    setTimeout(function () {
      input.focus();
    }, 40);
  }

  function setUpSignInModal() {
    var back = document.getElementById("signin-modal");
    if (!back) return;
    var input = back.querySelector("input");

    function close(name) {
      back.hidden = true;
      var cb = pendingSignIn;
      pendingSignIn = null;
      if (cb) cb(name);
    }

    back.querySelector("[data-confirm]").addEventListener("click", function () {
      var name = input.value.trim();
      if (!name) {
        input.focus();
        return;
      }
      state.user = name;
      save();
      renderSignIn();
      close(name);
      toast("Signed in as " + name);
    });

    back.querySelector("[data-cancel]").addEventListener("click", function () {
      close(null);
    });

    back.addEventListener("click", function (e) {
      if (e.target === back) close(null);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") back.querySelector("[data-confirm]").click();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !back.hidden) close(null);
    });

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-signin]"),
      function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          askName(
            state.user
              ? "You are signed in as " + state.user + ". Change your display name?"
              : null
          );
        });
      }
    );

    renderSignIn();
  }

  /* requires a signed-in name before running fn */
  function withUser(reason, fn) {
    if (state.user) {
      fn(state.user);
      return;
    }
    askName(reason, function (name) {
      if (name) fn(name);
    });
  }

  /* ================= voting ================= */
  function applyVote(item, dir) {
    var prev = item.myVote || 0;
    var next = prev === dir ? 0 : dir;
    item.votes += next - prev;
    item.myVote = next;
    save();
    return next;
  }

  function voteMarkup(item) {
    return (
      '<div class="votes">' +
      '<button class="vote-btn' +
      (item.myVote === 1 ? " is-on" : "") +
      '" data-vote="1" type="button" aria-label="Upvote">' +
      '<i class="fa-solid fa-caret-up"></i></button>' +
      '<span class="vote-count">' +
      item.votes +
      "</span>" +
      '<button class="vote-btn' +
      (item.myVote === -1 ? " is-on" : "") +
      '" data-vote="-1" type="button" aria-label="Downvote">' +
      '<i class="fa-solid fa-caret-down"></i></button>' +
      "</div>"
    );
  }

  /* wires vote buttons inside a container for a given item */
  function bindVotes(container, item, onChange) {
    Array.prototype.forEach.call(
      container.querySelectorAll("[data-vote]"),
      function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          withUser("Sign in to vote. Your name is stored only in this browser.", function () {
            applyVote(item, parseInt(btn.dataset.vote, 10));
            onChange();
          });
        });
      }
    );
  }

  /* ================= page: feed ================= */
  function pageFeed() {
    var list = document.getElementById("q-list");
    var search = document.getElementById("f-search");
    var subject = document.getElementById("f-subject");
    var sort = document.getElementById("f-sort");
    var count = document.getElementById("q-count");

    fillSubjects(subject, "All subjects");

    var preset = param("subject");
    if (preset && SUBJECTS.indexOf(preset) !== -1) subject.value = preset;

    function visible() {
      var q = search.value.trim().toLowerCase();
      var subj = subject.value;

      var items = state.questions.filter(function (item) {
        if (subj && item.subject !== subj) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.body.toLowerCase().indexOf(q) !== -1 ||
          item.subject.toLowerCase().indexOf(q) !== -1
        );
      });

      if (sort.value === "top") {
        items.sort(function (a, b) {
          return b.votes - a.votes;
        });
      } else if (sort.value === "unanswered") {
        items = items.filter(function (i) {
          return i.answers.length === 0;
        });
        items.sort(function (a, b) {
          return b.createdAt - a.createdAt;
        });
      } else {
        items.sort(function (a, b) {
          return b.createdAt - a.createdAt;
        });
      }
      return items;
    }

    function render() {
      var items = visible();
      count.textContent =
        items.length + (items.length === 1 ? " question" : " questions");
      list.innerHTML = "";

      if (!items.length) {
        list.innerHTML =
          '<div class="empty"><strong>Nothing here yet</strong>' +
          "No question matches that filter. Try another subject — or ask it yourself.</div>";
        return;
      }

      items.forEach(function (item) {
        var card = document.createElement("div");
        card.className = "card is-link";
        card.innerHTML =
          '<div class="q-row">' +
          voteMarkup(item) +
          '<a class="q-body" href="question.html?id=' +
          encodeURIComponent(item.id) +
          '">' +
          '<div class="q-title">' +
          esc(item.title) +
          "</div>" +
          '<p class="q-excerpt">' +
          esc(item.body) +
          "</p>" +
          '<div class="q-meta">' +
          '<span class="tag">' +
          esc(item.subject) +
          "</span>" +
          (item.solved ? '<span class="tag tag-solved">Solved</span>' : "") +
          "<span>" +
          item.answers.length +
          (item.answers.length === 1 ? " answer" : " answers") +
          "</span>" +
          '<span class="meta-dot">' +
          esc(item.author) +
          "</span>" +
          '<span class="meta-dot">' +
          timeAgo(item.createdAt) +
          "</span>" +
          "</div></a></div>";

        bindVotes(card, item, render);
        list.appendChild(card);
      });
    }

    search.addEventListener("input", render);
    subject.addEventListener("change", render);
    sort.addEventListener("change", render);
    render();
  }

  /* ================= page: question ================= */
  function pageQuestion() {
    var root = document.getElementById("q-detail");
    var item = state.questions.filter(function (q) {
      return q.id === param("id");
    })[0];

    if (!item) {
      root.innerHTML =
        '<div class="empty"><strong>Question not found</strong>' +
        'It may have been cleared from this browser. <a class="link-btn" href="feed.html">Back to all questions</a></div>';
      var form = document.getElementById("answer-block");
      if (form) form.hidden = true;
      return;
    }

    document.title = item.title + " — PeerUp";

    function renderQuestion() {
      root.innerHTML =
        '<div class="card q-detail"><div class="q-row">' +
        voteMarkup(item) +
        '<div class="q-body">' +
        '<h1 class="q-title">' +
        esc(item.title) +
        "</h1>" +
        '<div class="q-meta">' +
        '<span class="tag">' +
        esc(item.subject) +
        "</span>" +
        (item.solved ? '<span class="tag tag-solved">Solved</span>' : "") +
        '<span class="meta-dot">Asked by ' +
        esc(item.author) +
        "</span>" +
        '<span class="meta-dot">' +
        timeAgo(item.createdAt) +
        "</span>" +
        "</div>" +
        '<p class="q-text">' +
        esc(item.body) +
        "</p>" +
        "</div></div></div>";
      bindVotes(root, item, renderQuestion);
    }

    var answersEl = document.getElementById("a-list");
    var answersCount = document.getElementById("a-count");

    function renderAnswers() {
      var sorted = item.answers.slice().sort(function (a, b) {
        if (a.accepted !== b.accepted) return a.accepted ? -1 : 1;
        return b.votes - a.votes;
      });

      answersCount.textContent =
        item.answers.length +
        (item.answers.length === 1 ? " answer" : " answers");
      answersEl.innerHTML = "";

      if (!sorted.length) {
        answersEl.innerHTML =
          '<div class="empty"><strong>No answers yet</strong>' +
          "You could be the one who unblocks them.</div>";
        return;
      }

      sorted.forEach(function (ans) {
        var card = document.createElement("div");
        card.className = "card answer" + (ans.accepted ? " is-accepted" : "");
        card.innerHTML =
          '<div class="q-row">' +
          voteMarkup(ans) +
          '<div class="q-body">' +
          (ans.accepted
            ? '<div class="q-meta" style="margin-top:0;margin-bottom:10px"><span class="tag tag-solved">Accepted solution</span></div>'
            : "") +
          '<p class="a-text">' +
          esc(ans.body) +
          "</p>" +
          '<div class="a-foot">' +
          "<span>" +
          esc(ans.author) +
          "</span>" +
          '<span class="meta-dot">' +
          timeAgo(ans.createdAt) +
          "</span>" +
          '<button class="link-btn" data-accept type="button">' +
          (ans.accepted ? "Unmark as solution" : "Mark as solution") +
          "</button>" +
          "</div></div></div>";

        bindVotes(card, ans, renderAnswers);

        card.querySelector("[data-accept]").addEventListener("click", function () {
          var turningOn = !ans.accepted;
          item.answers.forEach(function (a) {
            a.accepted = false;
          });
          ans.accepted = turningOn;
          item.solved = turningOn;
          save();
          renderQuestion();
          renderAnswers();
          toast(turningOn ? "Marked as the solution" : "Solution unmarked");
        });

        answersEl.appendChild(card);
      });
    }

    var textarea = document.getElementById("a-text");
    var submit = document.getElementById("a-submit");

    submit.addEventListener("click", function () {
      var body = textarea.value.trim();
      if (!body) {
        textarea.focus();
        return;
      }
      withUser("Add a name so the asker knows who helped.", function (name) {
        item.answers.push({
          id: uid("a"),
          author: name,
          body: body,
          createdAt: Date.now(),
          votes: 1,
          myVote: 1,
          accepted: false
        });
        save();
        textarea.value = "";
        renderAnswers();
        toast("Answer posted");
      });
    });

    renderQuestion();
    renderAnswers();
  }

  /* ================= page: ask ================= */
  function pageAsk() {
    var title = document.getElementById("ask-title");
    var subject = document.getElementById("ask-subject");
    var body = document.getElementById("ask-body");
    var submit = document.getElementById("ask-submit");

    fillSubjects(subject, "Choose a subject");

    submit.addEventListener("click", function () {
      var t = title.value.trim();
      var s = subject.value;
      var b = body.value.trim();

      if (!t) {
        title.focus();
        toast("Your question needs a title");
        return;
      }
      if (!s) {
        subject.focus();
        toast("Pick a subject");
        return;
      }
      if (!b) {
        body.focus();
        toast("Add some detail so people can help");
        return;
      }

      withUser("Add a name so classmates know who is asking.", function (name) {
        var q = {
          id: uid("q"),
          title: t,
          body: b,
          subject: s,
          author: name,
          createdAt: Date.now(),
          votes: 1,
          myVote: 1,
          solved: false,
          answers: []
        };
        state.questions.unshift(q);
        save();
        location.href = "question.html?id=" + encodeURIComponent(q.id);
      });
    });
  }

  /* ================= page: buddies ================= */
  function pageBuddies() {
    var grid = document.getElementById("b-grid");
    var subject = document.getElementById("b-subject");
    var count = document.getElementById("b-count");

    fillSubjects(subject, "All subjects");

    function render() {
      var subj = subject.value;
      var items = state.buddies.filter(function (b) {
        return !subj || b.subjects.indexOf(subj) !== -1;
      });

      count.textContent =
        items.length + (items.length === 1 ? " student" : " students");
      grid.innerHTML = "";

      if (!items.length) {
        grid.innerHTML =
          '<div class="empty"><strong>No one listed yet</strong>' +
          "Nobody has signed up for that subject. Add yourself and be the first.</div>";
        return;
      }

      items.forEach(function (b) {
        var card = document.createElement("div");
        card.className = "card";
        card.innerHTML =
          '<div class="buddy-head">' +
          '<span class="buddy-avatar"><span>' +
          esc(initials(b.name)) +
          "</span></span>" +
          "<div><div class=\"buddy-name\">" +
          esc(b.name) +
          '</div><div class="buddy-grade">' +
          esc(b.grade) +
          "</div></div></div>" +
          '<p class="buddy-goal">' +
          esc(b.goal) +
          "</p>" +
          '<div class="chips">' +
          b.subjects
            .map(function (s) {
              return '<span class="tag">' + esc(s) + "</span>";
            })
            .join("") +
          "</div>" +
          '<div class="buddy-foot">' +
          '<span class="buddy-when">' +
          esc(b.when) +
          "</span>" +
          '<button class="btn btn-ghost btn-sm btn-req' +
          (b.requested ? " is-on" : "") +
          '" type="button">' +
          (b.requested ? "Request sent" : "Request buddy") +
          "</button></div>";

        card.querySelector(".btn-req").addEventListener("click", function () {
          withUser("Add a name so " + b.name.split(" ")[0] + " knows who asked.", function () {
            b.requested = !b.requested;
            save();
            render();
            toast(
              b.requested
                ? "Request sent to " + b.name.split(" ")[0]
                : "Request withdrawn"
            );
          });
        });

        grid.appendChild(card);
      });
    }

    subject.addEventListener("change", render);
    render();

    /* ---- add yourself ---- */
    var mySubject = document.getElementById("b-my-subject");
    var myGrade = document.getElementById("b-my-grade");
    var myGoal = document.getElementById("b-my-goal");
    var myWhen = document.getElementById("b-my-when");
    var mySubmit = document.getElementById("b-submit");

    fillSubjects(mySubject, "Choose a subject");

    mySubmit.addEventListener("click", function () {
      var s = mySubject.value;
      var goal = myGoal.value.trim();

      if (!s) {
        mySubject.focus();
        toast("Pick a subject");
        return;
      }
      if (!goal) {
        myGoal.focus();
        toast("Say what you want to work on");
        return;
      }

      withUser("Add a name so people can find you.", function (name) {
        state.buddies.unshift({
          id: uid("b"),
          name: name,
          grade: myGrade.value.trim() || "Student",
          subjects: [s],
          goal: goal,
          when: myWhen.value.trim() || "Flexible",
          requested: false
        });
        save();
        myGoal.value = "";
        myWhen.value = "";
        subject.value = "";
        render();
        toast("You are on the board");
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ================= boot ================= */
  setUpSignInModal();

  var page = document.body.dataset.page;
  if (page === "feed") pageFeed();
  else if (page === "question") pageQuestion();
  else if (page === "ask") pageAsk();
  else if (page === "buddies") pageBuddies();
})();
