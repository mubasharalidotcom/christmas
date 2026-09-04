/**
 * Worldwide Christmas Countdown tool init.
 * Port of the live site's setupWorldwide() from the christmas-planner-hub bundle.
 * Computes the per-region days/clock for the selected zone and keeps it live.
 */
(function () {
  "use strict";
  var dayMs = 86400000;

  var regionNotes = {
    usa: "Christmas Day is December 25. Many families exchange gifts on Christmas morning.",
    uk: "Christmas Day is December 25, followed by Boxing Day on December 26.",
    canada:
      "Christmas Day is December 25. Boxing Day is widely observed on December 26, with statutory rules varying by province.",
    australia: "Christmas Day is December 25 during the Australian summer.",
    germany:
      "Many families exchange gifts on the evening of December 24. December 25 is a public holiday.",
    india: "Christmas Day is a public holiday on December 25. Customs vary widely across regions and communities.",
    philippines:
      "Christmas Day is December 25. Simbang Gabi is traditionally observed from December 16 to 24.",
    "new-zealand":
      "Christmas Day is December 25 during summer, followed by Boxing Day on December 26.",
    ireland:
      "Christmas Day is December 25, followed by St Stephen's Day on December 26.",
    "south-africa":
      "Christmas Day is December 25 during summer. December 26 is the Day of Goodwill.",
  };

  function datePartsInZone(date, zone) {
    var parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
    var values = {};
    parts.forEach(function (part) {
      if (part.type !== "literal") values[part.type] = Number(part.value);
    });
    return values;
  }

  function setupWorldwide() {
    var select = document.getElementById("hdc-region");
    if (!select) return;

    var params = new URLSearchParams(window.location.search);
    var requested = params.get("region");
    if (
      requested &&
      select.querySelector(
        'option[value="' + requested.replace(/[^a-z-]/g, "") + '"]'
      )
    ) {
      select.value = requested.replace(/[^a-z-]/g, "");
    }

    function updateRegion() {
      var option = select.options[select.selectedIndex];
      var zone = option.getAttribute("data-zone");
      var now = new Date();
      var local = datePartsInZone(now, zone);
      var localDate = Date.UTC(local.year, local.month - 1, local.day);
      var targetYear =
        localDate > Date.UTC(local.year, 11, 25)
          ? local.year + 1
          : local.year;
      var targetDate = Date.UTC(targetYear, 11, 25);
      var days = Math.max(0, Math.round((targetDate - localDate) / dayMs));
      var label = document.getElementById("hdc-region-label");
      var daysEl = document.getElementById("hdc-region-days");
      var timeEl = document.getElementById("hdc-region-time");
      var noteEl = document.getElementById("hdc-region-note");
      if (label) label.textContent = option.textContent;
      if (daysEl) daysEl.textContent = String(days);
      if (timeEl)
        timeEl.textContent = new Intl.DateTimeFormat("en", {
          timeZone: zone,
          dateStyle: "full",
          timeStyle: "long",
        }).format(now);
      if (noteEl) noteEl.textContent = regionNotes[select.value] || "";
    }

    select.addEventListener("change", updateRegion);
    updateRegion();
    window.setInterval(updateRegion, 30000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupWorldwide);
  } else {
    setupWorldwide();
  }
})();
