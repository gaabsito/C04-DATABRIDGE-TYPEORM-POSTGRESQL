export class CreateEmpleadoDto {
  nombre: string;
  puesto: string;
  departamentoId: number;
}

export class UpdateEmpleadoDto {
  nombre?: string;
  puesto?: string;
}

export class CambiarDepartamentoDto {
  departamentoId: number;
}
