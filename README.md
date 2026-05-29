# POO en TypeScript — Etapa 1: Herencia

Proyecto educativo de consola que demuestra **Programación Orientada a Objetos (POO)** usando **herencia** entre clases en TypeScript. La aplicación se ejecuta con `ts-node` y no genera archivos `.js` en el disco gracias a la configuración de TypeScript.

---

## Tabla de contenidos

1. [Requisitos previos](#requisitos-previos)
2. [Estructura del proyecto](#estructura-del-proyecto)
3. [Instalación y ejecución](#instalación-y-ejecución)
4. [¿Qué es la Programación Orientada a Objetos?](#qué-es-la-programación-orientada-a-objetos)
5. [¿Qué es una clase?](#qué-es-una-clase)
6. [¿Qué es una instancia?](#qué-es-una-instancia)
7. [El constructor: propósito y funcionamiento](#el-constructor-propósito-y-funcionamiento)
8. [Propiedades y métodos](#propiedades-y-métodos)
9. [¿Por qué separar las clases en archivos distintos?](#por-qué-separar-las-clases-en-archivos-distintos)
10. [El archivo tsconfig.json](#el-archivo-tsconfigjson)
11. [Herencia: superclase y subclases](#herencia-superclase-y-subclases)
12. [Recorrido del código paso a paso](#recorrido-del-código-paso-a-paso)
13. [Salida esperada en consola](#salida-esperada-en-consola)
14. [Conceptos clave para recordar](#conceptos-clave-para-recordar)

---

## Requisitos previos

Antes de ejecutar este proyecto, necesitas tener instalado en tu computadora:

- **Node.js** (versión 18 o superior recomendada): entorno que permite ejecutar JavaScript/TypeScript fuera del navegador.
- **npm**: gestor de paquetes que viene incluido con Node.js.

Para verificar que los tienes instalados, abre una terminal y ejecuta:

```bash
node --version
npm --version
```

Si ambos comandos muestran un número de versión, estás listo para continuar.

---

## Estructura del proyecto

```
3herencia/
├── Mascota.ts      ← Superclase (clase padre)
├── Perro.ts        ← Subclase (clase hija)
├── Gato.ts         ← Subclase (clase hija)
├── index.ts        ← Archivo principal (punto de entrada)
├── tsconfig.json   ← Configuración del compilador TypeScript
├── package.json    ← Dependencias y scripts del proyecto
└── README.md       ← Esta documentación
```

---

## Instalación y ejecución

### Paso 1: Instalar dependencias

Desde la carpeta del proyecto, ejecuta:

```bash
npm install
```

Esto descargará `typescript`, `ts-node` y `@types/node`, necesarios para compilar y ejecutar TypeScript directamente.

### Paso 2: Ejecutar la aplicación

```bash
npx ts-node index.ts
```

O, usando el script definido en `package.json`:

```bash
npm start
```

---

## ¿Qué es la Programación Orientada a Objetos?

La **Programación Orientada a Objetos (POO)** es un paradigma de programación que organiza el código en torno a **objetos**. Un objeto combina:

- **Datos** (propiedades): información que describe al objeto.
- **Comportamiento** (métodos): acciones que el objeto puede realizar.

En lugar de escribir funciones sueltas que operan sobre datos sueltos, la POO agrupa datos y comportamiento dentro de **clases**, que actúan como plantillas para crear objetos.

**Ejemplo del mundo real:** piensa en un "perro". Tiene nombre, edad y raza (datos), y puede ladrar o presentarse (comportamiento). En POO, modelamos esto con una clase `Perro`.

---

## ¿Qué es una clase?

Una **clase** es una **plantilla** o **molde** que define cómo serán los objetos de un tipo determinado. Especifica:

1. Qué **propiedades** (datos) tendrán esos objetos.
2. Qué **métodos** (acciones) podrán ejecutar.
3. Cómo se **inicializan** esos objetos (mediante el constructor).

En TypeScript, una clase se declara con la palabra clave `class`:

```typescript
export class Mascota {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(): string {
    return `Soy ${this.nombre} y tengo ${this.edad} años.`;
  }
}
```

### Elementos de la clase `Mascota`

| Elemento | Nombre | Descripción |
|----------|--------|-------------|
| Palabra clave | `class` | Indica que estamos definiendo una clase |
| Nombre | `Mascota` | Identificador en PascalCase (primera letra de cada palabra en mayúscula) |
| Propiedades | `nombre`, `edad` | Datos que tendrá cada mascota |
| Constructor | `constructor(...)` | Método especial que se ejecuta al crear un objeto |
| Método | `presentarse()` | Acción que devuelve un texto descriptivo |
| Exportación | `export` | Permite usar la clase desde otros archivos |

---

## ¿Qué es una instancia?

Una **instancia** (también llamada **objeto**) es un **ejemplar concreto** creado a partir de una clase. La clase es el molde; la instancia es el objeto real fabricado con ese molde.

```typescript
const miPerro = new Perro('Rocky', 3, 'Labrador');
//    ↑           ↑
//  variable    palabra clave `new` + nombre de la clase
```

- `miPerro` es una **variable** que almacena la referencia al objeto.
- `new Perro(...)` **crea** una nueva instancia de la clase `Perro`.
- Los valores `'Rocky'`, `3` y `'Labrador'` se pasan al **constructor** para inicializar las propiedades.

**Analogía:** la clase `Perro` es el plano arquitectónico de una casa. `miPerro` es una casa real construida siguiendo ese plano, con su propio nombre, edad y raza.

Cada instancia es **independiente**: si creas dos perros, cada uno tiene sus propios valores de `nombre`, `edad` y `raza`.

---

## El constructor: propósito y funcionamiento

El **constructor** es un método especial que se ejecuta **automáticamente** cada vez que se crea una instancia con `new`. Su propósito es **inicializar** el estado del objeto, es decir, asignar valores iniciales a las propiedades.

```typescript
constructor(nombre: string, edad: number) {
  this.nombre = nombre;
  this.edad = edad;
}
```

### Desglose línea por línea

1. **`constructor`**: palabra reservada que define el constructor. No lleva tipo de retorno.
2. **`(nombre: string, edad: number)`**: parámetros que recibe al crear el objeto.
3. **`this`**: referencia al objeto que se está creando en ese momento.
4. **`this.nombre = nombre`**: asigna el valor del parámetro `nombre` a la propiedad `nombre` del objeto.

Sin constructor, las propiedades quedarían sin valor definido. El constructor garantiza que cada instancia nazca con un estado válido.

### Constructor heredado

Cuando una subclase extiende una superclase, **hereda** el constructor de la superclase, pero normalmente la subclase define su **propio** constructor para inicializar propiedades adicionales. En ese caso, debe llamar a `super(...)` **antes** de usar `this`:

```typescript
constructor(nombre: string, edad: number, raza: string) {
  super(nombre, edad);  // Ejecuta el constructor de Mascota
  this.raza = raza;     // Inicializa la propiedad propia de Perro
}
```

- **`super(nombre, edad)`**: invoca el constructor de la clase padre (`Mascota`), inicializando `nombre` y `edad`.
- **`this.raza = raza`**: inicializa la propiedad exclusiva de `Perro`.

---

## Propiedades y métodos

### Propiedades

Las **propiedades** son variables que pertenecen a cada instancia. Describen el **estado** del objeto.

```typescript
nombre: string;   // propiedad heredada por Perro y Gato
edad: number;      // propiedad heredada por Perro y Gato
raza: string;      // propiedad exclusiva de Perro
```

### Métodos

Los **métodos** son funciones definidas dentro de una clase. Describen el **comportamiento** del objeto.

```typescript
presentarse(): string {
  return `Soy ${this.nombre} y tengo ${this.edad} años.`;
}
```

- El nombre del método usa **camelCase** (primera palabra en minúscula).
- `: string` indica que el método devuelve un texto.
- `this.nombre` accede a la propiedad `nombre` de la instancia actual.

### Métodos heredados

Las subclases **heredan** todos los métodos públicos de la superclase. Por ejemplo, `Perro` hereda `presentarse()` de `Mascota`, pero puede **sobrescribirlo** (override) para personalizar su comportamiento:

```typescript
presentarse(): string {
  return `${super.presentarse()} Soy un perro de raza ${this.raza}.`;
}
```

- **`super.presentarse()`**: llama al método `presentarse()` de la clase padre y reutiliza su resultado.
- Luego agrega información propia de `Perro`.

---

## ¿Por qué separar las clases en archivos distintos?

En este proyecto, cada clase vive en su propio archivo:

| Archivo | Clase |
|---------|-------|
| `Mascota.ts` | `Mascota` |
| `Perro.ts` | `Perro` |
| `Gato.ts` | `Gato` |

### Ventajas de esta organización

1. **Claridad**: cada archivo tiene una responsabilidad única. Es fácil encontrar dónde está definida cada clase.
2. **Mantenimiento**: modificar `Perro` no obliga a tocar `Gato` ni `Mascota`.
3. **Reutilización**: puedes importar solo las clases que necesites en otros proyectos.
4. **Escalabilidad**: a medida que el proyecto crece, un archivo por clase evita archivos gigantes e ilegibles.
5. **Convención**: en TypeScript y JavaScript moderno, es estándar usar **PascalCase** tanto para el nombre del archivo como para el nombre de la clase (`Perro.ts` → `class Perro`).

### Cómo se conectan los archivos

Cada clase se **exporta** con `export class ...` y se **importa** donde se necesite:

```typescript
// En Perro.ts
import { Mascota } from './Mascota';

// En index.ts
import { Perro } from './Perro';
import { Gato } from './Gato';
```

La ruta `'./Mascota'` significa "buscar el archivo `Mascota.ts` en la misma carpeta".

---

## El archivo tsconfig.json

El archivo `tsconfig.json` le indica al compilador de TypeScript **cómo** debe procesar el código. Es el archivo de configuración central del proyecto.

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true
  },
  "include": ["*.ts"],
  "exclude": ["node_modules"]
}
```

### Propiedades explicadas

| Propiedad | Valor | Significado |
|-----------|-------|-------------|
| `target` | `"ES2020"` | Versión de JavaScript a la que se orienta la compilación |
| `module` | `"commonjs"` | Sistema de módulos compatible con Node.js |
| `moduleResolution` | `"node"` | Estrategia para resolver rutas de importación |
| `strict` | `true` | Activa comprobaciones estrictas de tipos (más seguridad) |
| `esModuleInterop` | `true` | Mejora la compatibilidad entre módulos CommonJS y ES |
| `skipLibCheck` | `true` | Omite la verificación de tipos en archivos de librerías |
| `forceConsistentCasingInFileNames` | `true` | Exige que mayúsculas/minúsculas en imports coincidan con el archivo |
| **`noEmit`** | **`true`** | **No genera archivos `.js` en disco** |

### ¿Por qué `noEmit: true`?

Con `"noEmit": true`, TypeScript **solo verifica tipos** pero **no escribe** archivos JavaScript en tu carpeta de trabajo. Esto es ideal cuando usas `ts-node`, que compila y ejecuta el código **en memoria** sin necesidad de archivos `.js` intermedios.

Así mantienes tu espacio de trabajo limpio: solo archivos `.ts` fuente, sin `.js` generados.

### `include` y `exclude`

- **`"include": ["*.ts"]`**: procesa todos los archivos `.ts` en la raíz del proyecto.
- **`"exclude": ["node_modules"]`**: ignora la carpeta de dependencias instaladas por npm.

---

## Herencia: superclase y subclases

La **herencia** es uno de los pilares de la POO. Permite que una clase (**subclase** o **clase hija**) obtenga automáticamente las propiedades y métodos de otra clase (**superclase** o **clase padre**).

### Jerarquía de este proyecto

```
        Mascota          ← Superclase (clase padre)
       /       \
    Perro      Gato       ← Subclases (clases hijas)
```

### Declarar herencia en TypeScript

Se usa la palabra clave `extends`:

```typescript
export class Perro extends Mascota {
  // Perro hereda nombre, edad y presentarse() de Mascota
}
```

```typescript
export class Gato extends Mascota {
  // Gato hereda nombre, edad y presentarse() de Mascota
}
```

### ¿Qué hereda una subclase?

| Elemento | ¿Se hereda? | Ejemplo en este proyecto |
|----------|-------------|--------------------------|
| Propiedades | Sí | `nombre`, `edad` (de `Mascota` a `Perro` y `Gato`) |
| Métodos | Sí | `presentarse()` (puede sobrescribirse) |
| Constructor | Parcialmente | Debe llamar a `super()` para reutilizar la lógica del padre |
| Propiedades propias | No (las define la subclase) | `raza` en `Perro`, `colorPelaje` en `Gato` |
| Métodos propios | No (los define la subclase) | `ladrar()` en `Perro`, `maullar()` en `Gato` |

### Palabras clave importantes en herencia

| Palabra clave | Uso |
|---------------|-----|
| `extends` | Declara que una clase hereda de otra |
| `super()` | Llama al constructor de la clase padre |
| `super.metodo()` | Invoca un método de la clase padre desde la subclase |

### Relación "es un"

La herencia modela relaciones del tipo **"X es un Y"**:

- Un `Perro` **es una** `Mascota`.
- Un `Gato` **es una** `Mascota`.

Por eso tiene sentido que `Perro` y `Gato` compartan propiedades comunes (`nombre`, `edad`) definidas en `Mascota`, y agreguen características propias (`raza`, `colorPelaje`).

---

## Recorrido del código paso a paso

### 1. Superclase `Mascota` (`Mascota.ts`)

Define lo común a cualquier mascota: nombre, edad y un método para presentarse.

```typescript
export class Mascota {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(): string {
    return `Soy ${this.nombre} y tengo ${this.edad} años.`;
  }
}
```

### 2. Subclase `Perro` (`Perro.ts`)

Extiende `Mascota`, agrega la propiedad `raza`, sobrescribe `presentarse()` y define `ladrar()`.

```typescript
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
```

### 3. Subclase `Gato` (`Gato.ts`)

Extiende `Mascota`, agrega `colorPelaje`, sobrescribe `presentarse()` y define `maullar()`.

```typescript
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
```

### 4. Archivo principal `index.ts`

Importa las clases, crea instancias y muestra resultados en consola.

```typescript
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
```

**Observa que:**

- `miPerro` y `miGato` son instancias de **subclases**; usan propiedades y métodos heredados y propios.
- `miMascota` es una instancia directa de la **superclase** `Mascota`.
- Las variables usan **camelCase** (`miPerro`, `miGato`, `miMascota`), convención estándar para variables en TypeScript.

---

## Salida esperada en consola

Al ejecutar `npx ts-node index.ts`, deberías ver:

```
--- Instancia de la subclase Perro ---
Soy Rocky y tengo 3 años. Soy un perro de raza Labrador.
Rocky dice: ¡Guau guau!

--- Instancia de la subclase Gato ---
Soy Luna y tengo 2 años. Mi pelaje es negro.
Luna dice: ¡Miau!

--- Instancia de la superclase Mascota ---
Soy Toby y tengo 5 años.
```

---

## Conceptos clave para recordar

| Concepto | Definición breve |
|----------|------------------|
| **Clase** | Plantilla que define propiedades y métodos |
| **Instancia** | Objeto concreto creado con `new NombreClase()` |
| **Constructor** | Método que inicializa el objeto al crearlo |
| **Propiedad** | Dato del objeto (estado) |
| **Método** | Acción del objeto (comportamiento) |
| **Herencia** | Mecanismo para reutilizar código de una clase padre |
| **Superclase** | Clase de la que se hereda (ej. `Mascota`) |
| **Subclase** | Clase que hereda de otra (ej. `Perro`, `Gato`) |
| **`extends`** | Palabra clave para declarar herencia |
| **`super()`** | Llamada al constructor de la clase padre |
| **`export` / `import`** | Exportar e importar clases entre archivos |
| **`noEmit: true`** | Evita generar archivos `.js` al compilar |

---

## Próximos pasos

En las siguientes etapas de esta serie sobre POO exploraremos otros conceptos como encapsulamiento, polimorfismo, clases abstractas e interfaces.
