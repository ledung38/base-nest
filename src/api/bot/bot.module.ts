import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExecutionModule } from 'src/api/execution/execution.module';
import { MarketModule } from 'src/api/market/market.module';
import { OrderModule } from 'src/api/order/order.module';
import { BotConfig } from 'src/entities/bot-config.entity';
import { BotPosition } from 'src/entities/bot-position.entity';
import { BotController } from './bot.controller';
import { BotService } from './bot.service';
import { PortfolioRebalancerService } from './portfolio-rebalancer.service';
import { SignalConsumerService } from './signal-consumer.service';
import { GridTradingWorker } from './workers/grid-trading.worker';

@Module({
  imports: [
    TypeOrmModule.forFeature([BotConfig, BotPosition]),
    OrderModule,
    MarketModule,
    ExecutionModule,
  ],
  controllers: [BotController],
  providers: [
    BotService,
    GridTradingWorker,
    SignalConsumerService,
    PortfolioRebalancerService,
  ],
  exports: [
    BotService,
    GridTradingWorker,
    SignalConsumerService,
    PortfolioRebalancerService,
  ],
})
export class BotModule {}
