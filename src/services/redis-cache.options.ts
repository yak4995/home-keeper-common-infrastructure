import type { CacheModuleOptions } from '@nestjs/cache-manager';
import { EnvConfigService } from './env-config.service';
import { getRedisConnectionOptions } from './connection-options';

/** All HomeKeeper services share one namespace for cross-service invalidation. */
export async function createRedisCacheOptions(
  config: EnvConfigService,
): Promise<CacheModuleOptions> {
  const connection = getRedisConnectionOptions();
  // cache-manager-redis-store used seconds; cache-manager/Keyv use milliseconds.
  const ttlSeconds = Number(await config.getConfigValue('cacheTTL'));

  if (!Number.isFinite(ttlSeconds) || ttlSeconds < 0) {
    throw new Error('cacheTTL must be a non-negative number of seconds');
  }

  const { createKeyv } = await import('@keyv/redis');

  // Keyv and ioredis use different TLS option shapes for the same connection.
  const socket = connection.tls
    ? {
        host: connection.host,
        port: connection.port,
        tls: true as const,
        ...connection.tls,
      }
    : { host: connection.host, port: connection.port };
  const store = createKeyv(
    {
      socket,
      username: connection.username,
      password: connection.password,
    },
    {
      namespace: 'homekeeper',
      throwOnConnectError: true,
      throwOnErrors: true,
    },
  );

  return { stores: [store], ttl: ttlSeconds * 1000 };
}
