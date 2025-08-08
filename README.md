# 🤖 ErrorBhiBolega

> *"Because even your terminal errors deserve a sense of humor."*

ErrorBhiBolega is a VS Code extension that reimagines how developers interact with errors. Instead of crying over confusing stack traces or cryptic error messages, this extension gives you humorous, helpful, and Hinglish (Hindi + English) explanations. Whether you're a beginner or a battle-hardened dev, ErrorBhiBolega ensures your debugging experience is less painful — and more entertaining.

---

## ✨ Features

This extension currently supports two powerful (and funny) commands accessible via the **Command Palette (F1)**:

### 1. `ErrorBhiBolega: Hello World`
- A starter feature that helps identify **common syntax or terminal errors**.
- Returns simplified and funny explanations like:
  > “Yaar, semicolon bhool gaya tu firse. Line number pe dhyan de.”

- Meant for lighter, day-to-day issues like:
  - Missing semicolons
  - Unexpected tokens
  - Undefined variables

### 2. `ErrorBhiBolega: Explain Errors`
- For those **complex or cryptic terminal errors** that look like hieroglyphics.
- Parses the error message and returns an easy-to-understand breakdown in Hinglish/English with contextual insights and suggestions.
- Example:
  > "Cannot read properties of undefined? Bhai tu uss cheez ko access kar raha hai jo exist hi nahi karti!"

---

## 🛠 Installation

1. Open VS Code
2. Go to Extensions (`Ctrl+Shift+X`)
3. Search for `ErrorBhiBolega`
4. Click **Install**

Or install via `.vsix` file:

```bash
code --install-extension errorbhibolega.vsix