# AI ToS & Privacy Decoder — Kali Linux / VS Code edition

A single-page consumer-protection tool. Paste any privacy policy or signup terms and get a
plain-English risk score that highlights **data resale clauses, arbitration traps, auto-renewal
rules, surveillance, content-license grabs, unilateral changes, retention, and hidden fees**.

Works with **Ollama locally** and with **any OpenAI-compatible, Anthropic, or Gemini provider**
via a free-text model field.

No backend database. No account. Your API key stays in this tab.

---
put commands below in a terminal

curl -fsSL https://ollama.com/install.sh | sh

ollama serve

cd ~/Desktop/tos-decoder

python3 server/server.py
xdg-open http://localhost:8000

lsof -i :8000

find id then type

if the server doesnt die then: kill -9 12345

Or kill by process name/script: pkill -f server.py

f you want to confirm nothing is left: ss -ltnp | grep 8000

or kill server by port directly: fuser -k 8000/tcp


# Enable and start Ollama (if not already running)
sudo systemctl start ollama

# Verify it's running
sudo systemctl status ollama

# Kill the server process specifically
pkill -f "ollama serve"

# Or kill any process with "ollama" in the name










<img width="1920" height="1080" alt="Screenshot_2026-12-19_23_13_59" src="https://github.com/user-attachments/assets/ee746aa6-f96e-41c3-903f-3fc464e6864a" />

pkill -i "ollama"

# Find the PID listening on port 11434 and kill it
sudo fuser -k 11434/tcp
