import express, { Express, Request, Response } from 'express';
import { Telegraf } from 'telegraf';
import { BotHandler } from '../bot/handler';

export interface WebhookServerConfig {
  port: number;
  domain: string;
  bots: Map<string, BotHandler>; // Map of bot ID to BotHandler
}

export class WebhookServer {
  private app: Express;
  private config: WebhookServerConfig;

  constructor(config: WebhookServerConfig) {
    this.app = express();
    this.config = config;
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // IMPORTANT: Do NOT use express.json() before Telegraf's webhookCallback.
    // Telegraf will handle body parsing internally.

    // Health check endpoint
    this.app.get('/health', (req: Request, res: Response) => {
      res.json({ status: 'ok', bots: Array.from(this.config.bots.keys()) });
    });

    // Root endpoint
    this.app.get('/', (req: Request, res: Response) => {
      res.json({ 
        message: 'Telegram Bots Webhook Server',
        bots: Array.from(this.config.bots.keys()),
        endpoints: Array.from(this.config.bots.keys()).map(id => `/webhook/${id}`)
      });
    });

    // Webhook endpoints for each bot
    this.config.bots.forEach((botHandler, botId) => {
      const bot = botHandler.getBot();
      const webhookPath = `/webhook/${botId}`;

      const callback = bot.webhookCallback(webhookPath);

      // Wrap Telegraf callback to add logging and error handling
      this.app.post(webhookPath, (req: Request, res: Response, next) => {
        console.log(
          `[WebhookServer] Incoming request ${req.method} ${req.path}`
        );

        callback(req, res, (err?: any) => {
          if (err) {
            console.error(
              `[WebhookServer] Error from Telegraf for ${botId}:`,
              err
            );
            return next(err);
          }
          console.log(
            `[WebhookServer] Telegraf handled update successfully for ${botId}`
          );
          // Telegraf already sent the response
        });
      });

      console.log(`Webhook endpoint registered: POST ${webhookPath}`);
    });
  }

  public async start(): Promise<void> {
    // Set up webhooks for all bots
    await this.setupWebhooks();

    // Start Express server
    this.app.listen(this.config.port, () => {
      console.log(`Webhook server running on port ${this.config.port}`);
      console.log(`Domain: ${this.config.domain}`);
      console.log(`Available webhook endpoints:`);
      this.config.bots.forEach((_, botId) => {
        console.log(`  - ${this.config.domain}/webhook/${botId}`);
      });
    });
  }

  private async setupWebhooks(): Promise<void> {
    for (const [botId, botHandler] of this.config.bots.entries()) {
      const webhookUrl = `${this.config.domain}/webhook/${botId}`;
      await botHandler.setupWebhook(webhookUrl);
    }
  }

  public async stop(): Promise<void> {
    // Delete webhooks for all bots
    for (const botHandler of this.config.bots.values()) {
      await botHandler.deleteWebhook();
    }
  }
}

