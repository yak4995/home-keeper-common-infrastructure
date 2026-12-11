import {
  ClientProvider,
  ClientsModuleAsyncOptions,
  Transport,
} from '@nestjs/microservices';

import { EnvConfigService } from '../services/env-config.service';
import { getRabbitMqConnectionOptions } from '../services/connection-options';

export const busConfigOptions: ClientsModuleAsyncOptions = [
  { token: 'NOTIFICATION', queueName: 'homekeeper-notification-service' },
  { token: 'SYSTEM_MANAGEMENT', queueName: 'homekeeper-system-mgmt-service' },
  { token: 'USERS', queueName: 'homekeeper-users-sevice' },
  { token: 'HOUSEHOLDS', queueName: 'homekeeper-household-service' },
  { token: 'ACCOUNTS', queueName: 'homekeeper-accounts-service' },
  {
    token: 'TRANSACTION_CATEGORIES',
    queueName: 'homekeeper-tx-categories-service',
  },
  {
    token: 'COUNTER_PARTIES',
    queueName: 'homekeeper-counter-parties-service',
  },
  {
    token: 'BUDGETS',
    queueName: 'homekeeper-budgets-service',
  },
  {
    token: 'INTEGRATION',
    queueName: 'homekeeper-integration-service',
  },
  {
    token: 'TRANSACTIONS',
    queueName: 'homekeeper-transactions-service',
  },
  {
    token: 'REPORTS',
    queueName: 'homekeeper-reports-service',
  },
].map(({ token: name, queueName: queue }) => ({
  name,
  useFactory: async (config: EnvConfigService): Promise<ClientProvider> => ({
    transport: Transport.RMQ,
    options: {
      ...getRabbitMqConnectionOptions(
        String(await config.getConfigValue('busUrl')),
      ),
      queue,
      prefetchCount: 1,
      isGlobalPrefetchCount: false,
      noAck: true,
      queueOptions: {
        durable: true,
      },
    },
  }),
  inject: [EnvConfigService],
}));
