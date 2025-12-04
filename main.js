const AI_FILTER_TERM = " -IA"; 

chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {

  if (tab.url && tab.url.startsWith('https://www.google.com/search')) {
    
    let url = new URL(tab.url);
    
    let queryParam = url.searchParams.get('q'); 


    if (queryParam && !queryParam.endsWith(AI_FILTER_TERM)) {
      

      const newQuery = queryParam + AI_FILTER_TERM;
      

      url.searchParams.set('q', newQuery);


      const newUrl = url.toString();
      
      if (newUrl !== tab.url) {
        chrome.tabs.update(tabId, { url: newUrl });
      }
    }
  }
});