<div align="center">

# 👑 CODEX MASTER

![Type](https://img.shields.io/badge/Type-Launcher-1E88E5?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![DEX SHYAM TECH](https://img.shields.io/badge/DEX%20SHYAM%20TECH-Official-FFD700?style=for-the-badge)

</div>

Standalone launcher for the CODEX-MD WhatsApp bot, by **DEX SHYAM TECH**.

## What it does

The `index.js` launcher clones the CODEX MD bot repository into a local `.codex-md-source` directory when needed, writes a minimal `config.env`, installs dependencies, and starts the bot with PM2. If PM2 cannot start, it falls back to Node.js with a limited restart policy.

## Setup

Edit this line in `index.js` before running:

```js
const SESSION_ID = 'DEX~updateThis'
```

Replace `DEX~updateThis` with a valid generated session ID that starts with `DEX~`. Do not manually change the prefix of an existing token.

Run the launcher on a machine with Node.js, Git, Yarn, and PM2 available:

```bash
node index.js
```

The launcher uses the `master` branch of `Dexsam07/CODEX-MD` through the repository's default clone behavior.

## WhatsApp Pairing

> ### Pair your WhatsApp account
>
> **Open the pairing dashboard:** [https://dex-shyam.up.railway.app/session](https://dex-shyam.up.railway.app/session)
>
> 1. Open the dashboard and choose **Pair Code** or **QR Code**.
> 2. Complete the WhatsApp pairing steps and copy the generated session ID.
> 3. Confirm that the session ID starts with `DEX~`.
> 4. Put the complete value in `index.js`:
>
> ```js
> const SESSION_ID = 'DEX~your_generated_session_id'
> ```
>
> **Do not manually rename an old session token.** Generate a new compatible session ID if the dashboard does not return the `DEX~` format.

## Security

Do not commit a real session ID, API key, cookie, or phone number. Keep your session value private and rotate it if it is exposed.

---

## 📱 Community & Contact

<p align="center">
  <a href="https://whatsapp.com/channel/0029VbBgXTsKwqSKZKy38w2o"><img src="https://img.shields.io/badge/Join-WhatsApp%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel"/></a>
  <a href="https://wa.me/639542842622"><img src="https://img.shields.io/badge/Contact-%2B63%20954%20284%202622-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact"/></a>
</p>

<div align="center"><b>© 2026 DEX SHYAM TECH</b> · Developed by <b>Dex Shyam Chaudhari</b></div>
