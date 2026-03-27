import { TIME_LIMIT } from "../src/utils/constants";
import {
  validatePremiumOnline,
  checkForcePurchase,
} from "../src/service/premium";
import { shortsFilter, richShelfFilter, reelShelfFilter } from "./shorts";
/*
	Differences vs. Firefox - refreshFeed commented out
*/

var links = {
    nodes: [],
    hrefs: [],
  },
  options,
  expandContent = false,
  expandContentTimeout = null,
  pageUpdated,
  refreshFeed = false,
  // 浏览时间追踪变量
  viewTimeTracker = {
    startTime: null,
    totalTime: 0,
    lastSaveTime: 0,
    notificationShown: false,
    notificationDate: "",
  };

var isPurchased = true; // 默认是购买，否则用户会先看到广告然后才屏蔽广告
var isEnablePurchase = false;

console.log("DF Tube script");

// init
chrome.runtime.sendMessage({ query: "get options" }, function (response) {
  options = response.options;
  refreshFeed = options.active && options.visibility.hideFeed;
  initiate();
});

validatePremiumOnline().then(({ activated }) => {
  isPurchased = activated;
  checkForcePurchase().then(async ({ enablePurchase }) => {
    isEnablePurchase = enablePurchase;

    // 查询到购买状态后，重新初始化
    initiate();
  });
});

chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.query === "update view") {
    options = request.options;
    initiate();
  } else if (request.query === "page updated") {
    options = request.options;
    initiate();
  }
});

// 添加页面卸载事件监听器，保存浏览时间
window.addEventListener("beforeunload", function () {
  if (viewTimeTracker.startTime) {
    updateViewTime();
  }
});

function initiate() {
  console.log("initiating DF Tube");
  document.getElementsByTagName("html")[0].style.display = "";
  if (options.active) {
    set_process_page_timer();
    activate_df_youtube();
  } else {
    deactivate_df_youtube();
  }

  // 检查是否超过时间限制
  if (hasReachedQuota()) {
    // 如果超过时间限制，deactivate
    deactivate_df_youtube();
    // 检查是否超过时间限制，超过会显示一次通知
    checkTimeLimit();
  }

  self.addEventListener("resize", function () {
    expand_content();
  });
}

// 初始化浏览时间追踪
function initViewTimeTracking() {
  // 直接从options中获取浏览时间数据
  if (options && options.dfTubeViewTime) {
    const today = new Date().toDateString();

    // 如果是新的一天，重置计时
    if (options.dfTubeViewTime.date !== today) {
      viewTimeTracker.totalTime = 0;
      viewTimeTracker.notificationShown = false;
      viewTimeTracker.notificationDate = today;
    } else {
      // 否则加载保存的数据
      viewTimeTracker.totalTime = options.dfTubeViewTime.totalTime || 0;
      viewTimeTracker.notificationShown =
        options.dfTubeViewTime.notificationShown || false;
      viewTimeTracker.notificationDate = options.dfTubeViewTime.date;
    }
  } else {
    // 首次使用，初始化数据
    viewTimeTracker.notificationDate = new Date().toDateString();
  }

  // 开始计时
  startViewTimeTracking();
}

// 开始计时
function startViewTimeTracking() {
  viewTimeTracker.startTime = Date.now();

  // 每30秒保存一次浏览时间
  setInterval(updateViewTime, 30000);

  // 页面可见性变化时更新时间
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") {
      // 页面变为可见时，重新开始计时
      viewTimeTracker.startTime = Date.now();
    } else {
      // 页面不可见时，更新总时间并保存
      updateViewTime();
    }
  });
}

// 更新浏览时间
function updateViewTime() {
  if (viewTimeTracker.startTime) {
    const now = Date.now();
    const sessionTime = now - viewTimeTracker.startTime;
    viewTimeTracker.totalTime += sessionTime;
    viewTimeTracker.startTime = now;

    // 保存到本地存储
    saveViewTime();

    // 检查是否需要显示通知
    checkTimeLimit();
  }
}

