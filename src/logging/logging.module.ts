import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isDevelopment = configService.get<string>('nodeEnv') === 'development';

        return {
          pinoHttp: {
            level: isDevelopment ? 'debug' : 'info',
            transport: isDevelopment
              ? {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    translateTime: 'HH:MM:ss Z',
                    ignore: 'pid,hostname',
                    singleLine: false,
                  },
                }
              : undefined,
            customProps: () => ({
              context: 'HTTP',
            }),
            serializers: {
              req(req) {
                return {
                  id: req.id,
                  method: req.method,
                  url: req.url,
                  query: req.query,
                  params: req.params,
                  headers: {
                    host: req.headers.host,
                    'user-agent': req.headers['user-agent'],
                    'content-type': req.headers['content-type'],
                  },
                };
              },
              res(res) {
                return {
                  statusCode: res.statusCode,
                };
              },
            },
            autoLogging: {
              ignore: (req) => req.url === '/health' || req.url === '/metrics',
            },
            customLogLevel: (req, res, err) => {
              if (res.statusCode >= 500 || err) {
                return 'error';
              } else if (res.statusCode >= 400) {
                return 'warn';
              } else if (res.statusCode >= 300) {
                return 'info';
              }
              return 'debug';
            },
          },
        };
      },
    }),
  ],
})
export class LoggingModule {}
