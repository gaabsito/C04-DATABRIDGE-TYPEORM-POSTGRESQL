import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDepartamentoDto } from './create-departamento.dto';
import { Departamento } from './departamento.entity';

@Injectable()
export class DepartamentosService {
  constructor(
    @InjectRepository(Departamento)
    private readonly repository: Repository<Departamento>,
  ) {}

  findAll(): Promise<Departamento[]> {
    return this.repository.find({ order: { id: 'ASC' } });
  }

  async create(dto: CreateDepartamentoDto): Promise<Departamento> {
    const nombre = typeof dto.nombre === 'string' ? dto.nombre.trim() : '';
    if (!nombre || nombre.length > 100) {
      throw new BadRequestException('El nombre debe tener entre 1 y 100 caracteres.');
    }

    return this.repository.save(this.repository.create({ nombre }));
  }
}
