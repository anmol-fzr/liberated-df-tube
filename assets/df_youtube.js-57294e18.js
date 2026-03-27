import{v as q,c as V,T as A}from"./premium-2b3cb6cf.js";function I(){const e=document.querySelectorAll("ytd-reel-shelf-renderer, ytm-reel-shelf-renderer");for(const i of e)i.remove()}async function F(e,i=5,t=100){let o=document.querySelectorAll(e);if(o.length!==0)return o;for(let l=0;l<i-1;l++)if(await new Promise(d=>setTimeout(d,t)),o=document.querySelectorAll(e),o.length!==0)return o;return o}async function M(){const e=["ytd-rich-shelf-renderer:has(h2>yt-icon:not([hidden]))","grid-shelf-view-model:has(ytm-shorts-lockup-view-model)"];for(const i of e){const t=await F(i);for(const o of t)o.remove()}}function P(){const e=document.querySelectorAll("ytd-video-renderer ytd-thumbnail a, ytd-grid-video-renderer ytd-thumbnail a, ytm-video-with-context-renderer a.media-item-thumbnail-container"),i=["YTD-VIDEO-RENDERER","YTD-GRID-VIDEO-RENDERER","YTM-VIDEO-WITH-CONTEXT-RENDERER"];for(const t of e)if(t.href.indexOf("shorts")!=-1){let o=t.parentNode;for(;o;){if(i.includes(o.nodeName)){o.remove();break}o=o.parentNode}}}var a={nodes:[],hrefs:[]},n,h,s={startTime:null,totalTime:0,lastSaveTime:0,notificationShown:!1,notificationDate:""},v=!0,_=!1;console.log("DF Tube script");chrome.runtime.sendMessage({query:"get options"},function(e){n=e.options,n.active&&n.visibility.hideFeed,f()});q().then(({activated:e})=>{v=e,V().then(async({enablePurchase:i})=>{_=i,f()})});chrome.runtime.onMessage.addListener(function(e,i,t){(e.query==="update view"||e.query==="page updated")&&(n=e.options,f())});window.addEventListener("beforeunload",function(){s.startTime&&m()});function f(){console.log("initiating DF Tube"),document.getElementsByTagName("html")[0].style.display="",n.active?(O(),z(),B()):y(),T()&&(y(),w()),self.addEventListener("resize",function(){})}function B(){if(n&&n.dfTubeViewTime){const e=new Date().toDateString();n.dfTubeViewTime.date!==e?(s.totalTime=0,s.notificationShown=!1,s.notificationDate=e):(s.totalTime=n.dfTubeViewTime.totalTime||0,s.notificationShown=n.dfTubeViewTime.notificationShown||!1,s.notificationDate=n.dfTubeViewTime.date)}else s.notificationDate=new Date().toDateString();U()}function U(){s.startTime=Date.now(),setInterval(m,3e4),document.addEventListener("visibilitychange",function(){document.visibilityState==="visible"?s.startTime=Date.now():m()})}function m(){if(s.startTime){const e=Date.now(),i=e-s.startTime;s.totalTime+=i,s.startTime=e,g(),w()}}function g(){const e=Date.now();e-s.lastSaveTime>1e4&&(s.lastSaveTime=e,chrome.runtime.sendMessage({query:"save view time",dfTubeViewTime:{totalTime:s.totalTime,date:s.notificationDate,notificationShown:s.notificationShown}}))}function T(){return _&&!v&&s.totalTime>=A}function w(){!s.notificationShown&&T()&&Q()}function O(){h=typeof h>"u"?!1:h;var e=250;setTimeout(function(){n.hideFeed&&c("hide_browse.css"),n.visibility.hideFeed&&document.URL==="https://www.youtube.com/"&&p(!0,!0);var i=document.querySelector("yt-page-navigation-progress #progress"),t=document.readyState==="complete"&&document.body.className.search("page-loaded")>-1&&i===null,o=document.readyState==="complete"&&i!==null&&(i.style.transform==="scaleX(1)"||i.style.transform==="");t||o?(r("hide_browse"),b()):f()},e)}function b(e){if(n.active){for(var i=document.querySelectorAll("#video-masthead"),t=0;t<i.length;t++)i[t].parentElement.removeChild(i[t]);X(!n.disableAutoplay),Y()}else y()}function y(){r("df_youtube_common.css"),r("df_youtube.css"),p(!1,!1),E(!1,!1,!1),k(!1),D(!1),L(!1),x(!1),S(!1),N(!1),C(!1),R(!1),s.startTime&&m()}function z(){c("df_youtube_common.css"),c("df_youtube.css"),p(n.visibility.hideFeed,document.URL==="https://www.youtube.com/"&&n.visibility.hideRecommended),E(n.visibility.hideSidebar,n.visibility.hidePlaylist,n.visibility.hideLiveChat),k(n.visibility.hideSubBar),D(n.visibility.hideComments),x(n.visibility.hideShorts),S(n.visibility.hideShortVideos),L(n.visibility.hideRelated),N(n.visibility.hideMerch),C(n.visibility.hideNotificationBell),R(n.visibility.hideNonLists)}function Y(){if(n.disablePlaylists&&n.active)setTimeout(function(){if(a.nodes.length===0||h){a.nodes=document.querySelectorAll("a"),a.hrefs=[],a.hrefs[a.nodes.length-1]="";for(var i=0;i<a.nodes.length;i++)a.hrefs[i]=a.nodes[i].href,a.hrefs[i]!==""&&(a.nodes[i].href=H(a.nodes[i].href))}},1500);else if(a.nodes.length>0){for(var e=0;e<a.nodes.length;e++)a.hrefs[e]!==""&&(a.nodes[e].href=a.hrefs[e]);a={nodes:[],hrefs:[]}}}function X(e){const i=document.querySelector('.ytp-button[data-tooltip-target-id="ytp-autonav-toggle-button"]'),t=document.querySelector(".ytp-autonav-toggle-button");if(i&&t){const o=t.getAttribute("aria-checked")==="true";(o&&!e||!o&&e)&&i.click()}}function x(e){e?c("shorts.css"):r("shorts.css")}function S(e){e&&(P(),M(),I())}function p(e,i){e?(r("show_feed.css"),c("hide_feed.css")):(i?document.querySelectorAll("span#title").forEach(function(t){if(t.innerHTML=="Recommended"){var o=G(t,"ytd-item-section-renderer");o.className.search("dfyoutube_hidden")==-1&&(o.className+=" dfyoutube_hidden ")}}):document.querySelectorAll(".ytd-item-section-renderer").forEach(function(t){t.className=t.className.replace("dfyoutube_hidden","")}),r("prehide_feed.css"),r("hide_feed.css"),c("show_feed.css"))}function E(e,i,t){e?c("hide_sidebar_contents.css"):r("hide_sidebar_contents.css"),t?c("hide_chat.css"):r("hide_chat.css"),i?c("hide_playlist.css"):r("hide_playlist.css")}function k(e){e?c("hide_subbar.css"):r("hide_subbar.css")}function D(e){e?c("hide_comments.css"):r("hide_comments.css")}function L(e){e?c("hide_related_videos.css"):r("hide_related_videos.css")}function N(e){e?c("hide_merch.css"):r("hide_merch.css")}function C(e){e?(document.title=document.title.replace(/ *\([0-9]+\)/,""),c("hide_notification_bell.css")):r("hide_notification_bell.css")}function R(e){e?c("hide_non_lists.css"):r("hide_non_lists.css")}function c(e){var i=document.querySelector('link[href="'+chrome.runtime.getURL("css/"+e)+'"]'),t;i===null&&(t=document.createElement("link"),t.href=chrome.runtime.getURL("css/"+e),t.type="text/css",t.rel="stylesheet",t.media="screen,print",document.getElementsByTagName("head")[0].appendChild(t))}function r(e){var i=document.querySelectorAll('link[href="'+chrome.runtime.getURL("css/"+e)+'"]');if(i.length>0)for(var t=0;t<i.length;t++)i[t].parentNode.removeChild(i[t])}function H(e){var i=e.search("&list=");return i>=0&&e.search("watch\\?v=")>=0&&(e=e.slice(0,i)),e}function G(e,i){for(var t=e.parentNode;t!=document;){if(t.className.search(i)>=0)return t;t=t.parentNode}}function Q(){s.notificationShown=!0,g();const e="df-tube-time-limit-notification";if(document.querySelector(`#${e}`))return;const t=document.createElement("div");t.id=e,t.style.cssText=`
		position: fixed;
		bottom: 20px;
		left: 50%;
		transform: translateX(-50%);
		background-color: rgba(33, 33, 33, 0.95);
		color: white;
		padding: 16px 24px;
		border-radius: 8px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
		z-index: 9999;
		font-family: 'Roboto', Arial, sans-serif;
		text-align: center;
		max-width: 400px;
		width: 90%;
		display: flex;
		flex-direction: column;
		align-items: center;
	`;const o=document.createElement("p");o.textContent="Today's 1-hour Youtube Distraction free quota has been used up",o.style.cssText=`
		margin: 0 0 16px 0;
		font-size: 16px;
		font-weight: 500;
	`;const l=document.createElement("div");l.style.cssText=`
		display: flex;
		gap: 12px;
	`;const d=document.createElement("button");d.textContent="Ignore",d.style.cssText=`
		background-color: transparent;
		border: 1px solid rgba(255, 255, 255, 0.3);
		color: white;
		padding: 8px 16px;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
		transition: background-color 0.2s;
	`,d.addEventListener("mouseover",function(){this.style.backgroundColor="rgba(255, 255, 255, 0.1)"}),d.addEventListener("mouseout",function(){this.style.backgroundColor="transparent"}),d.addEventListener("click",function(){document.body.removeChild(t)});const u=document.createElement("button");u.textContent="Upgrade unlimited use",u.style.cssText=`
		background-color: #3ea6ff;
		border: none;
		color: black;
		padding: 8px 16px;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
		font-weight: 500;
		transition: background-color 0.2s;
	`,u.addEventListener("mouseover",function(){this.style.backgroundColor="#65b8ff"}),u.addEventListener("mouseout",function(){this.style.backgroundColor="#3ea6ff"}),u.addEventListener("click",function(){document.body.removeChild(t),chrome.runtime.sendMessage({query:"open_upgrade_page"})}),l.appendChild(d),l.appendChild(u),t.appendChild(o),t.appendChild(l),document.body.appendChild(t),t.style.opacity="0",setTimeout(()=>{t.style.transition="opacity 0.3s ease-in-out",t.style.opacity="1"},10)}
