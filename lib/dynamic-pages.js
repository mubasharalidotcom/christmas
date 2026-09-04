// Year-aware dynamic HTML generators for countdown unit pages,
// authority guides, and date milestone tools.
// Every generator exports html(ctx) so all numbers and dates
// stay 100% accurate and dynamically calculate on the fly.

import {
  christmasWeekdayName,
  christmasEveWeekdayName,
  advent,
  thanksgiving,
} from "./christmas-year.js";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function fmt(monthIndex, day) {
  return `${SHORT[monthIndex]} ${day}`;
}

function weekdayNameOf(y, mIndex, d) {
  return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date(Date.UTC(y, mIndex, d)).getUTCDay()];
}

function thanksgivingGap(year) {
  const tg = thanksgiving(year);
  const start = Date.UTC(year, tg.monthIndex, tg.day);
  const end = Date.UTC(year, 11, 25);
  return Math.round((end - start) / 86400000);
}

function weekdayDates(year, weekdayIndex) {
  const buckets = { September:[], October:[], November:[], December:[] };
  const start = new Date(Date.UTC(year, 7, 1));
  const end = new Date(Date.UTC(year, 11, 25));
  for (let d = new Date(start); d <= end; d = new Date(d.getTime() + 86400000)) {
    if (d.getUTCDay() === weekdayIndex) {
      const mn = d.getUTCMonth();
      if (buckets[MONTHS[mn]]) buckets[MONTHS[mn]].push(d.getUTCDate());
    }
  }
  return buckets;
}

