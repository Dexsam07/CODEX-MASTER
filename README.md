<div align="center">

# 👑 CODEX MASTER

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=3000&pause=1000&color=00C853&center=true&vCenter=true&width=600&lines=CODEX+MASTER+Launcher;One+Command+Start+for+CODEX-MD;Powered+by+DEX+SHYAM+TECH" alt="CODEX MASTER" />

<br/>

![Type](https://img.shields.io/badge/Type-Launcher-1E88E5?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![PM2](https://img.shields.io/badge/Process-PM2-2B037A?style=for-the-badge)

**Standalone launcher for the CODEX-MD WhatsApp bot — one command and your bot is running.**

</div>

---

## ✨ What It Does

- Clones the **CODEX-MD** bot repository into a local `.codex-md-source` directory when needed
- Writes a minimal `config.env` for the bot
- Installs dependencies automatically
- Starts the bot with **PM2** (falls back to plain Node.js with a limited restart policy if PM2 cannot start)

> This repository is only the launcher. The bot itself lives in [Dexsam07/CODEX-MD](https://github.com/Dexsam07/CODEX-MD).

## 🚀 Setup

**Requirements:** Node.js 20+, Git, Yarn and PM2 available on the machine/panel.

### 1. Get your session ID

Open the pairing site, choose **Pair Code** or **QR Code**, complete the WhatsApp pairing steps and copy the generated session ID (it starts with `DEX~`):

<a href="https://dex-shyam.up.railway.app/session"><img src="https://img.shields.io/badge/Get%20Session%20ID-Pair%20Code-00C853?style=for-the-badge" alt="Get Session ID" /></a>

### 2. Add the session ID

Edit this line in `index.js` before running:

```js
const SESSION_ID = 'DEX~updateThis'
```

Replace `DEX~updateThis` with your full generated session ID. **Do not manually rename an old session token** — if the pairing site does not return the `DEX~` format, generate a new one.

### 3. Run the launcher

```bash
git clone https://github.com/Dexsam07/CODEX-MASTER.git
cd CODEX-MASTER
node index.js
```

## ⚙️ Configuration

| Setting | Where | Description |
|---|---|---|
| `SESSION_ID` | `index.js` | Your `DEX~...` session ID from the pairing site. |

## 🔒 Security

- **Never commit a real session ID**, API key, cookie or phone number to a public repository.
- Keep your session value private and generate a new one if it is ever exposed.

## 📱 Community & Contact

<div align="center">

<a href="https://whatsapp.com/channel/0029VbBgXTsKwqSKZKy38w2o"><img src="https://img.shields.io/badge/Join-WhatsApp%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel" /></a>
<a href="https://wa.me/639542842622"><img src="https://img.shields.io/badge/Contact-%2B63%20954%20284%202622-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact" /></a>

</div>

## ⚠️ Disclaimer

This is **not** an official WhatsApp product. Using third-party bots may violate WhatsApp's Terms of Service and can lead to your account being banned. **Use at your own risk.**

---

<div align="center">

**© 2026 DEX SHYAM TECH** · Developed by **Dex Shyam Chaudhari**

</div>
