import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { CultosModule } from './cultos/cultos.module';
import { FotosModule } from './fotos/fotos.module';
import { MembrosModule } from './membros/membros.module';
import { ListasPresencaModule } from './listas-presenca/listas-presenca.module';
import { resolveUploadDir } from './common/upload-dir';
import { HealthController } from './health.controller';

@Module({
  controllers: [HealthController],
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
      extra: {
        connectionLimit: 5,
        connectTimeout: 60000,
        enableKeepAlive: true,
      },
    }),
    ServeStaticModule.forRoot({
      rootPath: resolveUploadDir(),
      serveRoot: '/uploads',
    }),
    CultosModule,
    FotosModule,
    MembrosModule,
    ListasPresencaModule,
  ],
})
export class AppModule {}