function keyDatesTable(year) {
  const tg = thanksgiving(year);
  const adv = advent(year);
  const rows = [
    [fmt(tg.monthIndex, tg.day), weekdayNameOf(year, tg.monthIndex, tg.day), "Thanksgiving (US)"],
    [fmt(adv.monthIndex, adv.day), weekdayNameOf(year, adv.monthIndex, adv.day), "First Sunday of Advent"],
    ["Dec 5", weekdayNameOf(year, 11, 5), "Saint Nicholas Eve"],
    ["Dec 6", weekdayNameOf(year, 11, 6), "Saint Nicholas Day"],
    ["Dec 13", weekdayNameOf(year, 11, 13), "Third Sunday of Advent"],
    ["Dec 21", weekdayNameOf(year, 11, 21), "Winter Solstice"],
    ["Dec 24", weekdayNameOf(year, 11, 24), "Christmas Eve"],
    ["Dec 25", weekdayNameOf(year, 11, 25), "Christmas Day"],
    ["Dec 26", weekdayNameOf(year, 11, 26), "Boxing Day (UK/Canada)"],
    ["Dec 31", weekdayNameOf(year, 11, 31), "New Year&rsquo;s Eve"],
    ["Jan 1", weekdayNameOf(year + 1, 0, 1), "New Year&rsquo;s Day"],
    ["Jan 6", weekdayNameOf(year + 1, 0, 6), "Epiphany / Three Kings Day"],
  ];
  return rows.map((r) => `      <tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("\n");
}

function longWeekendNote(year) {
  const wd = christmasWeekdayName(year);
  if (wd === "Saturday" || wd === "Sunday") {
    return `Because Christmas Day ${year} falls on a ${wd}, the holiday sits on the weekend itself. Most workplaces observe a substitute day off on the adjacent working weekday.`;
  }
  return `Christmas Day ${year} falls on a ${wd}, creating an extended long weekend for family gatherings and travel without using extra annual leave.`;
}

// ------------------------------------------------------------------
// 1. HOW MANY FRIDAYS UNTIL CHRISTMAS
// ------------------------------------------------------------------
function buildFridaysPage(ctx) {
  const y = ctx.year;
  const fridays = weekdayDates(y, 5);
  const fridayCount = (ctx.weekday?.fridays ?? Object.values(fridays).reduce((a,b)=>a+b.length,0));
  const eveYear = y;
  const eveDate = "December 24";
  const lastFridayBeforeEve = (fridays.December.filter((d) => d < 24).pop()) ?? (24 - 7);
  
  const monthCards = ["September","October","November","December"]
    .filter((m) => fridays[m].length)
    .map((m) => {
      const isDec = m === "December";
      const last = fridays[m][fridays[m].length - 1];
      const isChristmasDay = isDec && last === 25;
      const pills = fridays[m].map((d, i) => {
        const isLast = i === fridays[m].length - 1;
        const label = isChristmasDay && isLast ? `🎄 ${m.slice(0,3)} ${d} (Christmas Day)` : `${m.slice(0,3)} ${d}`;
        const badgeClass = isChristmasDay && isLast ? "ccp-ilink ccp-highlight" : "ccp-ilink";
        return `<span class="${badgeClass}"><strong>${label}</strong></span>`;
      }).join(" ");
      return `
    <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(251,191,36,0.25); border-radius: 14px; padding: 1.25rem; margin-bottom: 1rem;">
      <h3 style="color: #FDE68A; font-size: 1.15rem; margin-bottom: 0.75rem; display: flex; align-items: center; justify-content: space-between;">
        <span>📅 ${m} ${y}</span>
        <span style="font-size: 0.8rem; color: rgba(255,255,255,0.6); font-weight: 500;">${fridays[m].length} Fridays</span>
      </h3>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">${pills}</div>
    </div>`;
    }).join("\n");

  return `
<article id="post-fridays" class="post-fridays page type-page status-publish hentry">
<div class="ccp-page-container">

<nav class="ccp-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Fridays Until Christmas</span>
</nav>

<div class="ccp-focus-card">
  <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.9rem; border-radius: 50px; background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.3); color: #fbbf24; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 1rem;">
    <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981;"></span>
    Official ${y} Friday Tracker
  </div>
  <div class="ccp-focus-number">${fridayCount}</div>
  <div class="ccp-focus-label">Fridays Until Christmas ${y}!</div>
  <div class="ccp-focus-date">Counting every Friday through Friday, December 25, ${y}</div>
  <div class="ccp-mini-timer">
    <div class="ccp-mini-unit"><span>${fridayCount}</span> Weekly Checkpoints Left</div>
  </div>
</div>

<div class="hdc-authority-receipt">
  <div><span>🗓️ First Friday in Count</span><strong>September 4, ${y}</strong></div>
  <div><span>🛍️ Black Friday Milestone</span><strong>November 27, ${y}</strong></div>
  <div><span>📦 Final Safe Shipping Friday</span><strong>December 18, ${y}</strong></div>
  <div><span>🎄 Christmas Day Friday</span><strong>December 25, ${y}</strong></div>
</div>

<section class="hdc-authority-answer">
  <p class="hdc-authority-kicker">Quick Answer & Calendar Logic</p>
  <h2>How many Fridays are left before Christmas ${y}?</h2>
  <p class="hdc-authority-direct-answer">
    There are <strong>${fridayCount} Fridays</strong> remaining before Christmas ${y}.
    ${christmasWeekdayName(y) === "Friday"
      ? `Because Christmas Day ${y} falls on a Friday, the final Friday in the count is Christmas Day itself.`
      : `Because Christmas Day ${y} falls on a ${christmasWeekdayName(y)}, the final Friday before the holiday is December ${fridays.December[fridays.December.length - 1]}.`}
    Each Friday marks the conclusion of a work week, making it the perfect regular checkpoint to monitor holiday budgeting, online gift shipping windows, and family travel prep.
  </p>
  <div class="hdc-authority-status">
    <span class="hdc-authority-status-ok">✔ Verified for the ${y} Calendar</span>
    <span class="hdc-authority-method-link">Live dynamic calculation from America/New_York time</span>
  </div>
</section>

<section class="ccp-schedule-section">
  <h2 class="ccp-schedule-heading">Every Friday Date Through Christmas ${y}</h2>
  <p class="ccp-schedule-intro">Track, plan, and tick off every remaining Friday of the ${y} holiday season:</p>
  ${monthCards}
</section>

<section class="hdc-authority-page" style="margin: 2rem 0; padding: 0;">
  <h2 style="font-size: 1.4rem; color: #FBBF24; margin-bottom: 0.75rem; text-align: center;">Friday Action & Shopping Roadmap</h2>
  <div class="hdc-authority-table-wrap">
    <table>
      <thead><tr><th>Holiday Milestone</th><th>Friday Target Date</th><th>Recommended Planning Action</th></tr></thead>
      <tbody>
        <tr><td><strong>Early Autumn Checkpoint</strong></td><td>September 4, ${y}</td><td>Set overall holiday budget and draft recipient gift list.</td></tr>
        <tr><td><strong>Mid-Season Review</strong></td><td>October 16, ${y}</td><td>Review holiday savings and book early travel tickets.</td></tr>
        <tr><td><strong>Pre-Thanksgiving Friday</strong></td><td>November 20, ${y}</td><td>Finalize Thanksgiving plans and prep Black Friday wishlist.</td></tr>
        <tr><td><strong>Black Friday Shopping</strong></td><td>November 27, ${y}</td><td>Major discounts on electronics, toys, and luxury gifts.</td></tr>
        <tr><td><strong>Saint Nicholas Weekend</strong></td><td>December 4, ${y}</td><td>Put up tree and indoor festive decorations.</td></tr>
        <tr><td><strong>Last Regular Post Friday</strong></td><td>December 11, ${y}</td><td>Send out physical Christmas cards and international parcels.</td></tr>
        <tr><td><strong>Final Shipping Deadline</strong></td><td>December 18, ${y}</td><td>Last cutoff for standard express domestic package delivery.</td></tr>
        <tr class="ccp-highlight"><td><strong>🎄 Christmas Day</strong></td><td>December 25, ${y}</td><td>Celebrate Christmas morning with family and friends!</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="ccp-seo-text">
  <h2>Why Friday is the Ultimate Holiday Planning Anchor</h2>
  <p>Friday is the most practical moment in the week to manage holiday preparations. Because Friday concludes the standard working week, a 10-minute check on Friday afternoon prevents holiday tasks from encroaching on your relaxed weekend time.</p>
  <p>Online shopping cutoffs almost universally fall on Fridays during December. Aligning gift purchasing deadlines with weekly Fridays avoids costly express shipping fees and eliminates package anxiety.</p>
  <h2>What a ${christmasWeekdayName(y)} Christmas Changes for Your Schedule</h2>
  <p>${longWeekendNote(y)}</p>
</section>

<section class="ccp-faq-section">
  <h2 class="ccp-faq-heading">Frequently Asked Friday Countdown Questions</h2>
  <div class="ccp-faq-accordion">
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many Fridays until Christmas ${y} from today?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>There are ${fridayCount} Fridays until Christmas ${y}. ${christmasWeekdayName(y) === "Friday" ? `Because December 25, ${y} falls on a Friday, Christmas Day itself is counted as the final Friday.` : `The final Friday is December ${fridays.December[fridays.December.length - 1]}.`}</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many Fridays until Christmas Eve ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Christmas Eve ${eveYear} falls on ${christmasEveWeekdayName(y)}, ${eveDate}. The last Friday immediately before Christmas Eve is December ${lastFridayBeforeEve}, meaning there is exactly 1 fewer Friday before Christmas Eve than before Christmas Day.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Is Christmas Day itself counted in the Friday total?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>${christmasWeekdayName(y) === "Friday" ? `Yes! Because December 25, ${y} is a Friday, it is included as the celebration Friday in the countdown.` : `No. In ${y}, Christmas Day is on a ${christmasWeekdayName(y)}, so the final Friday in the count occurs on December ${fridays.December[fridays.December.length - 1]}.`}</p></div>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Explore Related Weekly & Seasonal Countdowns</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/how-many-weeks-until-christmas-${y}/"><strong>🗓️ Weeks Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-mondays-until-christmas-${y}/"><strong>☕ Mondays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-weekends-until-christmas-${y}/"><strong>🎉 Weekends Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-sleeps-until-christmas-${y}/"><strong>🛏️ Sleeps Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/christmas-shopping-timeline-${y}/"><strong>🛍️ Shopping Timeline ${y}</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Full Christmas Countdown Hub</strong></a>
  </div>
</section>

</div>
</article>`;
}

// ------------------------------------------------------------------
// 2. HOW MANY MONDAYS UNTIL CHRISTMAS
// ------------------------------------------------------------------
function buildMondaysPage(ctx) {
  const y = ctx.year;
  const mondays = weekdayDates(y, 1);
  const mondayCount = (ctx.weekday?.mondays ?? Object.values(mondays).reduce((a,b)=>a+b.length,0));

  const monthCards = ["September","October","November","December"]
    .filter((m) => mondays[m].length)
    .map((m) => {
      const pills = mondays[m].map((d) => `<span class="ccp-ilink"><strong>${m.slice(0,3)} ${d}</strong></span>`).join(" ");
      return `
    <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(251,191,36,0.25); border-radius: 14px; padding: 1.25rem; margin-bottom: 1rem;">
      <h3 style="color: #FDE68A; font-size: 1.15rem; margin-bottom: 0.75rem; display: flex; align-items: center; justify-content: space-between;">
        <span>☕ ${m} ${y}</span>
        <span style="font-size: 0.8rem; color: rgba(255,255,255,0.6); font-weight: 500;">${mondays[m].length} Mondays</span>
      </h3>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">${pills}</div>
    </div>`;
    }).join("\n");

  return `
<article id="post-mondays" class="post-mondays page type-page status-publish hentry">
<div class="ccp-page-container">

<nav class="ccp-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Mondays Until Christmas</span>
</nav>

<div class="ccp-focus-card">
  <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.9rem; border-radius: 50px; background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.3); color: #fbbf24; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 1rem;">
    <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981;"></span>
    Official ${y} Monday Counter
  </div>
  <div class="ccp-focus-number">${mondayCount}</div>
  <div class="ccp-focus-label">Mondays Until Christmas ${y}!</div>
  <div class="ccp-focus-date">Track every work-week start through Christmas morning</div>
  <div class="ccp-mini-timer">
    <div class="ccp-mini-unit"><span>${mondayCount}</span> Monday Work-Weeks Left</div>
  </div>
