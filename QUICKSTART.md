# Quick Start Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up Environment

Copy the example environment file:
```bash
cp env.example .env
```

## 3. Choose Your Mode

### Option A: Single Bot (Polling Mode) - For Development

Edit `.env`:
```env
MODE=polling
BOT_TOKEN=your_telegram_bot_token_here
BOT_CONFIG=configs/bot1.json
```

### Option B: Multiple Bots (Webhook Mode) - For Production

Edit `.env`:
```env
MODE=webhook
PORT=3000
WEBHOOK_DOMAIN=https://yourdomain.com
BOTS_CONFIG=configs/bots.json
```

Then edit `configs/bots.json` and add your bot tokens:
```json
{
  "bots": [
    {
      "id": "bot1",
      "token": "YOUR_BOT1_TOKEN_HERE",
      "configPath": "configs/bot1.json",
      "webhookPath": "/webhook/bot1"
    }
  ]
}
```

## 4. Add Media Files (Optional)

- Place images in `assets/images/`
- Place videos in `assets/videos/`
- Update the path in your config file (e.g., `configs/bot1.json`)

## 5. Run the Bot

### Development (with auto-reload):
```bash
npm run dev
```

### Production:
```bash
npm run build
npm start
```

## Creating a New Bot

### For Polling Mode:
1. Copy `configs/bot1.json` to `configs/bot2.json`
2. Modify the content (texts, links, buttons)
3. Add media files if needed
4. Update `.env`:
   ```
   BOT_CONFIG=configs/bot2.json
   ```
5. Run the bot

### For Webhook Mode:
1. Copy `configs/bot1.json` to `configs/bot2.json`
2. Modify the content (texts, links, buttons)
3. Add media files if needed
4. Add bot to `configs/bots.json`:
   ```json
   {
     "id": "bot2",
     "token": "YOUR_BOT2_TOKEN_HERE",
     "configPath": "configs/bot2.json",
     "webhookPath": "/webhook/bot2"
   }
   ```
5. Restart the server

## Getting a Bot Token

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the token and paste it in:
   - `.env` file (for polling mode)
   - `configs/bots.json` (for webhook mode)

## Webhook Mode Requirements

- **HTTPS**: Your server must have a valid SSL certificate
- **Public Domain**: Your server must be accessible via a public domain
- **Port Access**: The port (default: 3000) must be accessible

### Setting Up Webhooks

1. Deploy your bot to a server with HTTPS
2. Set `WEBHOOK_DOMAIN` in `.env` to your domain (e.g., `https://bots.example.com`)
3. Configure all bots in `configs/bots.json`
4. Start the server - webhooks are automatically registered
5. Each bot receives updates at: `https://yourdomain.com/webhook/{botId}`

### Health Check

Visit `https://yourdomain.com/health` to verify all bots are running.
