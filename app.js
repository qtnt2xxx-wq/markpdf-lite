(function () {
  "use strict";
  var mdEl = document.getElementById("md");
  var docEl = document.getElementById("doc");
  var md = window.markdownit({ html: false, linkify: true, breaks: true });
  var SAMPLE = "# Hello from MarkPDF Lite\n\nThis **preview** updates as you type.\n\n- 100% client-side\n- No server, no tracking\n\n## Try it\nType Markdown on the left, then hit **Download PDF**.\n\n> Your text never leaves this page.";
  function render() { docEl.innerHTML = md.render(mdEl.value); }
  mdEl.addEventListener("input", render);
  document.getElementById("clearBtn").addEventListener("click", function () { mdEl.value = ""; render(); });
  document.getElementById("pdfBtn").addEventListener("click", function () {
    var btn = this;
    btn.disabled = true; btn.textContent = "Building…";
    var opt = { margin: 8, filename: "markdown.pdf", image: { type: "jpeg", quality: 0.95 }, html2canvas: { scale: 2, useCORS: true }, jsPDF: { unit: "mm", format: "a4", orientation: "portrait" } };
    html2pdf().set(opt).from(docEl).save().then(function () { btn.disabled = false; btn.textContent = "Download PDF"; }).catch(function () { btn.disabled = false; btn.textContent = "Download PDF"; });
  });
  if (!mdEl.value) { mdEl.value = SAMPLE; }
  render();
})();