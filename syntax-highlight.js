/* ==========================================================================
   CET138 ePortfolio — Lightweight Client-Side Syntax Highlighter
   Author: Zenith Dhakal
   Description: Single-pass token highlighter for HTML, CSS, and JavaScript
   code blocks with safe HTML escaping and numbered code lines.
   ========================================================================== */

(function () {
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function wrapToken(cls, text) {
    return `<span class="${cls}">${escapeHtml(text)}</span>`;
  }

  function highlightJs(code) {
    const tokenRegex =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`[^`]*`|'[^']*'|"[^"]*"|\b(?:async|await|const|let|var|function|return|if|else|throw|new|try|catch|import|from|export|true|false|null)\b|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_$][\w$]*(?=\s*\())/g;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('//') || token.startsWith('/*')) {
        result += wrapToken('tok-com', token);
      } else if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) {
        result += wrapToken('tok-str', token);
      } else if (/^\d/.test(token)) {
        result += wrapToken('tok-num', token);
      } else if (
        /^(async|await|const|let|var|function|return|if|else|throw|new|try|catch|import|from|export|true|false|null)$/.test(
          token
        )
      ) {
        result += wrapToken('tok-kw', token);
      } else {
        result += wrapToken('tok-fn', token);
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }
    return result;
  }

  function highlightCss(code) {
    const tokenRegex =
      /(\/\*[\s\S]*?\*\/|@[a-zA-Z-]+|"[^"]*"|'[^']*'|#[0-9a-fA-F]{3,8}\b|--[a-zA-Z0-9-]+|\b\d+(?:\.\d+)?(?:px|rem|em|vw|vh|fr|ms|s|%)\b|\b[a-z-]+(?=\s*:)|\.[a-zA-Z_-][\w-]*)/g;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('/*')) {
        result += wrapToken('tok-com', token);
      } else if (token.startsWith('"') || token.startsWith("'")) {
        result += wrapToken('tok-str', token);
      } else if (token.startsWith('--') || token.startsWith('@')) {
        result += wrapToken('tok-kw', token);
      } else if (token.startsWith('.')) {
        result += wrapToken('tok-tag', token);
      } else if (token.startsWith('#') || /^\d/.test(token)) {
        result += wrapToken('tok-num', token);
      } else {
        result += wrapToken('tok-prop', token);
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }
    return result;
  }

  function highlightHtml(code) {
    const tagRegex = /(<!--[\s\S]*?-->|<\/?[a-zA-Z0-9-]+(?:\s+[^<>]*?)?\/?>)/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tagRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      const chunk = match[0];
      if (chunk.startsWith('<!--')) {
        result += wrapToken('tok-com', chunk);
      } else {
        result += highlightHtmlTag(chunk);
      }
      lastIndex = tagRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }
    return result;
  }

  function highlightHtmlTag(tagChunk) {
    const openMatch = tagChunk.match(/^(<\/?[a-zA-Z0-9-]+)([\s\S]*?)(\/?>)$/);
    if (!openMatch) {
      return escapeHtml(tagChunk);
    }
    const [, openTag, attrsPart, closeBracket] = openMatch;
    const attrRegex = /([a-zA-Z0-9:-]+)(=)("[^"]*"|'[^']*')|(\s+[a-zA-Z0-9:-]+)/g;
    let attrsOut = '';
    let last = 0;
    let m;

    while ((m = attrRegex.exec(attrsPart)) !== null) {
      if (m.index > last) {
        attrsOut += escapeHtml(attrsPart.slice(last, m.index));
      }
      if (m[1]) {
        attrsOut += wrapToken('tok-attr', m[1]) + escapeHtml(m[2]) + wrapToken('tok-str', m[3]);
      } else if (m[4]) {
        attrsOut += wrapToken('tok-attr', m[4]);
      }
      last = attrRegex.lastIndex;
    }

    if (last < attrsPart.length) {
      attrsOut += escapeHtml(attrsPart.slice(last));
    }

    return wrapToken('tok-tag', openTag) + attrsOut + wrapToken('tok-tag', closeBracket);
  }

  function applySyntaxHighlighting() {
    const blocks = document.querySelectorAll('.zd-code-pre[data-lang]');
    blocks.forEach((pre) => {
      const codeEl = pre.querySelector('code');
      if (!codeEl) return;

      const rawCode = codeEl.textContent.replace(/\r\n/g, '\n').trimEnd();
      pre.dataset.rawCode = rawCode;

      const lang = pre.dataset.lang;
      let highlighted = escapeHtml(rawCode);
      if (lang === 'js') highlighted = highlightJs(rawCode);
      else if (lang === 'css') highlighted = highlightCss(rawCode);
      else if (lang === 'html') highlighted = highlightHtml(rawCode);

      const wrappedLines = highlighted
        .split('\n')
        .map((line) => `<span class="zd-code-line">${line || ' '}</span>`)
        .join('');

      codeEl.innerHTML = `<span class="zd-code-lines">${wrappedLines}</span>`;
    });
  }

  window.PortfolioHighlighter = {
    init: applySyntaxHighlighting
  };
})();
