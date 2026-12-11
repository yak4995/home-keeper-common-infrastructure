# HomeKeeper common infrastructure

Shared NestJS modules, service facades, RabbitMQ gateways, Redis cache,
configuration, tracing and persistence helpers for HomeKeeper services.

Version 0.1.1 requires Node.js 24.15+ (24.x) and NestJS 12.5+ (12.x).
See [MIGRATION.md](MIGRATION.md) before updating any consuming service.

```sh
nvm install 24.22.3
nvm use 24.22.3
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm audit
```

The package publishes CommonJS JavaScript and TypeScript declarations from
`lib/`. Nest packages are peer dependencies owned by the host application.
The build clears `lib/` before compilation and excludes test files. Vitest runs
the persistence utility tests; Oxlint checks the TypeScript sources. Use
`npm run test:watch` for watch mode.

## Managed dependency connections

`services/connection-options` contains the shared connection policy. Local TCP
connections remain the default. TLS always verifies the peer certificate and
requires TLS 1.2 or newer; there is no switch to disable certificate verification.

| Setting | Meaning |
| --- | --- |
| `dbTls` | Enable TLS for PostgreSQL, default `false` |
| `cacheTls` | Enable TLS for both Keyv cache and ioredis entity locks, default `false` |
| `cacheUsername`, `cachePassword` | Optional Redis ACL username and password / access key; hostname remains in `cacheUrl` |
| `busUrl` | Full `amqp://` or `amqps://` RabbitMQ URL, including encoded credentials and vhost |
| `busTls` | Require an `amqps://` URL, default `false`; an `amqps://` URL always uses TLS |
| `<prefix>TlsCaFile` | Optional mounted PEM CA bundle; prefix is `db`, `cache`, `bus` or `smtp` |
| `<prefix>TlsServerName` | Optional expected peer name/SNI; defaults to the connection hostname |

Boolean values accept `true` and `false`, case-insensitively. Missing/empty
values use defaults; misspellings fail rather than changing transport silently.
Custom CA/name settings on a plaintext database, Redis or AMQP connection fail
validation. Redis credentials are passed as options, not embedded in a URL.

`getPostgresDriverOptions()` is used by runtime ORM factories and CLI migration
configs. It sets `driverOptions.ssl` directly for MikroORM **7** / pg; the older
Knex `driverOptions.connection.ssl` shape does not apply to this version.

`getRabbitMqConnectionOptions()` is used by RPC clients and RMQ consumers.
Nest's `socketOptions.connectionOptions` carries certificate settings to
amqp-connection-manager/amqplib. This remains the RabbitMQ transport, not an
Azure Service Bus adapter.

The Redis adapters currently use a single endpoint. Select a managed service's
compatible non-cluster/proxy endpoint and verify its supported commands and ACLs
(`SCAN`, Lua, expiry, transactions as used by Keyv/redis-semaphore). Native OSS
Cluster/Sentinel discovery and automatic Entra token refresh are not implemented.
Use password/access-key authentication supported by the selected service.

## Working on this library without publishing

New helpers require the new library build in each consumer. For this multi-repo
workspace, run from the HomeKeeper root:

```sh
node homekeeper-infrastructure/scripts/use-local-common.cjs
```

This builds common and copies only `lib/` into installed consumer dependencies.
It changes neither package metadata nor lockfiles and never publishes to a
registry. `npm ci` restores the currently pinned registry version and removes
this local snapshot.

Before clean CI/Docker builds or any deployment of these changes, publish a new
common-infrastructure version and update each consumer's package/lockfile to that
release. Existing lockfiles still pin the previously published version. Publishing
and release changes are deliberately separate from this uncommitted source work.
