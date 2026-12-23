#!/bin/bash
# Starts the chatbot backend locally, with settings read from ../../.env (the same file you paste into Render).
# Lines look like NAME=value. A line "Groq = <key>" is used as CHATBOT_LLM_API_KEY if that is not set.
# Values are never printed.
cd "$(dirname "$0")"
ENV_FILE="../../.env"
[ -f "$ENV_FILE" ] || { echo "Missing $ENV_FILE"; exit 1; }

while IFS= read -r line || [ -n "$line" ]; do
  line="${line%$'\r'}"
  case "$line" in ''|\#*) continue ;; esac
  if [[ "$line" =~ ^[[:space:]]*([A-Za-z_][A-Za-z0-9_]*)[[:space:]]*=[[:space:]]*(.*)$ ]]; then
    name="${BASH_REMATCH[1]}"; value="${BASH_REMATCH[2]}"
    value="${value%\"}"; value="${value#\"}"; value="${value%\'}"; value="${value#\'}"
    [ "$name" = "Groq" ] && name="GROQ_KEY_LINE"
    [ "$name" = "PYTHON_VERSION" ] && continue   # Render-only
    export "$name=$value"
  fi
done < "$ENV_FILE"

[ -z "$CHATBOT_LLM_API_KEY" ] && [ -n "$GROQ_KEY_LINE" ] && export CHATBOT_LLM_API_KEY="$GROQ_KEY_LINE"
[ -z "$CHATBOT_LLM_API_KEY" ] && echo "Warning: no CHATBOT_LLM_API_KEY (or 'Groq = ...' line) in $ENV_FILE"

# Defaults for anything the file leaves out.
export CHATBOT_LLM_PROVIDER="${CHATBOT_LLM_PROVIDER:-openai}"
export CHATBOT_LLM_BASE_URL="${CHATBOT_LLM_BASE_URL:-https://api.groq.com/openai/v1}"
export CHATBOT_LLM_MODEL="${CHATBOT_LLM_MODEL:-openai/gpt-oss-120b}"
export CHATBOT_DEMO_DATA="${CHATBOT_DEMO_DATA:-true}"
export FRONTEND_URL="${FRONTEND_URL:-https://www.gera.in}"
export CHATBOT_ADMIN_SECRET="${CHATBOT_ADMIN_SECRET:-demo-secret}"
export CHATBOT_ALLOWED_ORIGINS="${CHATBOT_ALLOWED_ORIGINS:-http://localhost:5173,http://localhost:3000}"

echo "Starting on :8005 | provider=$CHATBOT_LLM_PROVIDER model=$CHATBOT_LLM_MODEL embeddings=${CHATBOT_EMBEDDINGS:-jina} demo_data=$CHATBOT_DEMO_DATA"
exec .venv/Scripts/python.exe -m uvicorn main:app --port 8005
