#!/bin/bash
# Starts the chatbot backend on Groq. Reads the key from ../../.env (line: Groq = <key>) without printing it.
cd "$(dirname "$0")"
export CHATBOT_LLM_API_KEY="$(sed -n 's/^[Gg]roq *= *//p' ../../.env | tr -d '\r "' | head -1)"
export CHATBOT_DEMO_DATA=true
export CHATBOT_ADMIN_SECRET=demo-secret
export FRONTEND_URL=https://www.gera.in
export CHATBOT_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000,https://gera-chatbot.vercel.app,https://gera-chatbot-full.vercel.app
export CHATBOT_LLM_PROVIDER=openai
export CHATBOT_LLM_BASE_URL=https://api.groq.com/openai/v1
export CHATBOT_LLM_MODEL=openai/gpt-oss-120b
export CHATBOT_LLM_FALLBACK_MODEL=openai/gpt-oss-20b
export CHATBOT_TOP_K=4
exec .venv/Scripts/python.exe -m uvicorn main:app --port 8005
