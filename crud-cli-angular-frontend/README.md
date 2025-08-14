# CrudCliJavacFrontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.{}



## Commands from angular

**ng generate component nombre-del-componente** This command will create one component


Esto creará la carpeta `user` con:

* `user.component.ts` (lógica del componente)
* `user.component.html` (vista)
* `user.component.scss` o `.css` (estilos)
* `user.component.spec.ts` (archivo de pruebas)

### **`user.component.ts`**

Es la **lógica** del componente.

* Contiene la clase TypeScript que define las propiedades y métodos que el HTML usará.
* Aquí también defines el selector del componente, la plantilla y los estilos.

### **`user.component.html`**

Es la **vista** del componente, escrita en HTML (puede incluir Angular templates como `*ngIf`, `*ngFor`, `{{ }}`, etc.).


### **`user.component.scss`** (o `.css`)

Es donde van los **estilos** exclusivos para este componente. Angular aplica un **encapsulamiento** automático, así que estos estilos no afectan a otros componentes.




### **`user.component.spec.ts`**

Es un **archivo de pruebas unitarias** (testing) usando  **Jasmine + Karma** .

* Se usa para validar que el componente funcione correctamente.
* Si no vas a hacer pruebas, este archivo no es obligatorio, pero Angular lo crea por defecto.

| `ng generate component nombre` | `ng g c nombre` | Crea un nuevo**componente** |
| -------------------------------- | ----------------- | --------------------------------- |

| `ng generate service nombre` | `ng g s nombre` | Crea un**servicio**(lógica reutilizable, conexión API, etc.) |
| ------------------------------ | ----------------- | -------------------------------------------------------------------- |

| `ng generate module nombre` | `ng g m nombre` | Crea un**módulo**(organización del proyecto) |
| ----------------------------- | ----------------- | ---------------------------------------------------- |

| `ng generate class nombre` | `ng g cl nombre` | Crea una**clase**TypeScript |
| ---------------------------- | ------------------ | --------------------------------- |

| `ng generate interface nombre` | `ng g i nombre` | Crea una**interfaz**TypeScript |
| -------------------------------- | ----------------- | ------------------------------------ |

| `ng generate directive nombre` | `ng g d nombre` | Crea una**directiva**personalizada |
| -------------------------------- | ----------------- | ---------------------------------------- |

| `ng generate pipe nombre` | `ng g p nombre` | Crea un**pipe**(transformador de datos)<br /> |
| --------------------------- | ----------------- | --------------------------------------------------- |


| `ng serve` | Arranca el servidor de desarrollo y abre el navegador |
| ------------ | ----------------------------------------------------- |

| `ng serve --open` | Igual que arriba, pero abre el navegador automáticamente |
| ------------------- | --------------------------------------------------------- |

| `ng build` | Compila la app para producción en `/dist` |
| ------------ | -------------------------------------------- |

| `ng build --watch` | Compila continuamente al detectar cambios |
| -------------------- | ----------------------------------------- |

| `ng build --prod` | Compila optimizado para producción |
| ------------------- | ----------------------------------- |
