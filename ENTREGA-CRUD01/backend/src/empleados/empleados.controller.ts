import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  CambiarDepartamentoDto,
  CreateEmpleadoDto,
  UpdateEmpleadoDto,
} from './empleados.dto';
import { EmpleadosService } from './empleados.service';

@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly service: EmpleadosService) {}

  @Post()
  create(@Body() dto: CreateEmpleadoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('por-departamento/:departamentoId')
  findByDepartment(
    @Param('departamentoId', ParseIntPipe) departamentoId: number,
  ) {
    return this.service.findByDepartment(departamentoId);
  }

  @Patch(':id/departamento')
  changeDepartment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CambiarDepartamentoDto,
  ) {
    return this.service.changeDepartment(id, dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmpleadoDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
