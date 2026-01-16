import { Telegraf, Context, Markup } from 'telegraf';
import { BotConfig } from '../types/config';
import { buildWelcomeMessage } from '../utils/messageBuilder';
import * as fs from 'fs';
import * as path from 'path';

export class BotHandler {
  private bot: Telegraf;
  private config: BotConfig;

  constructor(token: string, config: BotConfig) {
    this.bot = new Telegraf(token);
    this.config = config;

    // Debug middleware to log every incoming update for this bot
    this.bot.use(async (ctx, next) => {
      try {
        const user = ctx.from?.username || ctx.from?.first_name || 'unknown';
        console.log(
          `[${this.config.name}] Incoming update from ${user}:`,
          JSON.stringify(ctx.update)
        );
      } catch {
        // ignore logging errors
      }
      return next();
    });

    this.setupHandlers();
  }

  private setupHandlers(): void {
    // Start command handler
    this.bot.command('start', async (ctx: Context) => {
      await this.handleStart(ctx);
    });

    // Help command handler
    this.bot.command('help', async (ctx: Context) => {
      await this.handleStart(ctx);
    });
  }

  private async handleStart(ctx: Context): Promise<void> {
    try {
      console.log(`[${this.config.name}] /start (or /help) command received`);

      const username = ctx.from?.first_name || ctx.from?.username || 'there';
      const message = buildWelcomeMessage(this.config, username);

      // Build inline keyboard buttons (one button per line)
      const keyboard = Markup.inlineKeyboard(
        this.config.buttons.map(button => 
          [Markup.button.url(button.text, button.url)]
        )
      );

      // Check if we have media to send
      if (this.config.media) {
        // Send media first, then message with buttons
        if (this.config.media.image) {
          const imagePath = path.resolve(process.cwd(), this.config.media.image);
          if (fs.existsSync(imagePath)) {
            await ctx.replyWithPhoto(
              { source: imagePath },
              {
                caption: message,
                ...keyboard,
                parse_mode: 'HTML'
              }
            );
            return;
          }
        }

        if (this.config.media.video) {
          const videoPath = path.resolve(process.cwd(), this.config.media.video);
          if (fs.existsSync(videoPath)) {
            await ctx.replyWithVideo(
              { source: videoPath },
              {
                caption: message,
                ...keyboard,
                parse_mode: 'HTML'
              }
            );
            return;
          }
        }
      }

      // Send text message with buttons if no media
      await ctx.reply(message, {
        ...keyboard,
        parse_mode: 'HTML'
      });
    } catch (error) {
      console.error('Error handling start command:', error);
      await ctx.reply('Sorry, an error occurred. Please try again later.');
    }
  }

  /**
   * Launch bot in polling mode
   */
  public launch(): void {
    this.bot.launch();
    console.log(`Bot ${this.config.name} is running in polling mode...`);

    // Graceful stop
    process.once('SIGINT', () => this.bot.stop('SIGINT'));
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
  }

  /**
   * Set up webhook for the bot
   */
  public async setupWebhook(webhookUrl: string): Promise<void> {
    await this.bot.telegram.setWebhook(webhookUrl);
    console.log(`Webhook set for bot ${this.config.name}: ${webhookUrl}`);
  }

  /**
   * Get webhook info
   */
  public async getWebhookInfo(): Promise<any> {
    return await this.bot.telegram.getWebhookInfo();
  }

  /**
   * Delete webhook
   */
  public async deleteWebhook(): Promise<void> {
    await this.bot.telegram.deleteWebhook();
    console.log(`Webhook deleted for bot ${this.config.name}`);
  }

  /**
   * Get the Telegraf instance for webhook handling
   */
  public getBot(): Telegraf {
    return this.bot;
  }

  /**
   * Stop the bot
   */
  public stop(): void {
    this.bot.stop();
  }
}

