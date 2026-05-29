import { Mascota } from './Mascota';
import { Perro } from './Perro';
import { Gato } from './Gato';

const miPerro = new Perro('Rocky', 3, 'Labrador');
const miGato = new Gato('Luna', 2, 'negro');
const miMascota = new Mascota('Toby', 5);

console.log('--- Instancia de la subclase Perro ---');
console.log(miPerro.presentarse());
console.log(miPerro.ladrar());

console.log('\n--- Instancia de la subclase Gato ---');
console.log(miGato.presentarse());
console.log(miGato.maullar());

console.log('\n--- Instancia de la superclase Mascota ---');
console.log(miMascota.presentarse());
