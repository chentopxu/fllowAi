#!/usr/bin/env python3
import urllib.request
import re
import sys
from datetime import datetime

DATE = datetime.now().strftime('%Y-%m-%d')

def fetch_trending(since='daily'):
    url = f"https://github.com/trending?since={since}&spoken_language_code="
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
    req = urllib.request.Request(url, headers=headers)
    
    try:
        response = urllib.request.urlopen(req, timeout=30)
        html = response.read().decode()
        
        # Extract repo names
        pattern = r'<a href="/([^"]+)"'
        repos = re.findall(pattern, html)
        repos = [r for r in repos if '/' in r and 'trending' not in r and 'builtby' not in r][:15]
        return repos
    except Exception as e:
        print(f"Error fetching {since}: {e}", file=sys.stderr)
        return []

# Fetch all three
daily = fetch_trending('daily')
weekly = fetch_trending('weekly')
monthly = fetch_trending('monthly')

# Write markdown
output = f"""# GitHub Trending - {DATE}

## 今日热门
"""
for i, repo in enumerate(daily, 1):
    output += f"{i}. https://github.com/{repo}\n"

output += f"""
## 本周热门
"""
for i, repo in enumerate(weekly, 1):
    output += f"{i}. https://github.com/{repo}\n"

output += f"""
## 本月热门
"""
for i, repo in enumerate(monthly, 1):
    output += f"{i}. https://github.com/{repo}\n"

output += f"""
---
更新于: {DATE}
"""

print(output)
