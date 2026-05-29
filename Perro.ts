import { Mascota } from './Mascota';

export class Perro extends Mascota {
  raza: string;

  constructor(nombre: string, edad: number, raza: string) {
    super(nombre, edad);
    this.raza = raza;
  }

  ladrar(): string {
    return `${this.nombre} dice: ¡Guau guau!`;
  }

  presentarse(): string {
    return `${super.presentarse()} Soy un perro de raza ${this.raza}.`;
  }
}
