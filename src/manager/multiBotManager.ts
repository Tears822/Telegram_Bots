import { BotHandler } from '../bot/handler';
import { loadBotConfig } from '../utils/configLoader';
import { loadBotsConfig } from '../utils/botsConfigLoader';
import { BotInstance } from '../types/botInstance';

export class MultiBotManager {
  private bots: Map<string, BotHandler> = new Map();

  /**
   * Load and initialize all bots from configuration
   */
  public async loadBots(botsConfigPath: string): Promise<void> {
    const botsConfig = loadBotsConfig(botsConfigPath);

    for (const botInstance of botsConfig.bots) {
      await this.loadBot(botInstance);
    }

    console.log(`Loaded ${this.bots.size} bot(s)`);
  }

  /**
   * Load a single bot instance
   */
  private async loadBot(botInstance: BotInstance): Promise<void> {
    try {
      const config = loadBotConfig(botInstance.configPath);
      const botHandler = new BotHandler(botInstance.token, config);
      
      this.bots.set(botInstance.id, botHandler);
      console.log(`Loaded bot: ${botInstance.id} (${config.name})`);
    } catch (error) {
      console.error(`Failed to load bot ${botInstance.id}:`, error);
      throw error;
    }
  }

  /**
   * Get a bot handler by ID
   */
  public getBot(botId: string): BotHandler | undefined {
    return this.bots.get(botId);
  }

  /**
   * Get all bot handlers
   */
  public getAllBots(): Map<string, BotHandler> {
    return this.bots;
  }

  /**
   * Launch all bots in polling mode
   */
  public launchAll(): void {
    this.bots.forEach((botHandler, botId) => {
      botHandler.launch();
    });
  }

  /**
   * Stop all bots
   */
  public stopAll(): void {
    this.bots.forEach((botHandler) => {
      botHandler.stop();
    });
  }
}

