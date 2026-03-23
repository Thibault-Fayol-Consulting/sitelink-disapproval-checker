# Sitelink Disapproval Checker

Monitors all sitelink assets for policy disapprovals or pending reviews. Sends an immediate email alert when any sitelink is not approved.

## What it does

1. Queries all sitelink assets via GAQL filtering for non-APPROVED status
2. Logs each disapproved or under-review sitelink with its details
3. Sends an email alert listing all problematic sitelinks

## Setup

1. Copy `main_en.gs` (or `main_fr.gs`) into a new Google Ads Script
2. Update `CONFIG.EMAIL` with your email address
3. Schedule daily

## CONFIG reference

| Parameter | Default | Description |
|---|---|---|
| `TEST_MODE` | `true` | Log only mode |
| `EMAIL` | `you@example.com` | Email recipient for alerts |

## How it works

Uses `AdsApp.search()` with GAQL on the `asset` resource filtered by `asset.type = 'SITELINK'` and `asset.policy_summary.approval_status != 'APPROVED'`. Reports link text, descriptions, approval status, and review status for each flagged sitelink.

## Requirements

- Google Ads account with sitelink assets
- Permission to send emails (MailApp)

## License

MIT — Thibault Fayol Consulting