// 保存浏览时间到后台脚本
function saveViewTime() {
  const now = Date.now();
  // 至少间隔10秒才保存，避免频繁写入
  if (now - viewTimeTracker.lastSaveTime > 10000) {
    viewTimeTracker.lastSaveTime = now;

    chrome.runtime.sendMessage({
      query: "save view time",
      dfTubeViewTime: {
        totalTime: viewTimeTracker.totalTime,
        date: viewTimeTracker.notificationDate,
        notificationShown: viewTimeTracker.notificationShown,
      },
    });
  }
}

// 每日时间限制达到了
function hasReachedQuota() {
  return (
    isEnablePurchase && !isPurchased && viewTimeTracker.totalTime >= TIME_LIMIT
  );
}

// 检查是否超过时间限制
function checkTimeLimit() {
  // 如果已经显示过通知或未超过时间限制，则不显示
  if (!viewTimeTracker.notificationShown && hasReachedQuota()) {
    showTimeLimitNotification();
  }
}

function set_process_page_timer() {
  pageUpdated = typeof pageUpdated === "undefined" ? false : pageUpdated;
  var timeInterval = 250;
  setTimeout(function () {
    if (options.hideFeed) add_css("hide_browse.css");

    if (options.visibility.hideFeed) {
      if (document.URL === "https://www.youtube.com/") {
        set_hide_feed(true, true);
      }
    }

    var progress = document.querySelector(
      "yt-page-navigation-progress #progress",
    );
    var test1 =
      document.readyState === "complete" && // old youtube
      document.body.className.search("page-loaded") > -1 &&
      progress === null;
    var test2 =
      document.readyState === "complete" && // new youtube
      progress !== null &&
      (progress.style.transform === "scaleX(1)" ||
        progress.style.transform === "");
    if (test1) {
      remove_css("hide_browse");
      process_page(pageUpdated);
    } else if (test2) {
      remove_css("hide_browse");
      process_page(pageUpdated);
    } else {
      initiate();
    }
  }, timeInterval);
}

function process_page(pageUpdated) {
  if (options.active) {
    // remove video ads
    var ads = document.querySelectorAll("#video-masthead");
    for (var i = 0; i < ads.length; i++) {
      ads[i].parentElement.removeChild(ads[i]);
    }

    disable_autoplay(!options.disableAutoplay);

    playlists();
    expand_content();
  } else {
    deactivate_df_youtube();
  }
}

function deactivate_df_youtube() {
  remove_css("df_youtube_common.css");
  remove_css("df_youtube.css");
  set_hide_feed(false, false);
  set_hide_sidebar(false, false, false);
  set_hide_subbar(false);
  set_hide_comments(false);
  set_hide_related(false);
  set_hide_shorts(false);
  set_hide_shortVideos(false);
  set_hide_merch(false);
  set_hide_notification_bell(false);
  set_hide_non_lists(false);
  // set_hide_bannerAd(false);
  // set_hide_sponsoredAd(false);

  // 停止计时并保存当前浏览时间
  if (viewTimeTracker.startTime) {
    updateViewTime();
  }
}

function activate_df_youtube() {
  add_css("df_youtube_common.css");
  add_css("df_youtube.css");
  set_hide_feed(
    options.visibility.hideFeed,
    document.URL === "https://www.youtube.com/" &&
      options.visibility.hideRecommended,
  );
  set_hide_sidebar(
    options.visibility.hideSidebar,
    options.visibility.hidePlaylist,
    options.visibility.hideLiveChat,
  );
  set_hide_subbar(options.visibility.hideSubBar);
  set_hide_comments(options.visibility.hideComments);
  set_hide_shorts(options.visibility.hideShorts);
  set_hide_shortVideos(options.visibility.hideShortVideos);
  set_hide_related(options.visibility.hideRelated);
  set_hide_merch(options.visibility.hideMerch);
  set_hide_notification_bell(options.visibility.hideNotificationBell);
  set_hide_non_lists(options.visibility.hideNonLists);
  //默认在df_youtube.css中已经隐藏了这些广告
  // set_hide_bannerAd(options.visibility.hideBannerAd);
  // set_hide_sponsoredAd(options.visibility.hideSponsoredAd);
}

