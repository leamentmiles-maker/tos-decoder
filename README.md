# AI ToS & Privacy Decoder — Kali Linux / VS Code edition

A single-page consumer-protection tool. Paste any privacy policy or signup terms and get a
plain-English risk score that highlights **data resale clauses, arbitration traps, auto-renewal
rules, surveillance, content-license grabs, unilateral changes, retention, and hidden fees**.

Works with **Ollama locally** and with **any OpenAI-compatible, Anthropic, or Gemini provider**
via a free-text model field.

No backend database. No account. Your API key stays in this tab.

---

## 1. Install VS Code on Kali

```bash
curl -L -o /tmp/code.deb "https://code.visualstudio.com/sha/download?build=stable&os=linux-deb-x64"
sudo apt install -y /tmp/code.deb