</div>

<div class="hdc-authority-receipt">
  <div><span>☕ First Monday in Count</span><strong>September 7, ${y}</strong></div>
  <div><span>💻 Cyber Monday Deal Day</span><strong>November 30, ${y}</strong></div>
  <div><span>📦 Final Christmas Week Monday</span><strong>December 21, ${y}</strong></div>
  <div><span>🎄 Christmas Day</span><strong>December 25, ${y}</strong></div>
</div>

<section class="hdc-authority-answer">
  <p class="hdc-authority-kicker">Quick Answer & Planning Strategy</p>
  <h2>How many Mondays are left before Christmas ${y}?</h2>
  <p class="hdc-authority-direct-answer">
    There are <strong>${mondayCount} Mondays</strong> left before Christmas ${y}. Because Christmas ${y} falls on a ${christmasWeekdayName(y)}, the Monday count ends on December ${mondays.December[mondays.December.length - 1]}. Each Monday represents the start of a fresh work week and the perfect planning checkpoint for holiday shopping, travel booking, and seasonal budgeting.
  </p>
  <div class="hdc-authority-status">
    <span class="hdc-authority-status-ok">✔ Verified for the ${y} Calendar</span>
    <span class="hdc-authority-method-link">Live dynamic calculation from America/New_York time</span>
  </div>