function playlists() {
  if (options.disablePlaylists && options.active) {
    setTimeout(function () {
      if (links.nodes.length === 0 || pageUpdated) {
        links.nodes = document.querySelectorAll("a");
        links.hrefs = [];
        links.hrefs[links.nodes.length - 1] = "";

        for (var i = 0; i < links.nodes.length; i++) {
          links.hrefs[i] = links.nodes[i].href;
          if (links.hrefs[i] !== "") {
            links.nodes[i].href = strip_playlist(links.nodes[i].href);
          }
        }
      }
    }, 1500);
  } else {
    if (links.nodes.length > 0) {
      for (var i = 0; i < links.nodes.length; i++) {
        if (links.hrefs[i] !== "") links.nodes[i].href = links.hrefs[i];
      }

      links = {
        nodes: [],
        hrefs: [],
      };
    }
  }
}

function disable_autoplay(active) {
  const autonavToggleButton = document.querySelector(
    '.ytp-button[data-tooltip-target-id="ytp-autonav-toggle-button"]',
  );
  const autonavButton = document.querySelector(".ytp-autonav-toggle-button");

  if (autonavToggleButton && autonavButton) {
    const isAutonavEnabled =
      autonavButton.getAttribute("aria-checked") === "true";
    if ((isAutonavEnabled && !active) || (!isAutonavEnabled && active)) {
      autonavToggleButton.click();
    }
  }
}

function set_hide_shorts(hide) {
  if (hide) {
    add_css("shorts.css");
  } else {
    remove_css("shorts.css");
  }
}

function set_hide_shortVideos(hide) {
  if (hide) {
    shortsFilter();
    richShelfFilter();
    reelShelfFilter();
  }
}

function set_hide_feed(hideFeed, hideRecommended) {
  //HIDE IN DF_YOUTUBE_COMMON.CSS TO PREVENT FLASHING
  if (hideFeed) {
    remove_css("show_feed.css");
    add_css("hide_feed.css");
    // feed.style.setProperty('display', 'none', 'important');
  } else {
    if (hideRecommended) {
      document.querySelectorAll("span#title").forEach(function (item) {
        var found = false;
        if (!found && item.innerHTML == "Recommended") {
          var contentNode = find_parent_by_class(
            item,
            "ytd-item-section-renderer",
          );

          if (contentNode.className.search("dfyoutube_hidden") == -1)
            contentNode.className += " dfyoutube_hidden ";
        }
      });
      // add_css('hide_recommended.css');
    } else {
      document
        .querySelectorAll(".ytd-item-section-renderer")
        .forEach(function (item) {
          item.className = item.className.replace("dfyoutube_hidden", "");
        });
      // remove_css('hide_recommended.css');
    }

    // if (refreshFeed && document.URL == "https://www.youtube.com/") {
    // 	self.location = self.location;
    // 	return;
    // }

    remove_css("prehide_feed.css");
    remove_css("hide_feed.css");
    add_css("show_feed.css");
  }
}

function set_hide_sidebar(hide, hidePlaylists, hideLiveChat) {
  if (hide) {
    add_css("hide_sidebar_contents.css");
  } else {
    remove_css("hide_sidebar_contents.css");
  }

  if (hidePlaylists || hideLiveChat) {
    expandContent = true;
  } else {
    expandContent = false;
  }

  if (hideLiveChat) {
    add_css("hide_chat.css");
  } else {
    remove_css("hide_chat.css");
  }

  if (hidePlaylists) {
    add_css("hide_playlist.css");
  } else {
    remove_css("hide_playlist.css");
  }
}

