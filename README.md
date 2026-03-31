# Bipolar Factory – Website

This is a highly optimized, fully custom static website designed to showcase what Bipolar Factory does best—providing top-tier technology partnerships, AI solutions, and custom software development.

## What's inside?

We decided to keep things incredibly sleek and fast. You don't need to install any heavy packages or deal with a massive framework. It's just clean, separated web code:

- **`index.html`**: The skeleton of the site. It handles all the structure, SEO tags, and accessibility so screen readers and search engines love it.
- **`main.css`**: All the premium styling! We went heavy on "glassmorphism" (those cool frosted glass effects) and dynamic hover animations to make the site feel alive.
- **`main.js`**: The brains of the operation. This handles the smooth scrolling, the particle logic, and most importantly, the **Bipolar Bot** (our custom AI chatbot).

## The AI Chatbot
In the bottom corner, you'll see a sleek little brain icon—that's the **Bipolar bot**. 
Right now, it's set up to work visually with a simulated response right out of the box. 

If you want to plug it directly into a real LLM brain (like Anthropic's Claude), simply open `main.js`, find the `apiKey` variable inside the `sendMsg()` function (around line 103), and paste your real API key in. The bot will automatically switch from the mock fallback to handling real AI conversations!

## How to run this?

It's as simple as it gets:
1. Double click `index.html` to open it in your browser (Chrome, Safari, Edge, etc.).
2. You're done! No servers required for viewing the static layout.