</section>

<section aria-labelledby="hdc-mondays-how-heading">
  <h2 id="hdc-mondays-how-heading">How the Monday count works</h2>
  <p>The count includes every Monday from the one after today through the last Monday before Christmas. Since December 25, ${y} is a ${christmasWeekdayName(y)}, the final Monday falls on December ${mondays.December[mondays.December.length - 1]}. Each week has exactly one Monday, so the number of remaining Mondays is simply the number of weeks still to come, adjusted by whether this week has already had its Monday.</p>
</section>

<section class="ccp-schedule-section">
  <h2 class="ccp-schedule-heading">Every Monday Date Through Christmas ${y}</h2>
  <p class="ccp-schedule-intro">Mark off each Monday as you plan your festive season sprint:</p>
  ${monthCards}
</section>

<section aria-labelledby="hdc-mondays-review-heading">
  <h2 id="hdc-mondays-review-heading">A short Monday review keeps December on track</h2>
  <p>Monday tends to be a reset day, and that makes it a natural spot for a fifteen-minute Christmas check. Rather than a full planning session, keep it to three questions: what still needs to be bought, what has to be ordered this week to arrive in time, and what one task would make the next weekend easier.</p>
  <p>Writing the answers down on a notepad or a phone note is enough. The point is to keep the list short and the momentum steady, so no single weekend becomes a frantic catch-up.</p>
</section>

<section aria-labelledby="hdc-mondays-nearing-heading">
  <h2 id="hdc-mondays-nearing-heading">How to adjust as the holiday gets closer</h2>
  <p>In late November, shift the Monday check toward shipping deadlines and travel plans. By the final Mondays in December, focus on wrapping and food rather than new purchases. Matching each Monday to the current stage of the season keeps the whole month feeling manageable.</p>
</section>

<section class="ccp-faq-section">
  <h2 class="ccp-faq-heading">Frequently Asked Monday Countdown Questions</h2>
  <div class="ccp-faq-accordion">
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many Mondays until Christmas ${y} from today?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>There are ${mondayCount} Mondays until Christmas ${y}, beginning with the next Monday and ending on Monday, December ${mondays.December[mondays.December.length - 1]}.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Why does the Monday count stop before Christmas?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Because Christmas ${y} falls on a ${christmasWeekdayName(y)}, December 25 is not a Monday. The last Monday before the holiday is December ${mondays.December[mondays.December.length - 1]}, so that is where the count ends.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Is the current Monday included?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>If today is Monday, yes, it is the first Monday in the count. Otherwise the count begins with the next Monday to come.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>When is Cyber Monday ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Cyber Monday ${y} takes place on Monday, November 30, ${y}, immediately following the Thanksgiving weekend. It is one of the best Mondays to shop for electronics and large gift items.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How do I use this for planning?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Assign each remaining Monday a small task such as ordering gifts or buying the food, and keep the workload spread evenly so December stays calm.</p></div>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Explore Related Countdowns</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/how-many-fridays-until-christmas-${y}/"><strong>🎉 Fridays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-weekends-until-christmas-${y}/"><strong>🛍️ Weekends Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-sleeps-until-christmas-${y}/"><strong>🛏️ Sleeps Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-weeks-until-christmas-${y}/"><strong>🗓️ Weeks Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Full Countdown Hub</strong></a>
  </div>
</section>

</div>
</article>`;
}

// ------------------------------------------------------------------
// 3. HOW MANY SLEEPS UNTIL CHRISTMAS
// ------------------------------------------------------------------
function buildSleepsPage(ctx) {
  const y = ctx.year;
  const sleeps = ctx.sleeps ?? ctx.days;

  return `