function expand_content(timeout) {
  return;
  if (typeof timeout === "undefined") timeout = 250;

  try {
    clearTimeout(expandContentTimeout);
  } catch (err) {}
  var theaterMode =
    document.querySelector("#player-theater-container").innerHTML != "";
  if (expandContent && !theaterMode) {
    expandContentTimeout = setTimeout(function () {
      var resizeElems = [
        document.querySelector(".html5-main-video"),
        document.querySelector(".ad-container"),
      ];

      var container = document.querySelector("#movie_player");
      width = container.offsetWidth + "px";
      height = container.offsetHeight + "px";

      resizeElems.forEach(function (item) {
        item.style.width = width;
        item.style.height = height;
      });

      var controls = document.querySelector(".ytp-chrome-bottom");
      var controlsWidth;
      if (
        document
          .querySelector("#movie_player")
          .attributes.class.nodeValue.search("ytp-fullscreen") > -1
      )
        controlsWidth = container.offsetWidth - 48;
      else controlsWidth = container.offsetWidth - 24;

      controls.style.width = controlsWidth + "px";
      console.log("resizing controls to " + controlsWidth + "px");

      if (timeout < 1000) expand_content(1000);
    }, timeout);
  }
}

function set_hide_subbar(hide) {
  if (hide) {
    add_css("hide_subbar.css");
  } else {
    remove_css("hide_subbar.css");
  }
}

function set_hide_comments(hide) {
  if (hide) {
    add_css("hide_comments.css");
  } else {
    remove_css("hide_comments.css");
  }
}

function set_hide_related(hide) {
  if (hide) add_css("hide_related_videos.css");
  else remove_css("hide_related_videos.css");
}

function set_hide_merch(hide) {
  if (hide) add_css("hide_merch.css");
  else remove_css("hide_merch.css");
}

function set_hide_bannerAd(hide) {
  if (hide) add_css("hide_bannerAd.css");
  else remove_css("hide_bannerAd.css");
}

function set_hide_sponsoredAd(hide) {
  if (hide) add_css("hide_sponsoredAd.css");
  else remove_css("hide_sponsoredAd.css");
}

function set_hide_notification_bell(hide) {
  if (hide) {
    document.title = document.title.replace(/ *\([0-9]+\)/, "");
    add_css("hide_notification_bell.css");
  } else remove_css("hide_notification_bell.css");
}

function set_hide_non_lists(hide) {
  if (hide) add_css("hide_non_lists.css");
  else remove_css("hide_non_lists.css");
}

function add_css(file) {
  var checkLink = document.querySelector(
      'link[href="' + chrome.runtime.getURL("css/" + file) + '"]',
    ),
    link;

  if (checkLink === null) {
    link = document.createElement("link");
    link.href = chrome.runtime.getURL("css/" + file);
    link.type = "text/css";
    link.rel = "stylesheet";
    link.media = "screen,print";
    document.getElementsByTagName("head")[0].appendChild(link);
  }
}

function remove_css(file) {
  var link = document.querySelectorAll(
    'link[href="' + chrome.runtime.getURL("css/" + file) + '"]',
  );

  if (link.length > 0) {
    for (var i = 0; i < link.length; i++) {
      link[i].parentNode.removeChild(link[i]);
    }
  }
}

function disable_playlists() {
  var links = document.querySelectorAll("a");

  setTimeout(function () {
    console.log("hello");
    for (var i = 0; i < links.length; i++) {
      links[i].href = strip_playlist(links[i].href);
    }
  }, 2500);
}

function strip_playlist(href) {
  var listPos = href.search("&list=");

  if (listPos >= 0 && href.search("watch\\?v=") >= 0) {
    href = href.slice(0, listPos);
  }

  return href;
}

