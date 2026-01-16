import * as dotenv from 'dotenv';
import { loadBotConfig } from './utils/configLoader';
import { BotHandler } from './bot/handler';
import { MultiBotManager } from './manager/multiBotManager';
import { WebhookServer } from './server/webhookServer';

// Load environment variables
dotenv.config();

async function main() {
  try {
    const mode = process.env.MODE || 'polling'; // 'polling' or 'webhook'

    if (mode === 'webhook') {
      await startWebhookMode();
    } else {
      await startPollingMode();
    }
  } catch (error) {
    console.error('Failed to start bot:', error);
    process.exit(1);
  }
}

/**
 * Start bot in polling mode (single bot)
 */
async function startPollingMode(): Promise<void> {
  // Get bot token from environment
  const botToken = process.env.BOT_TOKEN;
  if (!botToken) {
    throw new Error('BOT_TOKEN environment variable is required for polling mode');
  }

  // Get config path from environment or use default
  const configPath = process.env.BOT_CONFIG || 'configs/bot1.json';

  // Load bot configuration
  console.log(`Starting in polling mode...`);
  console.log(`Loading bot configuration from: ${configPath}`);
  const config = loadBotConfig(configPath);

  // Create and launch bot
  const bot = new BotHandler(botToken, config);
  bot.launch();
}

/**
 * Start bots in webhook mode (multiple bots)
 */
async function startWebhookMode(): Promise<void> {
  const botsConfigPath = process.env.BOTS_CONFIG || 'configs/bots.json';
  const port = parseInt(process.env.PORT || '3000', 10);
  const domain = process.env.WEBHOOK_DOMAIN;

  if (!domain) {
    throw new Error('WEBHOOK_DOMAIN environment variable is required for webhook mode');
  }

  console.log(`Starting in webhook mode...`);
  console.log(`Loading bots configuration from: ${botsConfigPath}`);

  // Load and initialize all bots
  const manager = new MultiBotManager();
  await manager.loadBots(botsConfigPath);

  // Create webhook server
  const server = new WebhookServer({
    port,
    domain,
    bots: manager.getAllBots()
  });

  // Start webhook server
  await server.start();

  // Graceful shutdown
  process.once('SIGINT', async () => {
    console.log('Shutting down...');
    await server.stop();
    manager.stopAll();
    process.exit(0);
  });

  process.once('SIGTERM', async () => {
    console.log('Shutting down...');
    await server.stop();
    manager.stopAll();
    process.exit(0);
  });
}

main();

