const AI_FILTER_PARAMETER = "&udm=14"; 

chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
  if (tab.url && tab.url.startsWith('https://www.google.com/search')) {
    let url = new URL(tab.url);
    
    if (!url.searchParams.has('udm') || url.searchParams.get('udm') !== '14') {
      
      url.searchParams.set('udm', '14');

      const newUrl = url.toString();
      
      if (newUrl !== tab.url) {
        chrome.tabs.update(tabId, { url: newUrl });
      }
    }
  }
});