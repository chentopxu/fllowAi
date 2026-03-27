#!/bin/bash

DATA_DIR="/opt/fllowAi/data"
DATE=$(date +%Y-%m-%d)

mkdir -p "$DATA_DIR"

# Use Python to fetch and parse
python3 << PYTHON > "$DATA_DIR/$DATE.md"
import urllib.request
import re
import sys

url = "https://github.com/trending?since=daily&spoken_language_code="
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
response = urllib.request.urlopen(req, timeout=30)
html = response.read().decode()

# Extract repositories
pattern = r'href="/([^"]+)"'
repos = re.findall(pattern, html)
repos = [r for r in repos if '/' in r and 'trending' not in r][:15]

print(f"# GitHub Trending - {DATE}")
print("")
print("## 今日热门")
print("")

for i, repo in enumerate(repos, 1):
    print(f"{i}. https://github.com/{repo}")

print("")
print("---")
print(f"更新于: {DATE}")
PYTHON

echo "Done: $DATA_DIR/$DATE.md"
