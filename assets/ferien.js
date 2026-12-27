/* Ferien-Countdown in der oberen Leiste, "Jetzt"-Markierung und Teilen-Link */
(function () {
  "use strict";
  var wahl = document.getElementById("ferienland"), MERKER = "ferienland";
  var heute = new Date(), h = Date.UTC(heute.getFullYear(), heute.getMonth(), heute.getDate());
  function tage(datum) { var t = datum.split("-"); return Math.round((Date.UTC(t[0], t[1] - 1, t[2]) - h) / 86400000); }

  function zeigen() {
    var o = wahl.options[wahl.selectedIndex], alle = [].slice.call(wahl.options, 1), start, ende, vor = "in";
    if (wahl.value === "") {
      start = alle.map(function (x) { return x.dataset.ab; }).sort()[0];
      ende = alle.map(function (x) { return x.dataset.bis; }).sort().pop();
    } else { start = o.dataset.ab; ende = o.dataset.bis; }
    var n = tage(start), kopf, text;
    if (n > 0) {
      kopf = "Noch " + n + (n === 1 ? " Tag" : " Tage");
      text = wahl.value === "" ? "bis zu den ersten Sommerferien." : "bis zu den Sommerferien in";
    } else if (tage(ende) >= 0) { kopf = "Sommerferien!"; text = wahl.value === "" ? "Jetzt noch Restplätze finden." : "Jetzt noch Restplätze finden, auch in"; }
    else { kopf = "Nächster Sommer:"; text = wahl.value === "" ? "jetzt früh buchen." : "jetzt früh buchen, auch in"; }
    if (wahl.value === "Saarland" && text.slice(-3) === " in") text = text.slice(0, -2) + "im";
    document.getElementById("tage").textContent = kopf;
    document.getElementById("tage-text").textContent = text;
    // Breite des Auswahlfelds an den Namen anpassen
    var m = document.createElement("span");
    m.className = "mass"; m.textContent = o.text; wahl.parentNode.appendChild(m);
    wahl.style.width = "calc(" + Math.ceil(m.offsetWidth) + "px + 1.35rem)";
    m.remove();
  }
  function setzen(name) {
    wahl.value = name; zeigen();
    try { if (name) localStorage.setItem(MERKER, name); else localStorage.removeItem(MERKER); } catch (e) { /* nur für diese Seite */ }
  }
  if (wahl) {
    try { var alt = localStorage.getItem(MERKER); if (alt) wahl.value = alt; if (wahl.selectedIndex < 0) wahl.value = ""; } catch (e) { /* Standard */ }
    zeigen();
    if (document.fonts) document.fonts.ready.then(zeigen);
    if (!wahl.value && window.fetch) {
      // Noch nichts gewählt: Bundesland nach ungefährem Standort vorschlagen (netlify/edge-functions/bundesland.js)
      var KURZ = { BW: "Baden-Württemberg", BY: "Bayern", BE: "Berlin", BB: "Brandenburg", HB: "Bremen", HH: "Hamburg", HE: "Hessen", MV: "Mecklenburg-Vorpommern", NI: "Niedersachsen", NW: "Nordrhein-Westfalen", RP: "Rheinland-Pfalz", SL: "Saarland", SN: "Sachsen", ST: "Sachsen-Anhalt", SH: "Schleswig-Holstein", TH: "Thüringen" };
      fetch("/api/bundesland").then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) {
        if (wahl.value || !KURZ[d.land]) return;
        wahl.value = KURZ[d.land];
        if (wahl.selectedIndex < 0) wahl.value = "";
        zeigen();
      }).catch(function () { /* Auswahl bleibt von Hand */ });
    }
    wahl.addEventListener("change", function () { setzen(wahl.value); });
    [].forEach.call(document.querySelectorAll("[data-ab][data-name]"), function (k) {
      k.addEventListener("click", function () { setzen(k.dataset.name); });
    });
  }

  // Buchungszeiten: aktuelle Phase markieren (Okt-Nov, Dez-Feb, März-Mai, ab Juni)
  var z = document.querySelectorAll(".zeit > div");
  if (z.length === 4) {
    var mo = heute.getMonth(), i = mo > 8 && mo < 11 ? 0 : mo === 11 || mo < 2 ? 1 : mo < 5 ? 2 : 3;
    var s = document.createElement("span");
    s.className = "jetzt"; s.textContent = "Jetzt";
    z[i].querySelector("dt").appendChild(s);
  }

  // Teilen: Adresse der Seite anhängen
  [].forEach.call(document.querySelectorAll(".teilen"), function (a) {
    a.addEventListener("click", function () { if (a.href.indexOf("http", 8) < 0) a.href += encodeURIComponent(": " + location.href); });
  });
})();