function fire_event(node, eventName) {
  // Make sure we use the ownerDocument from the provided node to avoid cross-window problems
  var doc;
  if (node.ownerDocument) {
    doc = node.ownerDocument;
  } else if (node.nodeType == 9) {
    // the node may be the document itself, nodeType 9 = DOCUMENT_NODE
    doc = node;
  } else {
    throw new Error("Invalid node passed to fireEvent: " + node.id);
  }

  if (node.dispatchEvent) {
    // Gecko-style approach (now the standard) takes more work
    var eventClass = "";

    // Different events have different event classes.
    // If this switch statement can't map an eventName to an eventClass,
    // the event firing is going to fail.
    switch (eventName) {
      case "click": // Dispatching of 'click' appears to not work correctly in Safari. Use 'mousedown' or 'mouseup' instead.
      case "mousedown":
      case "mouseup":
        eventClass = "MouseEvents";
        break;

      case "focus":
      case "change":
      case "blur":
      case "select":
        eventClass = "HTMLEvents";
        break;

      default:
        throw (
          "fireEvent: Couldn't find an event class for event '" +
          eventName +
          "'."
        );
        break;
    }
    var event = doc.createEvent(eventClass);

    var bubbles = eventName == "change" ? false : true;
    event.initEvent(eventName, bubbles, true); // All events created as bubbling and cancelable.

    event.synthetic = true; // allow detection of synthetic events
    // The second parameter says go ahead with the default action
    node.dispatchEvent(event, true);
  } else if (node.fireEvent) {
    // IE-old school style
    var event = doc.createEventObject();
    event.synthetic = true; // allow detection of synthetic events
    node.fireEvent("on" + eventName, event);
  }
}

function find_parent_by_class(node, className) {
  var parent = node.parentNode;
  while (parent != document) {
    if (parent.className.search(className) >= 0) return parent;
    parent = parent.parentNode;
  }

  return undefined;
}

// 显示时间限制通知
function showTimeLimitNotification() {
  // 标记通知已显示
  viewTimeTracker.notificationShown = true;
  saveViewTime();

  const notificationId = "df-tube-time-limit-notification";
  const oldNotification = document.querySelector(`#${notificationId}`);
  if (oldNotification) {
    // 如果通知已经存在，就忽略
    return;
  }
  // 创建通知元素
  const notification = document.createElement("div");
  notification.id = notificationId;
  notification.style.cssText = `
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
	`;

  // 添加通知内容
  const message = document.createElement("p");
  message.textContent =
    "Today's 1-hour Youtube Distraction free quota has been used up";
  message.style.cssText = `
		margin: 0 0 16px 0;
		font-size: 16px;
		font-weight: 500;
	`;

  // 创建按钮容器
  const buttonContainer = document.createElement("div");
  buttonContainer.style.cssText = `
		display: flex;
		gap: 12px;
	`;

  // 创建"忽略"按钮
  const ignoreButton = document.createElement("button");
  ignoreButton.textContent = "Ignore";
  ignoreButton.style.cssText = `
		background-color: transparent;
		border: 1px solid rgba(255, 255, 255, 0.3);
		color: white;
		padding: 8px 16px;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
		transition: background-color 0.2s;
	`;
  ignoreButton.addEventListener("mouseover", function () {
    this.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
  });
  ignoreButton.addEventListener("mouseout", function () {
    this.style.backgroundColor = "transparent";
  });
  ignoreButton.addEventListener("click", function () {
    document.body.removeChild(notification);
  });

  // 创建"升级无限使用"按钮
  const upgradeButton = document.createElement("button");
  upgradeButton.textContent = "Upgrade unlimited use";
  upgradeButton.style.cssText = `
		background-color: #3ea6ff;
		border: none;
		color: black;
		padding: 8px 16px;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
		font-weight: 500;
		transition: background-color 0.2s;
	`;
  upgradeButton.addEventListener("mouseover", function () {
    this.style.backgroundColor = "#65b8ff";
  });
  upgradeButton.addEventListener("mouseout", function () {
    this.style.backgroundColor = "#3ea6ff";
  });
  upgradeButton.addEventListener("click", function () {
    document.body.removeChild(notification);
    chrome.runtime.sendMessage({ query: "open_upgrade_page" });
  });

  // 组装通知
  buttonContainer.appendChild(ignoreButton);
  buttonContainer.appendChild(upgradeButton);
  notification.appendChild(message);
  notification.appendChild(buttonContainer);

  // 添加到页面
  document.body.appendChild(notification);

  // 添加淡入效果
  notification.style.opacity = "0";
  setTimeout(() => {
    notification.style.transition = "opacity 0.3s ease-in-out";
    notification.style.opacity = "1";
  }, 10);
}
