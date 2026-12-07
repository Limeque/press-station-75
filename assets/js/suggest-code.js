(() => {
  const form = document.querySelector('#suggest-form');
  if (!form) return;
  const result = document.querySelector('#suggest-result');
  const output = document.querySelector('#suggest-output');
  const download = document.querySelector('#suggest-download');
  let draftUrl = '';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const lines = Array.from(new FormData(form))
      .map(([label, value]) => [label, String(value).trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    output.value = `Press Station 75 code suggestion\n\n${lines.join('\n')}\n\nPlease verify before publishing.`;
    if (draftUrl) URL.revokeObjectURL(draftUrl);
    draftUrl = URL.createObjectURL(new Blob([output.value], { type: 'text/plain' }));
    download.href = draftUrl;
    result.hidden = false;
    output.focus();
  });
})();
