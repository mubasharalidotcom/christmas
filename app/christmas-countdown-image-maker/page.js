import ToolPage from "@/components/ToolPage";
import { computeCountdown } from "@/lib/countdown";
import { SITE_CONFIG } from "@/lib/site-config";
import { targetYear } from "@/lib/slug-utils";

const SITE_URL = SITE_CONFIG.domain;

// ISR: keep the rendered day count and year-aware metadata at most an hour
// behind reality without any manual redeploy.
export const revalidate = 3600;

// Year-aware metadata so titles/descriptions never contradict the on-page
// live numbers after the December rollover.
export async function generateMetadata() {
  const year = targetYear();
  return {
    title: `Christmas Countdown Image Maker ${year}: Free & Custom`,
    description: `Create and download free personalized Christmas ${year} countdown graphics for Instagram, Facebook, and stories. Live days counter with festive holiday themes.`,
    alternates: { canonical: `${SITE_URL}/christmas-countdown-image-maker/` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title: `Christmas Countdown Image Maker ${year}: Free & Custom`,
      description: `Create and download free personalized Christmas ${year} countdown graphics for Instagram, Facebook, and stories.`,
      url: `${SITE_URL}/christmas-countdown-image-maker/`,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/og-cover.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Christmas Countdown Image Maker ${year}: Free & Custom`,
      description: `Create and download free personalized Christmas ${year} countdown graphics for social media.`,
      images: [`${SITE_URL}/og-cover.jpg`],
    },
  };
}

export default function ImageMakerPage() {
  const c = computeCountdown();

  const HTML = `
<article id="post-image-maker" class="ccp-page-container">

<nav class="hdc-phase2-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/christmas-tools/">Christmas Tools</a></li>
    <li><span aria-current="page">Christmas Countdown Image Maker</span></li>
  </ol>
</nav>

<header class="hdc-phase2-tool-intro">
  <div class="hdc-phase2-tool-kicker">
    <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981"></span>
    Free Interactive Generator
  </div>
  <h1>Create Your Custom Christmas Countdown Graphic</h1>
  <p>
    Design and download a clean, high-resolution PNG featuring the live Christmas countdown and your own custom holiday message. The generator dynamically synchronizes with today's live count: <strong>${c.days} days until Christmas Day ${c.year}</strong>. Choose a custom social aspect ratio, pick a festive theme, preview in real time, and download instantly without signing up or uploading any personal files.
  </p>
</header>

<section class="hdc-phase2-tool-panel" aria-labelledby="hdc-p2-image-controls-heading">
  <h2 id="hdc-p2-image-controls-heading">🎨 Design Your Christmas Graphic</h2>
  <div class="hdc-phase2-tool-grid hdc-phase2-image-layout">
    <div class="hdc-phase2-control-card">
      <div class="hdc-phase2-field">
        <label for="hdc-p2-image-format">Image Dimensions &amp; Ratio</label>
        <select id="hdc-p2-image-format">
          <option value="square">Square Post (1080 × 1080) — Instagram / Feed</option>
          <option value="landscape">Landscape Banner (1200 × 630) — Facebook / Twitter / Email</option>
          <option value="story">Story &amp; Reel (1080 × 1920) — Stories / TikTok / Phone Wallpaper</option>
        </select>
      </div>
      
      <div class="hdc-phase2-field">
        <label for="hdc-p2-image-theme">Holiday Color Palette</label>
        <select id="hdc-p2-image-theme">
          <option value="evergreen">🌲 Evergreen &amp; Metallic Gold</option>
          <option value="cranberry">🍷 Cranberry Velvet &amp; Cream</option>
          <option value="midnight">❄️ Midnight Arctic Blue &amp; Snow</option>
        </select>
      </div>

      <div class="hdc-phase2-field">
        <label for="hdc-p2-image-message">Custom Subtitle or Family Name <span style="font-size:0.8rem;opacity:0.75">(optional)</span></label>
        <input id="hdc-p2-image-message" type="text" maxlength="80" placeholder="e.g. The Miller Family Celebration">
        <small style="color:rgba(255,255,255,0.7);display:block;margin-top:0.35rem"><span id="hdc-p2-image-message-count">0</span> of 80 characters</small>
      </div>

      <div class="hdc-phase2-tool-actions">
        <button class="hdc-phase2-primary-button" id="hdc-p2-image-download" type="button">⬇ Download High-Res PNG</button>
        <button class="hdc-phase2-secondary-button" id="hdc-p2-image-reset" type="button">Reset</button>
      </div>
      <p class="hdc-phase2-status" id="hdc-p2-image-status" aria-live="polite"></p>
    </div>

    <figure class="hdc-phase2-canvas-card">
      <figcaption>Real-Time Canvas Preview</figcaption>
      <div class="hdc-phase2-canvas-shell" id="hdc-p2-image-canvas-shell">
        <canvas id="hdc-p2-image-canvas" width="1080" height="1080" role="img" aria-label="Preview of your Christmas countdown image"></canvas>
      </div>
    </figure>
  </div>
</section>

<section class="hdc-phase2-tool-section" aria-labelledby="hdc-image-sharing-heading">
  <h2 id="hdc-image-sharing-heading">📱 Ideal Ways to Share Your Holiday Graphic</h2>
  <div class="hdc-authority-table-wrap">
    <table>
      <thead>
        <tr>
          <th>Format</th>
          <th>Resolution</th>
          <th>Best Used For</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Square (1:1)</strong></td>
          <td>1080 × 1080 px</td>
          <td>Instagram Grid, WhatsApp profile, Facebook posts, Discord announcements</td>
        </tr>
        <tr>
          <td><strong>Landscape (1.91:1)</strong></td>
          <td>1200 × 630 px</td>
          <td>Email header banners, Facebook event banners, holiday party evites</td>
        </tr>
        <tr>
          <td><strong>Story (9:16)</strong></td>
          <td>1080 × 1920 px</td>
          <td>Instagram Stories, WhatsApp status, TikTok backdrop, Lock screen wallpaper</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section class="hdc-phase2-tool-section" aria-labelledby="hdc-p2-image-faq-heading">
  <h2 id="hdc-p2-image-faq-heading">Frequently Asked Questions</h2>
  <div class="hdc-phase2-tool-faq">
    <details>
      <summary>Is there any watermark on the downloaded image?</summary>
      <p>Only a subtle, elegant text credit along the bottom edge to preserve clean aesthetics while letting your recipient know where to check the live countdown.</p>
    </details>
    <details>
      <summary>Do I need to create an account or upload photos?</summary>
      <p>No. The generator runs completely within your browser using HTML5 Canvas. Your messages and images are rendered directly on your device with 100% privacy.</p>
    </details>
    <details>
      <summary>Can I print the downloaded PNG?</summary>
      <p>Yes! The PNG file downloads at crystal-clear 1080p+ resolution, making it suitable for greeting card inserts, desk calendars, or holiday party notices.</p>
    </details>
  </div>
</section>

<section class="ccp-interlinks">
  <h2 class="ccp-interlinks-heading">Explore Related Interactive Holiday Tools</h2>
  <div class="ccp-interlinks-grid">
    <a class="ccp-ilink" href="/christmas-budget-planner/"><strong>💰 Budget Planner</strong></a>
    <a class="ccp-ilink" href="/worldwide-christmas-countdown/"><strong>🌐 Worldwide Clocks</strong></a>
    <a class="ccp-ilink" href="/how-many-days-until-christmas-break-for-school/"><strong>🎒 School Break Tracker</strong></a>
    <a class="ccp-ilink" href="/christmas-countdown-calendar-${c.year}/"><strong>🗓️ Holiday Calendar</strong></a>
    <a class="ccp-ilink" href="/"><strong>⭐ Main Countdown</strong></a>
  </div>
</section>

</article>
`;

  const CONFIG_KEY = "HDCPhase2ImageMaker";
  const CONFIG_EXTRA = {
    days: c.days,
    year: c.year,
  };

  const SCRIPT = `(function(){'use strict';
var config=window.HDCPhase2ImageMaker||{};
var canvas=document.getElementById('hdc-p2-image-canvas');
var shell=document.getElementById('hdc-p2-image-canvas-shell');
var format=document.getElementById('hdc-p2-image-format');
var theme=document.getElementById('hdc-p2-image-theme');
var message=document.getElementById('hdc-p2-image-message');
var messageCount=document.getElementById('hdc-p2-image-message-count');
var download=document.getElementById('hdc-p2-image-download');
var reset=document.getElementById('hdc-p2-image-reset');
var status=document.getElementById('hdc-p2-image-status');
if(!canvas||!shell||!format||!theme||!message||!messageCount||!download||!reset||!status){return}
var context=canvas.getContext('2d');
if(!context){status.textContent='Your browser does not support canvas preview.';return}
var formats={square:{width:1080,height:1080},landscape:{width:1200,height:630},story:{width:1080,height:1920}};
var themes={
  evergreen:{start:'#0d382c',end:'#051a14',accent:'#D9B968',text:'#ffffff',subtle:'rgba(255,255,255,0.9)'},
  cranberry:{start:'#74102F',end:'#370e1c',accent:'#D9B968',text:'#ffffff',subtle:'rgba(255,255,255,0.9)'},
  midnight:{start:'#1e3a8a',end:'#091535',accent:'#93c5fd',text:'#ffffff',subtle:'rgba(255,255,255,0.9)'}
};
function setStatus(text){status.textContent=text}
function cleanMessage(value){return String(value||'').replace(/\\s+/g,' ').trim().slice(0,80)}
function fitText(text,maxWidth,start,minimum,weight){var size=start;context.font=weight+' '+size+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';while(size>minimum&&context.measureText(text).width>maxWidth){size-=2;context.font=weight+' '+size+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'}return size}
function drawSnow(width,height,colour){var count=Math.round((width*height)/20000);var index;context.fillStyle=colour;for(index=0;index<count;index+=1){var x=(Math.sin(index*91.37)+1)*0.5*width;var y=(Math.sin(index*47.13+2)+1)*0.5*height;var radius=1.2+(index%4)*Math.max(1,width/1100);context.beginPath();context.arc(x,y,radius,0,Math.PI*2);context.fill()}}
function drawTrees(width,height,colour){var baseline=height*0.91;var positions=[0.06,0.18,0.82,0.94];var index;context.fillStyle=colour;for(index=0;index<positions.length;index+=1){var x=width*positions[index];var treeHeight=height*(index%2===0?0.24:0.17);var treeWidth=treeHeight*0.62;context.beginPath();context.moveTo(x,baseline-treeHeight);context.lineTo(x-treeWidth/2,baseline);context.lineTo(x+treeWidth/2,baseline);context.closePath();context.fill()}}
function drawWrappedText(text,centerX,top,maxWidth,fontSize,lineHeight,colour){var words=text.split(/\\s+/).filter(Boolean);var lines=[];var line='';context.font='600 '+fontSize+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';words.forEach(function(word){var candidate=line?line+' '+word:word;if(line&&context.measureText(candidate).width>maxWidth){lines.push(line);line=word}else{line=candidate}});if(line){lines.push(line)}
if(lines.length>2){lines=lines.slice(0,2);lines[1]=lines[1]+' …'}
context.fillStyle=colour;lines.forEach(function(item,index){context.fillText(item,centerX,top+index*lineHeight)})}
function drawPreview(){
  var selectedFormat=formats[format.value]||formats.square;
  var selectedTheme=themes[theme.value]||themes.evergreen;
  var width=selectedFormat.width;
  var height=selectedFormat.height;
  var centerX=width/2;
  var days=Math.max(0,Number(config.days)||${c.days});
  var year=Math.max(2000,Number(config.year)||${c.year});
  var messageText=cleanMessage(message.value);
  var numberSize;
  var numberY;
  var labelSize;
  var titleSize;
  var gradient;
  canvas.width=width;
  canvas.height=height;
  shell.setAttribute('data-format',format.value);
  gradient=context.createLinearGradient(0,0,width,height);
  gradient.addColorStop(0,selectedTheme.start);
  gradient.addColorStop(1,selectedTheme.end);
  context.fillStyle=gradient;
  context.fillRect(0,0,width,height);
  context.fillStyle='rgba(0,0,0,0.2)';
  context.fillRect(0,height*0.69,width,height*0.31);
  drawSnow(width,height,'rgba(255,255,255,0.65)');
  drawTrees(width,height,'rgba(0,0,0,0.22)');
  context.textAlign='center';
  context.textBaseline='middle';
  context.shadowColor='rgba(0,0,0,0.35)';
  context.shadowBlur=Math.round(width*0.02);
  context.shadowOffsetY=Math.round(width*0.007);
  numberSize=Math.round(width*(format.value==='story'?0.26:0.22));
  numberY=Math.round(height*(format.value==='story'?0.42:format.value==='landscape'?0.30:0.39));
  context.fillStyle=selectedTheme.text;
  context.font='900 '+numberSize+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  context.fillText(String(days),centerX,numberY);
  labelSize=Math.round(width*0.065);
  context.font='800 '+labelSize+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  context.fillStyle=selectedTheme.accent;
  context.fillText(days===0?'MERRY CHRISTMAS!':days===1?'DAY UNTIL CHRISTMAS':'DAYS UNTIL CHRISTMAS',centerX,numberY+numberSize*0.62);
  titleSize=fitText('CHRISTMAS '+year,width*0.76,Math.round(width*0.055),28,'700');
  context.font='700 '+titleSize+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  context.fillStyle=selectedTheme.subtle;
  context.fillText('CHRISTMAS '+year,centerX,numberY+numberSize*0.99);
  context.shadowBlur=0;
  context.shadowOffsetY=0;
  if(messageText){drawWrappedText(messageText,centerX,Math.min(numberY+numberSize*1.35,height*0.86),width*0.76,Math.round(width*0.036),Math.round(width*0.05),selectedTheme.subtle)}
  context.fillStyle='rgba(255,255,255,0.75)';
  context.font='600 '+Math.round(width*0.022)+'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  context.fillText('howmanydayuntil.christmas',centerX,height-Math.round(height*0.045));
}
function updateMessageCount(){messageCount.textContent=String(cleanMessage(message.value).length)}
function startDownload(){
  var selectedFormat=formats[format.value]||formats.square;
  var fileName=Math.max(0,Number(config.days)||${c.days})+'-days-until-christmas-'+Math.max(2000,Number(config.year)||${c.year})+'-'+selectedFormat.width+'x'+selectedFormat.height+'.png';
  drawPreview();
  setStatus('Rendering high-res image...');
  function saveBlob(blob){
    if(!blob){setStatus('Rendering failed. Please try again.');return}
    var link=document.createElement('a');
    var objectUrl=window.URL.createObjectURL(blob);
    link.href=objectUrl;
    link.download=fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function(){window.URL.revokeObjectURL(objectUrl)},1000);
    setStatus('✔ Your holiday countdown PNG has downloaded!');
  }
  if(typeof canvas.toBlob==='function'){canvas.toBlob(saveBlob,'image/png');return}
  try{
    var fallback=document.createElement('a');
    fallback.href=canvas.toDataURL('image/png');
    fallback.download=fileName;
    document.body.appendChild(fallback);
    fallback.click();
    fallback.remove();
    setStatus('✔ Your holiday countdown PNG has downloaded!');
  }catch(e){setStatus('Export failed. Please try a different browser.')}
}
format.addEventListener('change',drawPreview);
theme.addEventListener('change',drawPreview);
message.addEventListener('input',function(){updateMessageCount();drawPreview()});
download.addEventListener('click',startDownload);
reset.addEventListener('click',function(){
  format.value='square';
  theme.value='evergreen';
  message.value='';
  updateMessageCount();
  drawPreview();
  setStatus('Settings reset.');
});
updateMessageCount();
drawPreview();
}())
;`;

  return <ToolPage html={HTML} configKey={CONFIG_KEY} configExtra={CONFIG_EXTRA} script={SCRIPT} />;
}
