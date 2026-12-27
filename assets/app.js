(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Einwilligung ---------- */
  var MERKER = "check24-einwilligung"; // "ja" oder "nein"
  function lies() { try { return localStorage.getItem(MERKER); } catch (e) { return null; } }
  function merke(wert) { try { localStorage.setItem(MERKER, wert); } catch (e) { /* gilt dann nur für diesen Besuch */ } }

  function zustimmen() {
    merke("ja");
    $("einwilligung").hidden = true;
    ladeVergleich();
    ladeBanner();
  }
  function ablehnen() {
    var warGeladen = !!document.querySelector("#maske-ziel > *, #banner img");
    merke("nein");
    $("einwilligung").hidden = true;
    if (warGeladen) location.reload(); // entfernt bereits geladene CHECK24-Inhalte
  }
  $("ja").addEventListener("click", zustimmen);
  $("nein").addEventListener("click", ablehnen);
  if ($("maske-laden")) $("maske-laden").addEventListener("click", zustimmen);
  $("einstellungen").addEventListener("click", function () {
    $("einwilligung").hidden = false;
    $("ja").focus();
  });

  /* ---------- Auswahl von Reiseziel und Ferien ---------- */
  var auswahl = {}; // ziel, zielName, ab, bis, land
  function zeigeAuswahl() {
    var teile = [];
    if (auswahl.zielName) teile.push(auswahl.zielName);
    if (auswahl.land) teile.push("Sommerferien " + auswahl.land);
    var text = teile.join(", ");
    $("wahl-text").textContent = text || "Wohin soll es gehen?";
    $("wahl-zeile").hidden = !text;
    $("wahl-zeile").firstElementChild.textContent = "Ihre Auswahl: " + text;
    [].forEach.call(document.querySelectorAll("[data-ziel],[data-ab]"), function (k) {
      k.setAttribute("aria-pressed", k.dataset.ziel ? k.dataset.ziel === auswahl.ziel : k.dataset.name === auswahl.land);
    });
    // Ist CHECK24 schon freigegeben, sofort mit der neuen Auswahl laden
    if ($("maske-ziel").firstChild) {
      $("maske-ziel").textContent = "";
      ladeVergleich();
    }
  }
  [].forEach.call(document.querySelectorAll("[data-ziel],[data-ab]"), function (k) {
    k.addEventListener("click", function () {
      if (k.dataset.ziel) { auswahl.ziel = k.dataset.ziel; auswahl.zielName = k.dataset.name; }
      else { auswahl.ab = k.dataset.ab; auswahl.bis = k.dataset.bis; auswahl.land = k.dataset.name; }
      zeigeAuswahl();
      $("buchen").scrollIntoView();
    });
  });
  if ($("wahl-weg")) $("wahl-weg").addEventListener("click", function () { auswahl = {}; zeigeAuswahl(); });

  /* ---------- CHECK24-Werbebanner ---------- */
  function ladeBanner() {
    var platz = $("banner");
    if (!platz || platz.querySelector("img")) return;
    var bild = new Image(468, 60);
    bild.alt = "Pauschalreisen bei CHECK24 vergleichen";
    // Der Platz wird erst sichtbar, wenn das Bild da ist (z. B. nicht bei Werbeblockern)
    bild.onload = function () { platz.hidden = false; };
    bild.src = "https://a.check24.net/misc/view.php?pid=277016&aid=257&cat=9";
    platz.querySelector("a").appendChild(bild);
  }

  /* ---------- CHECK24-Vergleichsrechner ---------- */
  function ladeVergleich() {
    if (!$("maske-ziel") || $("maske-ziel").firstChild) return;
    var id = String((window.SEITE || {}).check24PartnerId || "").trim();
    var status = $("maske-status");
    status.hidden = false;
    if (!/^\d+$/.test(id)) {
      status.textContent = "Der Vergleichsrechner ist noch nicht eingerichtet: In assets/config.js fehlt die CHECK24-Partner-ID.";
      return;
    }
    $("maske-start").hidden = true;
    status.textContent = "Vergleichsrechner wird geladen …";

    var ziel = document.createElement("div");
    ziel.id = "c24pp-package-iframe";
    ziel.style.width = "100%";
    ziel.setAttribute("data-offer", window.SEITE.check24Angebot || "allgemein");
    ziel.setAttribute("data-scrollto", "begin");
    ziel.setAttribute("data-forward-url", "no");
    if (auswahl.ziel) ziel.setAttribute("data-area-id", auswahl.ziel);
    if (auswahl.ab) {
      var morgen = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
      if (auswahl.bis > morgen) {
        ziel.setAttribute("data-departure-date", auswahl.ab > morgen ? auswahl.ab : morgen);
        ziel.setAttribute("data-return-date", auswahl.bis);
      }
    }
    $("maske-ziel").appendChild(ziel);

    var fertig = false;
    var fehler = function () {
      if (fertig) return;
      fertig = true;
      beobachter.disconnect();
      if (!ziel.isConnected) return; // inzwischen wurde neu ausgewählt
      $("maske-ziel").textContent = "";
      $("maske-start").hidden = false;
      status.hidden = false;
      status.textContent = "Der Vergleichsrechner konnte nicht geladen werden. Schalten Sie einen Werbeblocker für diese Seite aus und versuchen Sie es erneut.";
    };
    var beobachter = new MutationObserver(function () {
      if ($("maske-ziel").querySelector("iframe")) {
        fertig = true;
        beobachter.disconnect();
        status.hidden = true;
      }
    });
    beobachter.observe($("maske-ziel"), { childList: true, subtree: true });

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://files.check24.net/widgets/auto/" + id + "/c24pp-package-iframe/package-iframe.js";
    s.onerror = fehler;
    document.body.appendChild(s);
    setTimeout(fehler, 15000);
  }

  // Menü am Handy nach einem Klick schließen
  [].forEach.call(document.querySelectorAll(".menue a"), function (a) {
    a.addEventListener("click", function () { a.closest("details").open = false; });
  });

  var wahl = lies();
  if (wahl === "ja") { ladeVergleich(); ladeBanner(); }
})();
