"""
Aqua PC Solutions — Global Campaign Engine
Powered by NVIDIA Nemotron-3 Ultra 550B
Automatically generates high-converting, platform-optimized global marketing campaigns
for YouTube, TikTok, Reddit (r/pcmasterrace), and X (Twitter).
"""

import os
import sys
import json
import urllib.request

NVIDIA_API_KEY = os.environ.get(
    "NVIDIA_API_KEY",
    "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"
)
API_URL = "https://integrate.api.nvidia.com/v1/chat/completions"
MODEL = "nvidia/nemotron-3-ultra-550b-a55b"

SYSTEM_PROMPT = """You are the Chief Marketing Officer for Aqua PC Solutions, a global-reaching PC tech ecosystem featuring:
1. Aqua PC 3D Builder Studio (https://aquapc3dportal.pages.dev) — Real-time 3D WebGL PC configurator, live FPS benchmarks across AAA games, and 4K spec poster export.
2. Precision Tech Lab & Diagnostics — 24h FurMark/OCCT bench testing, ESD-safe thermal overhauls, component-level board repairs.
3. Aqua PC Parts Superstore — 1,731+ catalog of bench-tested and new hardware.

Your goal is to create viral, engaging, high-CTR marketing content tailored specifically for global PC enthusiasts, gamers, and hardware builders worldwide."""

def generate_campaign(topic: str, platform: str) -> str:
    headers = {
        "Authorization": f"Bearer {NVIDIA_API_KEY}",
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "AquaPC-CampaignEngine/1.0"
    }

    prompt = f"""Generate a high-impact worldwide marketing post for {platform}.
Topic: {topic}

Requirements:
- Target audience: Global PC builders, gamers, and tech enthusiasts (US, Europe, Asia, worldwide).
- Format: Native to {platform} (e.g. engaging hook, proper spacing, hashtags or formatting, strong CTA).
- Key destination: Highlight the free 3D PC Builder Studio (https://aquapc3dportal.pages.dev) or the 24h bench testing standard.
- Tone: High-tech, credible, enthusiast-friendly, zero generic corporate fluff.
"""

    payload = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.8,
        "top_p": 0.95,
        "max_tokens": 1500,
        "stream": False
    }

    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers=headers,
        method="POST"
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data["choices"][0]["message"]["content"]
    except Exception as e:
        return f"Error connecting to NVIDIA API: {e}"

if __name__ == "__main__":
    topic = sys.argv[1] if len(sys.argv) > 1 else "Interactive 3D WebGL PC Builder with Real-Time FPS"
    platform = sys.argv[2] if len(sys.argv) > 2 else "Reddit (r/pcmasterrace)"
    print(f"=== Generating Global Campaign via NVIDIA Nemotron ===")
    print(f"Platform: {platform}")
    print(f"Topic: {topic}\n")
    content = generate_campaign(topic, platform)
    print(content)

