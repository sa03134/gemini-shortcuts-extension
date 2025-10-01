// Gemini 페이지의 프롬프트 입력창을 찾는 함수
function focusOnPrompt() {
  // Gemini 웹사이트는 계속 업데이트될 수 있습니다.
  // 아래 선택자는 2025년 9월 기준 유효한 방식입니다.
  const promptInput = document.querySelector('.prompt-box [contenteditable="true"]');

  if (promptInput) {
    promptInput.focus();
    console.log("Gemini 입력창에 포커스했습니다.");
  } else {
    console.log("Gemini 입력창을 찾지 못했습니다.");
  }
}

focusOnPrompt();
