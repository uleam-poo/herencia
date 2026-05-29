import { Mascota } from './Mascota';

export class Gato extends Mascota {
  colorPelaje: string;

  constructor(nombre: string, edad: number, colorPelaje: string) {
    super(nombre, edad);
    this.colorPelaje = colorPelaje;
  }

  maullar(): string {
    return `${this.nombre} dice: ¡Miau!`;
  }

  presentarse(): string {
    return `${super.presentarse()} Mi pelaje es ${this.colorPelaje}.`;
  }
}
