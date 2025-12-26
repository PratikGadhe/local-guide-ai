# Dhule Local Street Food Guide

This project is a web-based Local Street Food Guide built as part of the **AI for Bharat – Hack2Skill Week 5 Challenge: The Local Guide**.

The application provides food recommendations based on **Dhule city’s local street food culture**, time of day, and popular food areas.

---

## Problem Statement
Most food recommendation tools are generic and do not understand local culture or city-specific food habits. Dhule has unique street food preferences that vary by time and location.

---

## Solution Overview
This project uses a **custom context file (`product.md`)** to teach the application about Dhule’s local food culture. Recommendations are generated using this context instead of global or generic data.

---

## Key Features
- Time-based food recommendations
- Area-specific suggestions
- Dhule-local street food knowledge
- Simple and clean web interface

---

## Role of product.md
The `product.md` file acts as the **single source of truth** for local knowledge. It contains:
- Popular food areas in Dhule
- Time-based food preferences
- Cultural food habits

All recommendations strictly follow this file.

---

## AI-Assisted Development
Kiro IDE was used to:
- Analyze local context from `product.md`
- Generate recommendation logic
- Build the initial UI and logic flow

The `.kiro` directory included in the repository serves as proof of AI-assisted development.

---

## Tech Stack
- HTML
- CSS
- JavaScript
- Kiro IDE

---

## How to Run
1. Clone the repository
2. Open `index.html` in a browser
3. Select area and time to get food recommendations

---

## Project Links
GitHub Repository: https://github.com/PratikGadhe/local-guide-ai.git
