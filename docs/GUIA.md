# Guía de MineServer

Cada pantalla, qué hace y cómo usarla.

- [Servidores](#servidores)
- [Mundos](#mundos)
- [Consola](#consola)
- [Ajustes del mundo](#ajustes-del-mundo)
- [Jugadores](#jugadores)
- [Tienda de mods](#tienda-de-mods)
- [Mods](#mods)
- [Túneles](#túneles)
- [Ajustes](#ajustes)

## Servidores

![Servidores](img/servidores.png)

Un servidor es una versión de Minecraft con su motor. Cada tarjeta muestra si está encendido, el mundo elegido y la memoria.

Para crear uno toca **Nuevo servidor**:

![Nuevo servidor](img/nuevo-servidor.png)

- **Nombre**: el que quieras
- **Motor**: Vanilla es Minecraft sin cambios, Fabric, Forge y NeoForge admiten mods
- **Versión de Minecraft**: la misma que usan tú y tus amigos
- **Memoria**: 4GB alcanza para unos pocos amigos, con muchos mods sube a 6GB u 8GB
- **Avanzado**: elegir otro Java o agregar opciones de Java, casi nunca hace falta

## Mundos

![Mundos](img/mundos.png)

Cada servidor puede tener varios mundos, pero solo uno funciona a la vez. Toca **Nuevo mundo**, ponle nombre, modo de juego, dificultad y puerto. Si tienes túneles de playit, el puerto se elige de una lista con sus nombres.

- **Activo**: el mundo está encendido y se puede entrar
- **Elegido**: es el que arranca cuando enciendes el servidor
- **Elegir**: cambia el mundo que arranca

La primera vez MineServer descarga el servidor de Minecraft, tarda un par de minutos.

## Consola

![Consola](img/consola.png)

Lo que dice el servidor en vivo. Abajo puedes escribir comandos, sin la `/`:

- `say hola a todos`
- `time set day`
- `gamemode creative TuNombre`, la consola no es un jugador, así que siempre pon el nombre
- `stop` apaga el servidor guardando el mundo

**Encender servidor** arranca el mundo elegido. Copia la dirección que sale debajo del nombre para entrar desde Minecraft.

## Ajustes del mundo

![Ajustes del mundo](img/ajustes-mundo.png)

Cuatro secciones que se abren y cierran tocándolas, y recuerdan cómo las dejaste:

- **Lista de servidores**: la imagen y el mensaje que ven los jugadores en Multijugador. Escribe el mensaje directo en la tarjeta. Cualquier imagen sirve, se recorta sola
- **Jugabilidad**: modo, dificultad, extremo, daño entre jugadores, monstruos, Nether, volar, bloques de comandos
- **Jugadores y acceso**: máximo de jugadores, lista blanca, modo online
- **Red y rendimiento**: puerto, distancia de visión, chat de voz

Toca **Guardar** cuando termines. Si el mundo está encendido, algunos cambios se ven al reiniciarlo.

## Jugadores

![Jugadores](img/jugadores.png)

- **Lista blanca**: con el interruptor encendido solo entran los que estén en la lista
- **Operadores**: pueden usar comandos dentro del juego

Escribe el nombre exacto de Minecraft y toca Agregar. Si el mundo está encendido se aplica al instante.

## Tienda de mods

![Tienda de mods](img/tienda.png)

Solo aparece en servidores Fabric, Forge y NeoForge. Muestra mods de [Modrinth](https://modrinth.com) que funcionan en un servidor con tu motor y versión. Busca, ordena y toca **Instalar**. Cada descarga se verifica antes de guardarla.

Los mods que solo cambian lo que ves, como shaders o minimapas, también van en el Minecraft de cada jugador.

## Mods

![Mods](img/mods.png)

Los mods instalados en el mundo:

- El interruptor los activa o desactiva sin borrarlos
- La papelera los borra
- Arriba eliges ver 1, 2 o 4 columnas
- La carpeta con el ojo abre la carpeta de mods para poner archivos a mano
- **Agregar un mod desde un enlace de descarga** sirve para mods que no están en Modrinth

Los cambios se aplican al reiniciar el servidor.

## Túneles

![Túneles](img/tuneles.png)

Para que tus amigos entren desde fuera de tu casa sin tocar el router, MineServer usa [playit.gg](https://playit.gg), que es gratis.

1. En **Ajustes de servidores**, toca **Descargar playit**, o **Buscar playit** si ya lo tienes
2. En Túneles toca **Encender playit** y vincula tu cuenta la primera vez
3. En playit.gg crea un túnel **Minecraft Java** que apunte al puerto de tu mundo
4. Toca **Actualizar túneles** y **Usar para Minecraft**
5. Pasa esa dirección a tus amigos, la escriben en Multijugador

Si usas un mod de chat de voz como Simple Voice Chat, crea también un túnel **UDP** con su puerto y toca **Usar para chat de voz**. **Comprobar** dice si cada dirección funciona.

## Ajustes

![Ajustes](img/ajustes.png)

- **Tema**: Sistema, Deepslate, Birch, Nether o End
- **Preferencias**: idioma, tamaño de letra, animaciones, más contraste, sonidos y música
- **Ajustes de servidores**: dónde se guardan los mundos, playit, Java y la memoria para servidores nuevos
