import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './todos/todos.module';
import { MessagesModule } from './messages/messages.module';
import { ComputerModule } from './computer/computer.module';
// import { CpuModule } from './cpu/cpu.module';
// import { DiskModule } from './disk/disk.module';
// import { PowerModule } from './power/power.module';

@Module({
  imports: [TodosModule, MessagesModule, ComputerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
