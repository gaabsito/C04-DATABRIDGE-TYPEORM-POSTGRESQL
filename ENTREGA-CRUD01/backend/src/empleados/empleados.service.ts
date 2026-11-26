import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Departamento } from '../departamentos/departamento.entity';
import {
  CambiarDepartamentoDto,
  CreateEmpleadoDto,
  UpdateEmpleadoDto,
} from './empleados.dto';
import { Empleado } from './empleado.entity';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleados: Repository<Empleado>,
    @InjectRepository(Departamento)
    private readonly departamentos: Repository<Departamento>,
  ) {}

  findAll(): Promise<Empleado[]> {
    return this.empleados.find({
      relations: { departamento: true },
      order: { id: 'ASC' },
    });
  }

  async create(dto: CreateEmpleadoDto): Promise<Empleado> {
    const nombre = this.validarTexto(dto.nombre, 'nombre');
    const puesto = this.validarTexto(dto.puesto, 'puesto');
    const departamentoId = this.validarId(dto.departamentoId, 'departamentoId');
    const departamento = await this.departamentos.findOneBy({ id: departamentoId });
    if (!departamento) throw new NotFoundException('Departamento no encontrado.');

    return this.empleados.save(
      this.empleados.create({ nombre, puesto, departamento }),
    );
  }

  async update(id: number, dto: UpdateEmpleadoDto): Promise<Empleado> {
    const empleado = await this.findOne(id);
    if (dto.nombre === undefined && dto.puesto === undefined) {
      throw new BadRequestException('Envía nombre y/o puesto para modificar.');
    }

    if (dto.nombre !== undefined) empleado.nombre = this.validarTexto(dto.nombre, 'nombre');
    if (dto.puesto !== undefined) empleado.puesto = this.validarTexto(dto.puesto, 'puesto');

    return this.empleados.save(empleado);
  }

  async changeDepartment(
    id: number,
    dto: CambiarDepartamentoDto,
  ): Promise<Empleado> {
    const empleado = await this.findOne(id);
    const departamentoId = this.validarId(dto.departamentoId, 'departamentoId');
    const departamento = await this.departamentos.findOneBy({ id: departamentoId });
    if (!departamento) throw new NotFoundException('Departamento no encontrado.');

    empleado.departamento = departamento;
    return this.empleados.save(empleado);
  }

  async remove(id: number): Promise<void> {
    const empleado = await this.findOne(id);
    await this.empleados.remove(empleado);
  }

  async findByDepartment(departamentoId: number): Promise<Empleado[]> {
    const id = this.validarId(departamentoId, 'departamentoId');
    const departamento = await this.departamentos.findOneBy({ id });
    if (!departamento) throw new NotFoundException('Departamento no encontrado.');

    return this.empleados
      .createQueryBuilder('empleado')
      .innerJoinAndSelect('empleado.departamento', 'departamento')
      .where('departamento.id = :departamentoId', { departamentoId: id })
      .orderBy('empleado.id', 'ASC')
      .getMany();
  }

  private async findOne(id: number): Promise<Empleado> {
    const empleado = await this.empleados.findOne({
      where: { id },
      relations: { departamento: true },
    });
    if (!empleado) throw new NotFoundException('Empleado no encontrado.');
    return empleado;
  }

  private validarTexto(valor: unknown, campo: string): string {
    if (typeof valor !== 'string') {
      throw new BadRequestException(`${campo} debe ser texto.`);
    }

    const texto = valor.trim();
    if (!texto || texto.length > 100) {
      throw new BadRequestException(`${campo} debe tener entre 1 y 100 caracteres.`);
    }
    return texto;
  }

  private validarId(valor: unknown, campo: string): number {
    if (typeof valor !== 'number' || !Number.isInteger(valor) || valor < 1) {
      throw new BadRequestException(`${campo} debe ser un entero positivo.`);
    }
    return valor;
  }
}
