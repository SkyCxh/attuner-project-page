document.querySelectorAll('.results-tabs').forEach(tablist => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  function selectTab(activeTab) {
    tabs.forEach(tab => {
      const selected = tab === activeTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
});

function wireCopyButton(buttonSelector, sourceSelector, statusSelector, labelCopied, labelFallback) {
  const button = document.querySelector(buttonSelector);
  const source = document.querySelector(sourceSelector);
  const status = document.querySelector(statusSelector);
  if (!button || !source) return;
  button.addEventListener('click', async () => {
    const text = source.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = labelCopied;
      if (status) status.textContent = 'Copied to clipboard.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = labelFallback;
      if (status) status.textContent = 'Selected. Use your copy shortcut.';
    }
  });
}

wireCopyButton('#copy-citation', '#bibtex', '#copy-status', 'Copied ✓', 'Select & copy');
wireCopyButton('#copy-serving', '#serving-cmd', '#copy-serving-status', 'Copied ✓', 'Select & copy');
