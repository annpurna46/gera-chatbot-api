"""Runtime configuration from environment variables. No secrets in code."""
import os

INSTANCES = ("site", "reports")

# Headless WordPress (Gera Core plugin)
WP_BASE_URL = os.environ.get("WP_BASE_URL", "http://localhost/gera-cms").rstrip("/")
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3000").rstrip("/")  # same as GERA_FRONTEND_URL
GERA_API_KEY = os.environ.get("GERA_API_KEY", "")  # same value as GERA_API_KEY in wp-config.php

# Shared secret WordPress sends as X-Admin-Secret on POST /reindex (GERA_CHATBOT_SECRET in wp-config.php)
ADMIN_SECRET = os.environ.get("CHATBOT_ADMIN_SECRET", "")

# LLM provider:
#   bedrock  Claude in Amazon Bedrock, in Gera's AWS account (production default).
#            Credentials come from the standard AWS chain: the IAM role of the EC2/ECS task in AWS,
#            or AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY / AWS_SESSION_TOKEN, or AWS_BEARER_TOKEN_BEDROCK.
#   openai   any OpenAI-compatible endpoint, for local development without AWS (Ollama, Groq, Gemini).
LLM_PROVIDER = os.environ.get("CHATBOT_LLM_PROVIDER", "bedrock").lower()

# Direct Claude API (CHATBOT_LLM_PROVIDER=anthropic). Key comes from ANTHROPIC_API_KEY, read by the SDK.
ANTHROPIC_MODEL = os.environ.get("CHATBOT_ANTHROPIC_MODEL", "claude-sonnet-5-5")

# Claude in Amazon Bedrock (bedrock-mantle endpoint). Model IDs carry the "anthropic." prefix.
AWS_REGION = os.environ.get("AWS_REGION", "ap-south-1")  # Mumbai
BEDROCK_MODEL = os.environ.get("CHATBOT_BEDROCK_MODEL", "anthropic.claude-opus-5-5")
# Retried once on this model if the main model declines on safety grounds (stop_reason "refusal").
# Bedrock has no server-side fallback, so the retry is done here. Empty disables it.
BEDROCK_FALLBACK_MODEL = os.environ.get("CHATBOT_BEDROCK_FALLBACK_MODEL", "anthropic.claude-opus-4-8")
CLAUDE_EFFORT = os.environ.get("CHATBOT_EFFORT", "low")  # chat answers; raise only if quality measurably needs it
CLAUDE_MAX_TOKENS = int(os.environ.get("CHATBOT_MAX_TOKENS", "8000"))

# OpenAI-compatible endpoint (local development). Free options:
#   Ollama (local)           http://localhost:11434/v1               model llama3.1:8b / qwen2.5:7b, no key
#   Groq free tier           https://api.groq.com/openai/v1          model llama-3.3-70b-versatile, key needed
#   Google Gemini free tier  https://generativelanguage.googleapis.com/v1beta/openai   model gemini-2.0-flash, key needed
LLM_BASE_URL = os.environ.get("CHATBOT_LLM_BASE_URL", "http://localhost:11434/v1").rstrip("/")
LLM_API_KEY = os.environ.get("CHATBOT_LLM_API_KEY", "")  # empty for Ollama
LLM_MODEL = os.environ.get("CHATBOT_LLM_MODEL", "llama3.1:8b")
LLM_FALLBACK_MODEL = os.environ.get("CHATBOT_LLM_FALLBACK_MODEL", "")  # tried after two failed attempts (separate quota)
LLM_MAX_TOKENS = int(os.environ.get("CHATBOT_LLM_MAX_TOKENS", "800"))
LLM_TEMPERATURE = float(os.environ.get("CHATBOT_LLM_TEMPERATURE", "0.2"))  # low: stick to the material
LLM_TIMEOUT_SECONDS = float(os.environ.get("CHATBOT_LLM_TIMEOUT_SECONDS", "120"))  # local CPU models are slow

# HTTP
ALLOWED_ORIGINS = [o.strip() for o in os.environ.get("CHATBOT_ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",") if o.strip()]
TRUST_PROXY = os.environ.get("CHATBOT_TRUST_PROXY", "false").lower() == "true"  # read client IP from X-Forwarded-For
RATE_LIMIT_PER_MINUTE = int(os.environ.get("CHATBOT_RATE_LIMIT_PER_MINUTE", "20"))

# Retrieval and indexing
TOP_K = int(os.environ.get("CHATBOT_TOP_K", "6"))
REINDEX_DEBOUNCE_SECONDS = float(os.environ.get("CHATBOT_REINDEX_DEBOUNCE_SECONDS", "30"))
CHUNK_CHARS = 1200

# Request limits
MAX_QUESTION_CHARS = 1000
MAX_HISTORY_MESSAGES = 12
MAX_HISTORY_MESSAGE_CHARS = 2000

# Serve illustrative sample content when the CMS is unreachable (presentations only).
DEMO_DATA = os.environ.get("CHATBOT_DEMO_DATA", "false").lower() == "true"

# Where confirmed leads are POSTed (Gera Core lead API). Empty: leads are appended to leads.jsonl on this server.
LEAD_WEBHOOK_URL = os.environ.get("CHATBOT_LEAD_WEBHOOK_URL", "")
SMS_WEBHOOK_URL = os.environ.get("CHATBOT_SMS_WEBHOOK_URL", "")  # delivers OTPs; empty in demo mode shows the code on screen
REQUIRE_OTP = os.environ.get("CHATBOT_REQUIRE_OTP", "true").lower() == "true"
