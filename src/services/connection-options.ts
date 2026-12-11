import { readFileSync } from 'node:fs';
import type { ConnectionOptions } from 'node:tls';

/**
 * Read a boolean setting without treating the string "false" as true.
 * @param name The environment key.
 * @param fallback The value used when the setting is absent.
 */
export function readBooleanSetting(name: string, fallback = false): boolean {
  const value = process.env[name];

  // Existing local environments do not need extra settings.
  if (value === undefined || value === '') {
    return fallback;
  }

  // Accept explicit boolean strings only, including common env-file casing.
  if (value.toLowerCase() === 'true') {
    return true;
  }

  // Explicit false must remain disabled instead of becoming a truthy string.
  if (value.toLowerCase() === 'false') {
    return false;
  }

  throw new Error(`${name} must be true or false`);
}

/**
 * Build verified TLS options using the system trust store or a mounted CA bundle.
 * @param prefix The service prefix: db, cache, bus or smtp.
 * @param defaultServerName The expected peer name when no override is set.
 */
export function getVerifiedTlsOptions(
  prefix: string,
  defaultServerName?: string,
): ConnectionOptions {
  const caFile = process.env[`${prefix}TlsCaFile`];
  const servername = process.env[`${prefix}TlsServerName`] || defaultServerName;
  const options: ConnectionOptions = {
    rejectUnauthorized: true,
    minVersion: 'TLSv1.2',
  };

  // An explicit server name also enables SNI when connecting through a private endpoint.
  if (servername) {
    options.servername = servername;
  }

  // Custom trust must be provided as a readable mounted PEM bundle.
  if (caFile) {
    try {
      options.ca = readFileSync(caFile, 'utf8');
    } catch {
      throw new Error(`Cannot read ${prefix}TlsCaFile`);
    }
  }

  return options;
}

/** Configure MikroORM 7's underlying pg pool for local TCP or verified TLS. */
export function getPostgresDriverOptions() {
  const enabled = readBooleanSetting('dbTls');

  // TLS-specific settings must not be silently ignored on a plaintext connection.
  if (!enabled && (process.env.dbTlsCaFile || process.env.dbTlsServerName)) {
    throw new Error(
      'dbTls must be true when database TLS settings are supplied',
    );
  }

  return {
    // MikroORM 7 forwards driverOptions directly to pg, without a connection wrapper.
    ssl: enabled ? getVerifiedTlsOptions('db', process.env.dbHost) : false,
  };
}

/** Use the same Redis endpoint, credentials and TLS settings for cache and entity locks. */
export function getRedisConnectionOptions() {
  const host = process.env.cacheUrl;
  const port = Number(process.env.cachePort);
  const username = process.env.cacheUsername || undefined;
  const password = process.env.cachePassword || undefined;
  const enabled = readBooleanSetting('cacheTls');

  // cacheUrl remains a hostname; credentials never become part of a logged URL.
  if (
    !host ||
    host.includes('://') ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(
      'cacheUrl must be a hostname and cachePort must be a valid port',
    );
  }

  // A named ACL user requires its password instead of falling back to anonymous access.
  if (username && !password) {
    throw new Error('cachePassword is required when cacheUsername is set');
  }

  // TLS-specific Redis settings require an encrypted connection.
  if (
    !enabled &&
    (process.env.cacheTlsCaFile || process.env.cacheTlsServerName)
  ) {
    throw new Error(
      'cacheTls must be true when Redis TLS settings are supplied',
    );
  }

  return {
    host,
    port,
    username,
    password,
    // Both clients use the same verified TLS policy.
    tls: enabled ? getVerifiedTlsOptions('cache', host) : undefined,
  };
}

/** Validate an AMQP endpoint and apply TLS to both RPC clients and consumers. */
export function getRabbitMqConnectionOptions(brokerUrl: string) {
  let parsed: URL;

  try {
    parsed = new URL(brokerUrl);
  } catch {
    // Do not include the URL because it can contain broker credentials.
    throw new Error('busUrl must be a valid amqp or amqps URL');
  }

  // Other transports and hostless URLs must never fall back to a local broker.
  if (
    !parsed.hostname ||
    parsed.hash ||
    !['amqp:', 'amqps:'].includes(parsed.protocol)
  ) {
    throw new Error(
      'busUrl must use amqp or amqps with a compatible RabbitMQ broker',
    );
  }

  const encrypted = parsed.protocol === 'amqps:';
  const required = readBooleanSetting('busTls');

  // Cloud configurations can require TLS and reject an accidental plaintext endpoint.
  if (
    !encrypted &&
    (required || process.env.busTlsCaFile || process.env.busTlsServerName)
  ) {
    throw new Error(
      'busUrl must use amqps when broker TLS settings are supplied',
    );
  }

  return {
    urls: [brokerUrl],
    socketOptions: {
      // Nest passes this nested object to amqp-connection-manager and amqplib.
      connectionOptions: encrypted
        ? getVerifiedTlsOptions('bus', parsed.hostname)
        : {},
    },
  };
}
