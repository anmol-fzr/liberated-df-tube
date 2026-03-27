import { changeLog } from "../src/utils/notify";

self.devMode = false;
var options,
  optionsLoaded = false;

load_options();

//修改html的标题等
chrome.tabs.onUpdated.addListener(function (tabId, changeInfo) {
  //不知道有没有作用,prehide_feed.css和hide_feed.css差别不大
  // if (options.active && options.visibility.hideFeed)
  // 	chrome.tabs.insertCSS(tabId, {file:'css/prehide_feed.css', runAt:"document_start"});

  if (typeof changeInfo.url !== "undefined") {
    chrome.tabs.sendMessage(tabId, {
      query: "page updated",
      options: options,
      url: changeInfo.url,
    });
  }
});

chrome.runtime.onMessage.addListener(async function (
  request,
  sender,
  sendResponse
) {
  if (request.query === "get options") {
    if (optionsLoaded) {
      sendResponse({ options: options });
    } else {
      load_options(function (options) {
        sendResponse({ options: options });
      });

      return true;
    }
  } else if (request.query === "save view time") {
    // 保存浏览时间数据
    options.dfTubeViewTime = request.dfTubeViewTime;
    // 同时保存到storage.local以保持兼容性
    // chrome.storage.local.set({ dfTubeViewTime: request.dfTubeViewTime });
    save_options();
  } else if (request.query === "set active") {
    options.active = request.active;
    set_icon(request.active ? "active" : "inactive");
    broadcast_options();
    save_options();
  } else if (request.query === "set alert") {
    options.alert = request.alert;
    if (request.alert) {
      set_icon("alert");
    } else {
      set_icon(options.active ? "active" : "inactive");
    }
    broadcast_options();
    save_options();
  } else if (request.query === "set visibility") {
    options.visibility[request.component] = request.value;
    broadcast_options();
    save_options();
  } else if (request.query === "set option") {
    options[request.option] = request.value;
    broadcast_options();
    save_options();
  } else if (request.query === "open_upgrade_page") {
    chrome.runtime.openOptionsPage();
  }
});

chrome.runtime.onInstalled.addListener(function ({ reason }) {
  if (reason === "update") {
    const newVersion = chrome.runtime.getManifest().version;

    if (newVersion === changeLog.notifyVersion) {
      chrome.notifications
        .create(`update_${newVersion}`, {
          type: "basic",
          iconUrl: chrome.runtime.getURL("images/icon_128.png"),
          title: "DF Tube New ChangeLog",
          message: changeLog.changeLog.join("\n"),
        })
        .catch((e) => console.error(e));
    }

    console.log("extension updated");
  }
});

function get_default_options() {
  return {
    active: true,
    disableAutoplay: true,
    alert: false,
    visibility: {
      hideNotificationBell: false,
      hideRecommended: false,
      hideFeed: false,
      hideSidebar: true,
      hideSubBar: false,
      hideRelated: true,
      hideComments: false,
      hidePlaylist: false,
      hideLiveChat: false,
      hideShorts: false,
      hideShortVideos: false,
      hideMerch: false,
      hideNonLists: false,
      hideBannerAd: false,
      hideSponsoredAd: false,
    },
    disablePlaylists: false,
    applyInstantly: true,
    dfTubeViewTime: {
      totalTime: 0,
      date: new Date().toDateString(),
      notificationShown: false,
    },
  };
}

function load_options(callback) {
  if (typeof callback === "undefined") {
    callback = function () {};
  }

  chrome.storage.sync.get(["dfYoutubeOptions"], function (data) {
    optionsLoaded = true;

    if (typeof data.dfYoutubeOptions === "undefined") {
      options = get_default_options();

      save_options();
    } else {
      options = align_objects(get_default_options(), data.dfYoutubeOptions);
    }

    if (options.alert) set_icon("alert");
    else set_icon(options.active ? "active" : "inactive");

    callback(options);
  });
}

function align_objects(defaultObject, comparisonObject, useTrim) {
  // method - use 'combine' to add missing properties or 'reset' to reset to the defaultObject
  // useTrim - whether to delete any extra properties
  if (typeof comparisonObject === "undefined") return defaultObject;

  useTrim = typeof useTrim === "undefined" ? true : useTrim;

  var prop;

  for (prop in defaultObject) {
    if (defaultObject.hasOwnProperty(prop)) {
      if (!comparisonObject.hasOwnProperty(prop)) {
        if (self.devMode) {
          console.log("comparee prop " + prop + " not found");
        }

        comparisonObject[prop] = defaultObject[prop];
      }

      if (typeof defaultObject[prop] === "object") {
        align_objects(
          defaultObject[prop],
          comparisonObject[prop],
          "combine",
          true
        );
      }
    }
  }

  if (useTrim) {
    for (prop in comparisonObject) {
      if (comparisonObject.hasOwnProperty(prop)) {
        if (!defaultObject.hasOwnProperty(prop)) {
          delete comparisonObject[prop];
        }
      }
    }
  }

  return comparisonObject;
}

function broadcast_options(tabID) {
  if (typeof tabID !== "undefined") {
    order_update_view(tabID);
  } //send to all
  else {
    chrome.tabs.query({}, function (tabs) {
      for (var i = 0; i < tabs.length; i++) {
        order_update_view(tabs[i].id);
      }
    });
  }

  function order_update_view(tabID) {
    if (tabID > 0)
      chrome.tabs.sendMessage(tabID, {
        query: "update view",
        options: options,
      });
  }
}

function save_options() {
  chrome.storage.sync.set({ dfYoutubeOptions: options });
}

function set_icon(icon) {
  if (icon == "active") {
    chrome.action.setIcon({
      path: chrome.runtime.getURL("images/df_youtube_icon_active_32.png"),
    });
  } else if (icon == "inactive") {
    chrome.action.setIcon({
      path: chrome.runtime.getURL("images/df_youtube_icon_inactive_32.png"),
    });
  } else if (icon == "alert") {
    chrome.action.setIcon({
      path: chrome.runtime.getURL("images/df_youtube_icon_alert_32.png"),
    });
  }
}