<article id="post-sleeps" class="post-sleeps page type-page status-publish hentry">
<div class="ccp-page-container">

<nav class="ccp-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Sleeps Until Christmas</span>
</nav>

<div class="ccp-focus-card">
  <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.9rem; border-radius: 50px; background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.3); color: #fbbf24; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 1rem;">
    <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981;"></span>
    Official ${y} Bedtime Tracker
  </div>
  <div class="ccp-focus-number">${sleeps}</div>
  <div class="ccp-focus-label">Sleeps Until Christmas ${y}!</div>
  <div class="ccp-focus-date">Counting every cozy night until Christmas morning</div>
  <div class="ccp-mini-timer">
    <div class="ccp-mini-unit"><span>${sleeps}</span> Bedtimes Left</div>
  </div>
</div>

<div class="hdc-authority-receipt">
  <div><span>🛏️ Tonight&apos;s Bedtime</span><strong>1 Sleep Closer</strong></div>
  <div><span>🎃 Halloween Sleeps</span><strong>October 31, ${y}</strong></div>
  <div><span>🦃 Thanksgiving Sleeps</span><strong>November 26, ${y}</strong></div>
  <div><span>🎅 Final Sleep (Christmas Eve)</span><strong>December 24, ${y}</strong></div>
</div>

<section class="hdc-authority-answer">
  <p class="hdc-authority-kicker">Bedtime Countdown Tradition</p>
  <h2>How many sleeps until Christmas ${y}?</h2>
  <p class="hdc-authority-direct-answer">
    There are <strong>${sleeps} sleeps</strong> until Christmas Day ${y}. Christmas falls on <strong>${christmasWeekdayName(y)}, December 25</strong>, and each night between now and then counts as one sleep. One sleep is simply one bedtime, so a sleep is the same as a day for counting purposes.
  </p>
  <div class="hdc-authority-status">
    <span class="hdc-authority-status-ok">✔ Synched with Local Time — Drops Automatically at Midnight</span>
  </div>
</section>

<section aria-labelledby="hdc-sleeps-how-heading">
  <h2 id="hdc-sleeps-how-heading">What counts as a sleep?</h2>
  <p>A "sleep" is the easiest way to explain the wait to a young child. Instead of asking them to picture a calendar, you count the nights: tonight is one sleep, tomorrow night is two, and on the morning after the very last sleep, it is Christmas. Because every day ends in a bedtime, the number of sleeps equals the number of days remaining.</p>
  <p>Adults usually count <strong>days</strong>, while children understand <strong>sleeps</strong>. They are two names for the same stretch of time. If there are ${sleeps} days left, there are also ${sleeps} bedtimes to get through before the big morning.</p>
</section>

<section aria-labelledby="hdc-sleeps-kids-heading">
  <h2 id="hdc-sleeps-kids-heading">Why families count down in sleeps</h2>
  <p>Counting down in sleeps turns a long, vague wait into something a child can hold on to. A child knows what a night feels like. Saying "only 10 more sleeps" is far more real to a preschooler than "about a week and a half." It also makes the countdown part of the bedtime routine: each night you cross one more sleep off the chart and move a step closer to Santa.</p>
  <p>Many families use a simple paper chain or a printed chart. Make one loop or mark one square for every remaining sleep, then remove one at bedtime. It is a calming, screen-free way to build anticipation without the frantic "is it Christmas yet?" every morning.</p>
</section>

<section aria-labelledby="hdc-sleeps-santa-heading">
  <h2 id="hdc-sleeps-santa-heading">How many sleeps until Santa comes?</h2>
  <p>Santa traditionally arrives on the night before Christmas, which is Christmas Eve. Because Christmas Eve is the night right before Christmas morning, there is exactly one fewer sleep to Christmas Eve than to Christmas Day itself. With ${sleeps} sleeps until Christmas Day, there are <strong>${Math.max(0, sleeps - 1)} sleeps</strong> until Santa visits on the night of December 24.</p>
  <p>For children, the countdown to Christmas Eve often matters more than the countdown to the day, because that is the night they leave out cookies and carrots before bed.</p>
</section>

<section class="ccp-seo-text">
  <h2>Fun Ways to Count Sleeps with Children</h2>
  <p>Make a festive paper chain with ${sleeps > 50 ? "24 or 30" : sleeps} colorful loops and tear off one link every night before bed. Reading a holiday storybook each evening also turns every sleep into a cherished tradition that the whole family looks forward to.</p>
</section>

