
# Proyecto De colas en TypeScript

## Como crear un proyecto de TypeScript

**Instalacion**
Para crear un proyecto de Typescript lo primero que toca hacer es instalar las
herramientas necesarias para que el compilado y demas funcione, por lo que, en
primer lugar toca descargar Node.js desde la siguiente página [https://nodejs.org/]
si se puede la version LTS que es la mas estable marcando el "add to PATH"
durante la instalación.

**Creación del proyecto**
Despues de que se haya instalado debes abrir la consola "cmd" y con ello mirar
si la instalación salio correctament escribiendo los comandos npm -v y node -v
por consiguiente crean una carpeta la cual va a contener el proyecto y desde el
cmd se trasladan a ella copiando su ruta de acceso con el comando cd, estando
allí debes inicializar el proyecto npm con el comando npm init -y lo que creara
archivo llamado "package.json". En el siguiente paso se instala el TypeScript
en el proyecto con el comando npm install typescript ts-node @types/node --save-dev
que añade 21 paquetes de dependencias en la carpeta "node_modules" tambien con
un archivo aparte llamado package-lock.json y como ultimo toca inicializar la
configuración con elcomando npx tsc --init el cual creara el archivo tsconfig.json

**Creación de las clases**
Lo primero que se debe hacer es crear la carpeta la cual contendra el codigo
fuente de nuestro proyecto "src" creamos la clases .ts y codificamos con su semantica

Como ultimo paso tenemos que abrir nuevamente el cmd en tal caso de haberlo cerrado
y con el comando npx ts-node src/index.ts ejecutamos nuestro codigo.

**Errores que se presentaron**
Por cierto para solucionar que el export salga con error hay 2 soluciones las
cuales son: agregar "type": "module" en el package.json solo si uno quiere sintaxis
moderna o tambien en el tsconfig.json poner
lo siguiente:
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true
  }
}
En tal caso de que el error persista son por estas 2 lineas de codigo las cuales
toca eliminar o cambiarlas a false
"verbatimModuleSyntax": true,
"isolatedModules": true,

**Solucion**
Apenas se compila sin ningun error debería aparecer lo siguiente:
¿Está vacía?: true
Queue: 10 <- 20 <- 30
Frente de la cola: 10
Desencolando: 10
Desencolando: 20
Queue: 30
Tamaño: 1
¿Está vacía?: false
