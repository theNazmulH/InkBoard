chrome.action.onClicked.addListener(async tab => {
  const msg = { type: "IB_TOGGLE" };
  try { await chrome.tabs.sendMessage(tab.id, msg); }
  catch {
    try {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
      await chrome.tabs.sendMessage(tab.id, msg);
    } catch {} // protected page
  }
});
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (m.type !== "IB_SHOT") return;
  chrome.tabs.captureVisibleTab(sender.tab.windowId, { format: "png" })
    .then(reply, () => reply(null));
  return true;
});