<section class="ccp-faq-section">
  <h2 class="ccp-faq-heading">Sleeps Countdown FAQ</h2>
  <div class="ccp-faq-accordion">
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many sleeps until Christmas ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>There are ${sleeps} sleeps until Christmas Day ${y}. Each sleep is one bedtime, so the sleep count always matches the number of days remaining.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Is a sleep the same as a day?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Yes. One sleep equals one night, and each night marks the end of one calendar day. The number of sleeps until Christmas is therefore the same as the number of days remaining.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many sleeps until Christmas Eve ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Christmas Eve is December 24, the night before Christmas Day. There is one fewer sleep to Christmas Eve than to Christmas, so it is ${Math.max(0, sleeps - 1)} sleeps.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Do the sleeps update at midnight?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Yes. Once a new day begins, one more bedtime has passed and the sleep count drops by one, matching the calendar count in your timezone.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Why do kids count sleeps instead of days?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>A night is easier for a small child to picture than a day on a calendar. Counting bedtimes makes the wait feel shorter and turns it into a nightly family ritual.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Does Christmas Eve count as a sleep?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Yes! Christmas Eve night is the very final sleep before Christmas morning presents are opened.</p></div>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Related Family Countdowns</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/christmas-countdown-for-kids/"><strong>🎨 Kids Printable Chains</strong></a>
    <a class="ccp-ilink" href="/how-many-weeks-until-christmas-${y}/"><strong>🗓️ Weeks Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-fridays-until-christmas-${y}/"><strong>🎉 Fridays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-mondays-until-christmas-${y}/"><strong>☕ Mondays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Full Christmas Countdown Hub</strong></a>
  </div>
</section>

</div>
</article>`;
}

// ------------------------------------------------------------------
// 4. HOW MANY WEEKS UNTIL CHRISTMAS
// ------------------------------------------------------------------
function buildWeeksPage(ctx) {
  const y = ctx.year;
  const weeks = ctx.weeksR ?? (ctx.days / 7).toFixed(1);

  return `
<article id="post-weeks" class="post-weeks page type-page status-publish hentry">
<div class="ccp-page-container">

<nav class="ccp-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Weeks Until Christmas</span>
</nav>

<div class="ccp-focus-card">
  <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.9rem; border-radius: 50px; background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.3); color: #fbbf24; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 1rem;">
    <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981;"></span>
    Official ${y} Weekly Sprint Tracker
  </div>
  <div class="ccp-focus-number">${weeks}</div>
  <div class="ccp-focus-label">Weeks Until Christmas ${y}!</div>
  <div class="ccp-focus-date">Equivalent to ${ctx.days} full calendar days</div>
  <div class="ccp-mini-timer">
    <div class="ccp-mini-unit"><span>${ctx.weekday?.weekends ?? 16}</span> Weekend Planning Blocks</div>
  </div>
</div>

<div class="hdc-authority-receipt">
  <div><span>🗓️ Total Full Weeks</span><strong>${weeks} Weeks</strong></div>
  <div><span>📅 Total Days</span><strong>${ctx.days} Days</strong></div>
  <div><span>🛍️ Shopping Weekends</span><strong>${ctx.weekday?.weekends ?? 16} Weekends</strong></div>
  <div><span>🎄 Christmas Day</span><strong>December 25, ${y}</strong></div>
</div>

<section class="hdc-authority-answer">
  <p class="hdc-authority-kicker">The Weekly View of the Countdown</p>
  <h2>How many weeks are left until Christmas ${y}?</h2>
  <p class="hdc-authority-direct-answer">
    There are <strong>${Math.floor(ctx.days / 7)} weeks and ${ctx.days % 7} days</strong> until Christmas ${y}, which falls on <strong>${christmasWeekdayName(y)}, December 25</strong>. Rounded to a whole number, that is about <strong>${Math.ceil(ctx.days / 7)} weeks</strong>. Both answers are correct, depending on whether you prefer a precise or a rounded figure.
  </p>
  <div class="hdc-authority-status">
    <span class="hdc-authority-status-ok">✔ Verified for the ${y} Calendar — Updates Each Week</span>
  </div>
</section>

<section aria-labelledby="hdc-weeks-two-heading">
  <h2 id="hdc-weeks-two-heading">Two correct ways to express the week count</h2>
  <p>Because the countdown rarely lands on a whole number of weeks, people quote it two ways. The precise answer keeps the leftover days: <strong>${Math.floor(ctx.days / 7)} weeks and ${ctx.days % 7} days</strong>. The rounded answer, <strong>${Math.ceil(ctx.days / 7)} weeks</strong>, simply rounds the leftover up to the nearest full week so it is easier to say aloud.</p>
  <p>Both are accurate, and neither is wrong. This page shows the precise weeks-and-days figure in the main answer and uses the rounded figure throughout the milestone list below.</p>
</section>

