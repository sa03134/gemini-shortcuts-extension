// 명령어(단축키) 이벤트 리스너 추가
chrome.commands.onCommand.addListener((command) => {
  // 'Gemini 채팅(app) 열기' 단축키가 눌렸을 때
  if (command === "open-gemini-app") {
    chrome.tabs.create({ url: "https://gemini.google.com/app" });
  }

  // 'Gemini 검색(search) 열기' 단축키가 눌렸을 때
  if (command === "open-gemini-search") {
    chrome.tabs.create({ url: "https://gemini.google.com/search" });
  }
});