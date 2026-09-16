import ToolPage from "@/components/ToolPage";
import { computeCountdown } from "@/lib/countdown";
import { SITE_CONFIG } from "@/lib/site-config";
import { targetYear } from "@/lib/slug-utils";

const SITE_URL = SITE_CONFIG.domain;

// ISR: keep the rendered day/week counts and year-aware metadata at most an
// hour behind reality without any manual redeploy.
export const revalidate = 3600;

// Year-aware metadata so titles/descriptions never contradict the on-page
// live numbers after the December rollover.
export async function generateMetadata() {
  const year = targetYear();
  return {
    title: `Christmas Budget Planner ${year}: Savings & Gift Tracker`,
    description: `Plan your Christmas ${year} budget and private gift list with our free interactive calculator. Calculate weekly savings goals, track gift purchases, and enjoy a debt-free holiday.`,
    alternates: { canonical: `${SITE_URL}/christmas-budget-planner/` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title: `Christmas Budget Planner ${year}: Savings & Gift Tracker`,
      description: `Plan your Christmas ${year} budget and private gift list with our free interactive calculator. Calculate weekly savings goals and track gift purchases.`,
      url: `${SITE_URL}/christmas-budget-planner/`,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/og-cover.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Christmas Budget Planner ${year}: Savings & Gift Tracker`,
      description: `Plan your Christmas ${year} budget and gift list with our free interactive calculator.`,
      images: [`${SITE_URL}/og-cover.jpg`],
    },
  };
}

export default function BudgetPlannerPage() {
  const c = computeCountdown();

  const HTML = `
<article id="post-budget-planner" class="ccp-page-container">

<nav class="hdc-phase2-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/christmas-tools/">Christmas Tools</a></li>
    <li><span aria-current="page">Christmas Budget Planner</span></li>
  </ol>
</nav>

<header class="hdc-phase2-tool-intro">
  <div class="hdc-phase2-tool-kicker">
    <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981"></span>
    100% Private Browser Tool
  </div>
  <h1>Christmas Budget Planner &amp; Gift Spending Tracker</h1>
  <p>
    Establish an achievable total spending ceiling, record what you have already stashed away, and determine your exact weekly savings target for the remaining Christmas countdown. The planner currently operates on <strong>${c.days} calendar days, or approximately ${c.weeksR} weeks, until Christmas Day ${c.year}</strong>. Keep your gift list beside your calculation so gift commitments remain visible before becoming expensive last-minute surprises.
  </p>
</header>

<section class="hdc-phase2-tool-panel" aria-labelledby="hdc-p2-budget-controls-heading">
  <h2 id="hdc-p2-budget-controls-heading">💰 Set Your Christmas Savings Target</h2>
  <div class="hdc-phase2-tool-grid">
    <div class="hdc-phase2-control-card">
      <div class="hdc-phase2-field">
        <label for="hdc-p2-budget-currency">Select Currency</label>
        <select id="hdc-p2-budget-currency">
          <option value="USD">USD ($)</option>
          <option value="GBP">GBP (£)</option>
          <option value="EUR">EUR (€)</option>
          <option value="CAD">CAD (C$)</option>
          <option value="AUD">AUD (A$)</option>
          <option value="INR">INR (₹)</option>
        </select>
      </div>
      <div class="hdc-phase2-field">
        <label for="hdc-p2-budget-total">Total Target Christmas Budget</label>
        <input id="hdc-p2-budget-total" type="number" inputmode="decimal" min="0" max="10000000" step="1" placeholder="e.g. 800" value="0">
      </div>
      <div class="hdc-phase2-field">
        <label for="hdc-p2-budget-saved">Amount Already Saved or Put Aside</label>
        <input id="hdc-p2-budget-saved" type="number" inputmode="decimal" min="0" step="1" placeholder="e.g. 200" value="0">
      </div>
      <div class="hdc-phase2-tool-actions">
        <button class="hdc-phase2-primary-button" id="hdc-p2-budget-calculate" type="button">Calculate Weekly Target</button>
      </div>
      <p class="hdc-phase2-status" id="hdc-p2-budget-result" aria-live="polite"></p>
    </div>

    <aside class="hdc-phase2-result-card" aria-labelledby="hdc-p2-budget-guidance-heading">
      <h3 id="hdc-p2-budget-guidance-heading">💡 How to Read Your Result</h3>
      <p>
        The weekly target divides your unfunded holiday spending gap by the remaining <strong>${c.weeksR} countdown weeks</strong>. While this provides a steady rhythm, it does not factor in your personal payday schedules, shipping charges, or emergency buffers.
      </p>
      <p>
        If your calculated weekly savings quota feels uncomfortably high, <strong>reduce your spending plan before buying</strong>. A realistic ceiling for gifts, holiday meals, travel, and wrapping preserves holiday joy far better than an aspirational budget that ends in January credit card stress.
      </p>
    </aside>
  </div>
</section>

<section class="hdc-phase2-tool-panel hdc-phase2-gift-panel" aria-labelledby="hdc-p2-gift-heading">
  <h2 id="hdc-p2-gift-heading">🎁 Private Gift List &amp; Allocation Ledger</h2>
  <p>
    Record up to 50 gift recipients and ideas. Check off items as they are purchased, or remove entries as your plans evolve. All data is stored locally in your browser and never leaves your device.
  </p>
  
  <div class="hdc-phase2-gift-entry">
    <div class="hdc-phase2-field">
      <label for="hdc-p2-gift-recipient">Recipient Name</label>
      <input id="hdc-p2-gift-recipient" type="text" maxlength="60" autocomplete="off" placeholder="e.g. Mom, Liam, Secret Santa">
    </div>
    <div class="hdc-phase2-field">
      <label for="hdc-p2-gift-idea">Gift Idea / Item</label>
      <input id="hdc-p2-gift-idea" type="text" maxlength="120" autocomplete="off" placeholder="e.g. Wool sweater, Board game">
    </div>
    <div class="hdc-phase2-field">
      <label for="hdc-p2-gift-amount">Planned Cost</label>
      <input id="hdc-p2-gift-amount" type="number" inputmode="decimal" min="0" step="1" placeholder="0">
    </div>
    <button class="hdc-phase2-primary-button" id="hdc-p2-gift-add" type="button" style="margin-bottom:1.25rem">+ Add Gift</button>
  </div>

  <p class="hdc-phase2-status" id="hdc-p2-gift-status" aria-live="polite"></p>

  <div class="hdc-phase2-table-wrap">
    <table class="hdc-phase2-gift-table" id="hdc-p2-gift-table" hidden>
      <thead>
        <tr>
          <th scope="col" style="width:80px">Bought</th>
          <th scope="col">Recipient</th>
          <th scope="col">Gift Idea</th>
          <th scope="col" style="width:130px">Planned Amount</th>
          <th scope="col" style="width:90px">Action</th>
        </tr>
      </thead>
      <tbody></tbody>
      <tfoot>
        <tr>
          <th colspan="3" scope="row">Total Planned Gifts Allocation:</th>
          <td id="hdc-p2-gift-total">0</td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  </div>

  <p class="hdc-phase2-empty-state" id="hdc-p2-gift-empty">No gifts recorded yet. Add your first gift recipient above to start your ledger!</p>
  
  <div style="margin-top: 1.5rem; text-align: right;">
    <button class="hdc-phase2-secondary-button" id="hdc-p2-planner-clear" type="button">Clear All Data from This Browser</button>
  </div>
</section>

<section class="hdc-phase2-tool-section" aria-labelledby="hdc-budget-rule-heading">
  <h2 id="hdc-budget-rule-heading">📊 The 50/25/15/10 Christmas Budget Framework</h2>
  <p>Financial planners recommend allocating holiday spending into four strategic buckets to avoid common blind spots:</p>
  
  <div class="hdc-authority-table-wrap">
    <table>
      <thead>
        <tr>
          <th>Category</th>
          <th>Share</th>
          <th>What It Covers</th>
          <th>Sample $800 Budget</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gifts &amp; Stockings</strong></td>
          <td>50%</td>
          <td>Family, friends, kids, colleagues, Secret Santa</td>
          <td><strong>$400</strong></td>
        </tr>
        <tr>
          <td><strong>Food &amp; Entertaining</strong></td>
          <td>25%</td>
          <td>Christmas Eve dinner, Christmas lunch, drinks, treats</td>
          <td><strong>$200</strong></td>
        </tr>
        <tr>
          <td><strong>Travel &amp; Outings</strong></td>
          <td>15%</td>
          <td>Fuel, train/air fares, pantomime, festive family events</td>
          <td><strong>$120</strong></td>
        </tr>
        <tr>
          <td><strong>Cards, Décor &amp; Buffer</strong></td>
          <td>10%</td>
          <td>Wrapping paper, postage, tree additions, unexpected extras</td>
          <td><strong>$80</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section class="hdc-phase2-tool-section" aria-labelledby="hdc-budget-tips-heading">
  <h2 id="hdc-budget-tips-heading">💡 7 Practical Tactics to Trim $250+ Off Your Holiday Costs</h2>
  <ul style="color: rgba(255,255,255,0.85); line-height: 1.8; margin-left: 1.25rem;">
    <li><strong>Institute a Family "Secret Santa" Rule:</strong> Instead of buying 10 small gifts across extended family, draw one name each with a generous $40–$50 limit. Everyone gets a better gift and spending drops by 50%+.</li>
    <li><strong>Track Delivery Deadlines Early:</strong> Avoid emergency expedited courier fees ($15–$35 per order) by finalizing online orders before December 15. See our <a href="/last-day-to-order-christmas-gifts-${c.year}/" style="color:#D9B968">Shipping Deadlines Guide</a>.</li>
    <li><strong>Make Homemade Holiday Treats in Batches:</strong> Homemade fudge, spiced roasted nuts, or gingerbread jars cost ~$3 per gift and are treasured far more than generic retail trinkets.</li>
    <li><strong>Implement the "Four-Gift Rule" for Children:</strong> Something they want, something they need, something to wear, and something to read. Caps runaway toy lists and keeps expectations joyful.</li>
    <li><strong>Shop Secondhand for Vintage Decor &amp; Books:</strong> Thrift stores and vintage markets offer gorgeous heirloom holiday décor, books, and glassware for a fraction of department store retail.</li>
    <li><strong>Host a Potluck Holiday Dinner:</strong> Divide mains, sides, desserts, and wine among guests so the host household doesn't absorb the full $200+ grocery bill.</li>
    <li><strong>Audit Your Subscriptions in November:</strong> Pause unused streaming services or gym memberships for 2 months to redirect $60–$100 directly into your holiday gift envelope.</li>
  </ul>
</section>

<section class="hdc-phase2-tool-section" aria-labelledby="hdc-p2-budget-faq-heading">
  <h2 id="hdc-p2-budget-faq-heading">Frequently Asked Questions About Christmas Budgeting</h2>
  <div class="hdc-phase2-tool-faq">
    <details>
      <summary>Is my budget and gift list private and secure?</summary>
      <p>Yes, 100%. All amounts and recipient details are stored exclusively in your browser's private localStorage. Nothing is ever uploaded to our servers, tracked by cookies, or visible to site administrators.</p>
    </details>
    <details>
      <summary>What happens if I close my browser or shut down my computer?</summary>
      <p>Your data stays saved in your browser localStorage across sessions. The next time you return to this page on the same device and browser, your budget and gift list will reload automatically. If you use incognito/private mode or clear your browser cache, the data will reset.</p>
    </details>
    <details>
      <summary>How much should the average household spend on Christmas?</summary>
      <p>In the US, National Retail Federation consumer surveys put average holiday spending at roughly $875–$900 per person in recent years. In the UK, survey estimates for average spending per adult range from about £460 (PwC, presents and celebrations) to around £800 (Finder, all-inclusive). However, the healthiest budget is whatever you can fund out of current income and savings without carrying debt into January.</p>
    </details>
    <details>
      <summary>When should I start saving for Christmas?</summary>
      <p>The earlier you start, the smaller your weekly commitment. Starting in mid-September — about 14 weeks out — requires roughly $36/week for a $500 budget, while starting in January needs just $10/week. Use our <a href="/christmas-savings-plan-${c.year}/" style="color:#D9B968">Christmas Savings Plan</a> for month-by-month schedules.</p>
    </details>
    <details>
      <summary>Can I track multiple currencies?</summary>
      <p>The currency dropdown adjusts display symbols (USD, GBP, EUR, CAD, AUD, INR) and formatting. It does not perform live foreign exchange rate conversions, so we recommend maintaining your plan in your primary local currency.</p>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Explore Related Financial &amp; Planning Tools</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/christmas-savings-plan-${c.year}/"><strong>💵 Christmas Savings Plan</strong></a>
    <a class="ccp-ilink" href="/christmas-gift-ideas-by-budget-${c.year}/"><strong>🎁 Gifts by Budget</strong></a>
    <a class="ccp-ilink" href="/shopping-days-until-christmas/"><strong>🛍️ Shopping Days Counter</strong></a>
    <a class="ccp-ilink" href="/how-many-paydays-until-christmas-${c.year}/"><strong>💳 Paydays Left</strong></a>
    <a class="ccp-ilink" href="/last-day-to-order-christmas-gifts-${c.year}/"><strong>📦 Shipping Deadlines</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Main Countdown</strong></a>
  </div>
</section>

</article>
`;

  const CONFIG_KEY = "HDCPhase2BudgetPlanner";
  const CONFIG_EXTRA = {
    storageKey: "hdc_phase2_budget_planner_v1",
    maximumGiftEntries: 50,
    days: c.days,
    year: c.year,
  };

  const SCRIPT = `(function(){'use strict';
var config=window.HDCPhase2BudgetPlanner||{};
var currency=document.getElementById('hdc-p2-budget-currency');
var totalInput=document.getElementById('hdc-p2-budget-total');
var savedInput=document.getElementById('hdc-p2-budget-saved');
var calculateButton=document.getElementById('hdc-p2-budget-calculate');
var result=document.getElementById('hdc-p2-budget-result');
var recipientInput=document.getElementById('hdc-p2-gift-recipient');
var ideaInput=document.getElementById('hdc-p2-gift-idea');
var amountInput=document.getElementById('hdc-p2-gift-amount');
var addGiftButton=document.getElementById('hdc-p2-gift-add');
var giftStatus=document.getElementById('hdc-p2-gift-status');
var giftTable=document.getElementById('hdc-p2-gift-table');
var giftEmpty=document.getElementById('hdc-p2-gift-empty');
var giftTotal=document.getElementById('hdc-p2-gift-total');
var clearButton=document.getElementById('hdc-p2-planner-clear');
if(!currency||!totalInput||!savedInput||!calculateButton||!result||!recipientInput||!ideaInput||!amountInput||!addGiftButton||!giftStatus||!giftTable||!giftEmpty||!giftTotal||!clearButton){return}
var storageKey=String(config.storageKey||'hdc_phase2_budget_planner_v1');
var maximumGiftEntries=Math.max(1,Number(config.maximumGiftEntries)||50);
var supportedCurrencies={USD:'$',GBP:'£',EUR:'€',INR:'₹',CAD:'C$',AUD:'A$'};
var storageWorks=!0;
function blankState(){return{currency:'USD',total:0,saved:0,gifts:[]}}
var state=blankState();
function cleanText(value,maximumLength){return String(value||'').replace(/\\s+/g,' ').trim().slice(0,maximumLength)}
function nonNegativeNumber(value){var number=Number(value);if(!isFinite(number)||number<0){return 0}if(number>10000000){return 10000000}return Math.min(number,1000000000)}
function selectedCurrency(value){return Object.prototype.hasOwnProperty.call(supportedCurrencies,value)?value:'USD'}
function normaliseGift(gift){if(!gift||typeof gift!=='object'){return null}
var recipient=cleanText(gift.recipient,60);var idea=cleanText(gift.idea,120);if(!recipient||!idea){return null}
return{recipient:recipient,idea:idea,amount:nonNegativeNumber(gift.amount),complete:Boolean(gift.complete)}}
function setGiftStatus(text){giftStatus.textContent=text}
function formatMoney(value){var safeValue=nonNegativeNumber(value);var code=selectedCurrency(state.currency);try{return new Intl.NumberFormat(undefined,{style:'currency',currency:code,maximumFractionDigits:2}).format(safeValue)}catch(error){return supportedCurrencies[code]+safeValue.toLocaleString(undefined,{maximumFractionDigits:2})}}
function loadState(){var stored;var parsed;try{stored=window.localStorage.getItem(storageKey)}catch(error){storageWorks=!1;return}
if(!stored){return}
try{parsed=JSON.parse(stored)}catch(error){return}
if(!parsed||typeof parsed!=='object'){return}
state.currency=selectedCurrency(parsed.currency);state.total=nonNegativeNumber(parsed.total);state.saved=Math.min(state.total,nonNegativeNumber(parsed.saved));state.gifts=Array.isArray(parsed.gifts)?parsed.gifts.map(normaliseGift).filter(Boolean).slice(0,maximumGiftEntries):[]}
function saveState(){try{window.localStorage.setItem(storageKey,JSON.stringify(state));storageWorks=!0}catch(error){storageWorks=!1}}
function removeSavedState(){try{window.localStorage.removeItem(storageKey);storageWorks=!0}catch(error){storageWorks=!1}}
function updateStorageNote(){if(!storageWorks){setGiftStatus('Your browser is blocking local storage. Values will not persist after closing.')}}
function syncInputsFromState(){currency.value=selectedCurrency(state.currency);totalInput.value=String(state.total);savedInput.value=String(state.saved)}
function readBudgetInputs(){state.currency=selectedCurrency(currency.value);state.total=nonNegativeNumber(totalInput.value);state.saved=Math.min(state.total,nonNegativeNumber(savedInput.value));currency.value=state.currency;totalInput.value=String(state.total);savedInput.value=String(state.saved)}
function renderBudgetResult(){var days=Math.max(0,Number(config.days)||${c.days});var remaining=Math.max(0,state.total-state.saved);var weeks=days/7;if(state.total===0){result.textContent='Enter your target Christmas budget above to compute your weekly savings plan.';return}
if(remaining===0){result.textContent='✔ Your stated Christmas budget is already 100% funded! Fantastic job.';return}
if(days===0){result.textContent='You still need '+formatMoney(remaining)+'. Today is Christmas Day!';return}
result.textContent='You need to save '+formatMoney(remaining)+' more. Over '+weeks.toFixed(1)+' weeks remaining, your savings target is '+formatMoney(remaining/Math.max(weeks,1))+' per week.'}
function renderGifts(){var body=giftTable.querySelector('tbody');var sum=0;if(!body){return}
body.textContent='';giftTable.hidden=state.gifts.length===0;giftEmpty.hidden=state.gifts.length!==0;state.gifts.forEach(function(gift,index){var row=document.createElement('tr');var completeCell=document.createElement('td');var checkbox=document.createElement('input');var recipientCell=document.createElement('td');var ideaCell=document.createElement('td');var amountCell=document.createElement('td');var removeCell=document.createElement('td');var removeButton=document.createElement('button');sum+=nonNegativeNumber(gift.amount);if(gift.complete){row.className='is-complete'}
checkbox.type='checkbox';checkbox.checked=Boolean(gift.complete);checkbox.setAttribute('aria-label','Mark gift for '+gift.recipient+' as bought');checkbox.addEventListener('change',function(){state.gifts[index].complete=checkbox.checked;saveState();renderGifts();updateStorageNote()});completeCell.appendChild(checkbox);recipientCell.textContent=gift.recipient;ideaCell.textContent=gift.idea;amountCell.textContent=formatMoney(gift.amount);removeButton.type='button';removeButton.textContent='✕ Remove';removeButton.addEventListener('click',function(){state.gifts.splice(index,1);saveState();renderGifts();setGiftStatus('Gift removed.');updateStorageNote()});removeCell.appendChild(removeButton);row.appendChild(completeCell);row.appendChild(recipientCell);row.appendChild(ideaCell);row.appendChild(amountCell);row.appendChild(removeCell);body.appendChild(row)});giftTotal.textContent=formatMoney(sum)}
function calculate(){readBudgetInputs();saveState();renderBudgetResult();renderGifts();updateStorageNote()}
function addGift(){var recipient=cleanText(recipientInput.value,60);var idea=cleanText(ideaInput.value,120);if(state.gifts.length>=maximumGiftEntries){setGiftStatus('Maximum '+maximumGiftEntries+' gifts reached. Remove an item first.');return}
if(!recipient||!idea){setGiftStatus('Please enter both a recipient name and a gift idea.');if(!recipient){recipientInput.focus()}else{ideaInput.focus()}
return}
state.gifts.push({recipient:recipient,idea:idea,amount:nonNegativeNumber(amountInput.value),complete:!1});saveState();renderGifts();recipientInput.value='';ideaInput.value='';amountInput.value='';recipientInput.focus();setGiftStatus('✔ Gift for '+recipient+' added to your ledger.');updateStorageNote()}
function clearPlanner(){if(!window.confirm('Are you sure you want to clear your budget and all gift records from this browser?')){return}
state=blankState();removeSavedState();syncInputsFromState();recipientInput.value='';ideaInput.value='';amountInput.value='';renderBudgetResult();renderGifts();setGiftStatus(storageWorks?'All planner data has been cleared.':'Cleared.')}
function softRecalc(){state.total=nonNegativeNumber(totalInput.value);state.saved=nonNegativeNumber(savedInput.value);renderBudgetResult()}
function bindEnter(input,action){input.addEventListener('keydown',function(event){if(event.key==='Enter'){event.preventDefault();action()}})}
loadState();syncInputsFromState();renderBudgetResult();renderGifts();updateStorageNote();calculateButton.addEventListener('click',calculate);currency.addEventListener('change',function(){state.currency=selectedCurrency(currency.value);saveState();renderBudgetResult();renderGifts();updateStorageNote()});addGiftButton.addEventListener('click',addGift);clearButton.addEventListener('click',clearPlanner);totalInput.addEventListener('input',softRecalc);savedInput.addEventListener('input',softRecalc);totalInput.addEventListener('change',calculate);savedInput.addEventListener('change',calculate);bindEnter(totalInput,calculate);bindEnter(savedInput,calculate);bindEnter(recipientInput,addGift);bindEnter(ideaInput,addGift);bindEnter(amountInput,addGift)}())
;`;

  return <ToolPage html={HTML} configKey={CONFIG_KEY} configExtra={CONFIG_EXTRA} script={SCRIPT} />;
}