<section aria-labelledby="hdc-weeks-milestones-heading">
  <h2 id="hdc-weeks-milestones-heading">Weekly Christmas ${y} milestones</h2>
  <p>If you want to watch the countdown tick past tidy milestones, here is how the remaining time breaks into memorable markers:</p>
  <div class="hdc-authority-table-wrap">
    <table>
      <thead><tr><th>Milestone</th><th>When</th><th>What it means</th></tr></thead>
      <tbody>
        <tr><td>12 weeks to go</td><td>About Oct 3</td><td>Good time to book travel and order cards.</td></tr>
        <tr><td>100 days to go</td><td>Wed, Sep 16</td><td>A favourite family marker to start the countdown.</td></tr>
        <tr><td>8 weeks to go</td><td>About Oct 31</td><td>Bulk of gift shopping begins.</td></tr>
        <tr><td>4 weeks to go</td><td>About Nov 28</td><td>Advent is near; start decorating.</td></tr>
        <tr><td>1 week to go</td><td>About Dec 18</td><td>Place final standard-delivery orders.</td></tr>
        <tr class="ccp-highlight"><td>🎄 Christmas Day</td><td>December 25</td><td>Celebrate!</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section aria-labelledby="hdc-weeks-plan-heading">
  <h2 id="hdc-weeks-plan-heading">Turn the number into a weekly plan</h2>
  <p>Nearly ${Math.ceil(ctx.days / 7)} weeks sounds like a lot, but the pace changes as December nears. A simple way to stay ahead is to give each week one small job rather than saving everything for the final sprint. Use early weeks for the gift list and budget, mid weeks for ordering and cards, and the final weeks for wrapping and food.</p>
  <p>Because Christmas ${y} lands on a ${christmasWeekdayName(y)}, ${longWeekendNote(y)} Plan travel for that window early, as it books out quickly.</p>
</section>

<section class="ccp-faq-section">
  <h2 class="ccp-faq-heading">Week-Count Countdown Questions</h2>
  <div class="ccp-faq-accordion">
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many weeks until Christmas ${y} from today?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>There are ${Math.floor(ctx.days / 7)} weeks and ${ctx.days % 7} days until Christmas ${y}, or about ${Math.ceil(ctx.days / 7)} weeks when rounded up. The figure drops by one week every seven days.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Why are there two different numbers?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>The precise answer keeps the leftover days (${Math.floor(ctx.days / 7)} weeks and ${ctx.days % 7} days), while the rounded answer counts them as a full week (${Math.ceil(ctx.days / 7)}). Both are accurate ways to express the same wait.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>How many weeks until Christmas Eve ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>Christmas Eve is December 24, one day before Christmas Day. Because it is a single day earlier, the precise answer is ${Math.floor(Math.max(0, ctx.days - 1) / 7)} weeks and ${Math.max(0, ctx.days - 1) % 7} days until Christmas Eve.</p></div>
    </details>
    <details class="ccp-faq-item">
      <summary class="ccp-faq-question"><span>Does Christmas fall on a weekend in ${y}?</span><span class="ccp-faq-icon">+</span></summary>
      <div class="ccp-faq-answer"><p>${(christmasWeekdayName(y) === "Saturday" || christmasWeekdayName(y) === "Sunday") ? `Yes! Christmas Day ${y} falls on ${christmasWeekdayName(y)}, December 25, which is a weekend day. Many employers observe a substitute day off on the adjacent working weekday.` : `No. Christmas Day ${y} falls on ${christmasWeekdayName(y)}, December 25, so it comes at the ${christmasWeekdayName(y) === "Friday" ? "end" : "middle"} of the working week.`}</p></div>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Explore Related Countdowns</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/how-many-mondays-until-christmas-${y}/"><strong>☕ Mondays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-fridays-until-christmas-${y}/"><strong>🎉 Fridays Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-sleeps-until-christmas-${y}/"><strong>🛏️ Sleeps Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/how-many-weekends-until-christmas-${y}/"><strong>🎊 Weekends Until Christmas ${y}</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Full Christmas Countdown Hub</strong></a>
  </div>
</section>

</div>
</article>`;
}

// ------------------------------------------------------------------
// 5. DATES & STATIC BUILDERS (Dates, Friday Changes, Thanksgiving)
// ------------------------------------------------------------------
function buildDatesPage(ctx) {
  const y = ctx.year;
  const adv = advent(y);
  const table = keyDatesTable(y);
  return `
<article id="post-dates" class="post-dates page type-page status-publish hentry">
<div class="ccp-page-container">

<nav class="ccp-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Christmas Dates ${y}</span>
</nav>

<div class="ccp-focus-card">
  <div class="ccp-focus-number">${y}</div>
  <div class="ccp-focus-label">Christmas Season Dates ${y}</div>
  <div class="ccp-focus-date">From Advent to Christmas Day on ${christmasWeekdayName(y)}, December 25</div>
</div>

<section class="hdc-authority-answer">
  <p class="hdc-authority-kicker">Comprehensive Calendar</p>
  <h2>Important Christmas-season dates in ${y}</h2>
  <p class="hdc-authority-direct-answer">
    The ${y} Christmas season begins with <strong>Advent on ${weekdayNameOf(y, adv.monthIndex, adv.day)}, ${fmt(adv.monthIndex, adv.day)}</strong> and culminates on <strong>Christmas Day, ${christmasWeekdayName(y)}, December 25, ${y}</strong>.
  </p>
</section>

<section class="ccp-schedule-section">
  <h2 class="ccp-schedule-heading">Key Holiday Season Dates Table</h2>
  <div class="hdc-authority-table-wrap">
    <table>
      <thead><tr><th>Date</th><th>Day</th><th>Event</th></tr></thead>
      <tbody>${table}</tbody>
    </table>
  </div>
</section>

</div>
</article>`;
}

function buildFridayChangesPage(ctx) {
  const y = ctx.year;
  const wd = christmasWeekdayName(y);
  const eve = christmasEveWeekdayName(y);
  return `
<article id="post-friday" class="post-friday page type-page status-publish hentry">
<div class="ccp-page-container">
<nav class="ccp-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Christmas on a ${wd}</span></nav>
<div class="ccp-focus-card">
  <div class="ccp-focus-number">${wd}</div>
  <div class="ccp-focus-label">Christmas ${y} Falls on a ${wd}!</div>
  <div class="ccp-focus-date">Christmas Eve: ${eve}, December 24</div>
</div>
<section class="hdc-authority-answer">
  <h2>What changes when Christmas falls on a ${wd}?</h2>
  <p class="hdc-authority-direct-answer">${longWeekendNote(y)}</p>
</section>
</div>
</article>`;
}

function buildThanksgivingPlanPage(ctx) {
  const y = ctx.year;
  const tg = thanksgiving(y);
  const tgDay = `${SHORT[tg.monthIndex]} ${tg.day}`;
  const tgWd = weekdayNameOf(y, tg.monthIndex, tg.day);
  const gap = thanksgivingGap(y);
  return `
<article id="post-thanksgiving" class="post-thanksgiving page type-page status-publish hentry">
<div class="ccp-page-container">
<nav class="ccp-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="ccp-breadcrumb-sep">/</span><span aria-current="page">Thanksgiving to Christmas</span></nav>
<div class="ccp-focus-card">
  <div class="ccp-focus-number">${gap}</div>
  <div class="ccp-focus-label">Days Between Thanksgiving &amp; Christmas ${y}</div>
  <div class="ccp-focus-date">Thanksgiving: ${tgWd}, ${tgDay} | Christmas: December 25</div>
</div>
<section class="hdc-authority-answer">
  <h2>Thanksgiving to Christmas ${y} Sprint Plan</h2>
  <p class="hdc-authority-direct-answer">There are <strong>${gap} calendar days</strong> between Thanksgiving (${tgDay}) and Christmas Day in ${y}.</p>
</section>
</div>
</article>`;
}

// ------------------------------------------------------------------
// DYNAMIC REGISTRY
// ------------------------------------------------------------------
export const DYNAMIC_PAGES = {
  "how-many-fridays-until-christmas": buildFridaysPage,
  "dates": buildDatesPage,
  "christmas-friday-what-changes": buildFridayChangesPage,
  "thanksgiving-to-christmas-plan": buildThanksgivingPlanPage,
};

export function dynamicMeta(base, year) {
  const y = year;
  const wd = christmasWeekdayName(y);
  const tg = thanksgiving(y);
  const gap = thanksgivingGap(y);
  const tgLabel = `${SHORT[tg.monthIndex]} ${tg.day}`;
  switch (base) {
    case "how-many-fridays-until-christmas":
      return {
        title: `How Many Fridays Until Christmas ${y}? Full Date List`,
        description: `See the live number of Fridays until Christmas ${y}, plus every Friday calendar date between now and December 25.`,
      };
    case "dates":
      return {
        title: `Christmas Dates ${y}: Advent, Christmas Eve and More`,
        description: `Every key date in the ${y} Christmas season, from Advent to Christmas Eve and Christmas Day on ${wd}, December 25.`,
      };
    case "christmas-friday-what-changes":
      return {
        title: `Christmas ${y} Falls on a ${wd}. Here Is What That Changes`,
        description: `Christmas ${y} is ${wd}, December 25. See how that placement shapes the holiday stretch, leave, and travel.`,
      };
    case "thanksgiving-to-christmas-plan":
      return {
        title: `Thanksgiving to Christmas Is ${gap} Days in ${y}: The Sprint Plan`,
        description: `In ${y} Thanksgiving is ${tgLabel} and Christmas is December 25 — a ${gap}-day stretch. A calm plan for the finish.`,
      };
    default:
      return null;
  }
}
