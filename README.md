<p align="center">
  <img src="docs/img/icon.png" width="112" alt="">
</p>

<h1 align="center">Terronia</h1>

<p align="center">Crea y maneja servidores de Minecraft Java en tu PC, sin comandos ni configuraciones raras</p>

<p align="center">
  <a href="https://github.com/santi1303ss/Terronia/releases/latest"><b>Descargar</b></a> ·
  <a href="docs/GUIA.md">Guía paso a paso</a> ·
  <a href="#preguntas-frecuentes">Preguntas</a>
</p>

![Terronia](docs/img/servidores.png)

## Qué hace

- Crea servidores Vanilla, Fabric, Forge y NeoForge, descarga lo necesario solo
- Varios mundos por servidor, con su imagen, modo de juego, dificultad y reglas
- Tienda de mods de Modrinth, instala con un clic y activa o desactiva con un interruptor
- Lista blanca y operadores sin escribir comandos
- Consola en vivo
- Túneles de playit.gg para que tus amigos entren desde fuera de tu casa sin tocar el router
- Temas Deepslate, Birch, Nether y End, con música y sonidos
- En español y en inglés

## Descargar

Ve a la [última versión](https://github.com/santi1303ss/Terronia/releases/latest) y baja el archivo para tu sistema:

| Sistema | Archivo |
|---|---|
| Windows 10 y 11 | `Terronia_x.y.z_x64-setup.exe` |
| Windows, para empresas | `Terronia_x.y.z_x64_es-ES.msi` |
| Ubuntu, Debian, Mint, Pop!_OS | `Terronia_x.y.z_amd64.deb` |
| Fedora, openSUSE | `Terronia-x.y.z-1.x86_64.rpm` |
| Cualquier otra distro | `Terronia_x.y.z_amd64.AppImage` |
| Versión web, Windows | `terronia-web-windows-x64.zip` |
| Versión web, Linux o servidor sin escritorio | `terronia-web-linux-x64.tar.gz` |

## Instalar

### Antes que nada, Java

Minecraft necesita Java. Instala **Java 21**:

- Windows: [Adoptium Temurin 21](https://adoptium.net/temurin/releases/?version=21), el instalador `.msi`
- Ubuntu y Debian: `sudo apt install openjdk-21-jre-headless`
- Fedora: `sudo dnf install java-21-openjdk-headless`

Terronia encuentra Java solo.

### Windows

1. Abre `Terronia_x.y.z_x64-setup.exe`
2. Si Windows muestra **Windows protegió tu PC**, toca **Más información** y luego **Ejecutar de todas formas**. Sale porque el instalador aún no tiene firma de pago, no porque tenga algo malo
3. Elige idioma, acepta la licencia y listo, queda en el menú Inicio

### Ubuntu y Debian

```bash
sudo apt install ./Terronia_x.y.z_amd64.deb
```

### Fedora y openSUSE

```bash
sudo dnf install ./Terronia-x.y.z-1.x86_64.rpm
```

### Cualquier distro con AppImage

```bash
chmod +x Terronia_x.y.z_amd64.AppImage
./Terronia_x.y.z_amd64.AppImage
```

### Versión web

Es el mismo programa sin ventana, para usarlo desde el navegador. Sirve en PCs sin escritorio, como un servidor con Ubuntu Server.

```bash
tar xzf terronia-web-linux-x64.tar.gz
cd terronia-web-linux-x64
./terronia
```

Se abre el navegador solo. En un servidor sin escritorio usa `./terronia --no-browser`, copia el enlace que muestra y ábrelo desde tu PC con un túnel SSH:

```bash
ssh -L 3060:127.0.0.1:3060 usuario@tu-servidor
```

En Windows descomprime el `.zip` y abre `terronia.exe`.

## Primeros pasos

1. **Crea un servidor**: elige el motor y la versión de Minecraft
2. **Crea un mundo**: ponle nombre, modo de juego y puerto
3. **Elige el mundo y enciéndelo**
4. **Entra desde Minecraft**: Multijugador, Agregar servidor, `localhost`

La [guía paso a paso](docs/GUIA.md) explica cada pantalla con capturas.

## Preguntas frecuentes

**¿Mis amigos pueden entrar?**
En la misma red, con la IP de tu PC. Desde fuera de tu casa, con un túnel de playit.gg, mira la sección Túneles de la guía.

**En la consola, `gamemode creative` dice "A player is required"**
La consola no es un jugador, agrega el nombre: `gamemode creative TuNombre`. O hazte operador en Jugadores y escribe el comando en el chat del juego.

**¿Dónde quedan mis mundos?**
En `Documentos/Minecraft`. Lo puedes cambiar en Ajustes, Ajustes de servidores.

**¿Es seguro?**
Terronia solo acepta conexiones desde tu propio PC, exige una sesión, verifica cada descarga y no carga nada de otros sitios salvo imágenes de Modrinth.

**¿Funciona en Mac?**
Todavía no.

## Desinstalar

- Windows: Configuración, Aplicaciones, Terronia, Desinstalar
- Ubuntu y Debian: `sudo apt remove terronia`
- Fedora: `sudo dnf remove terronia`

Antes la app se llamaba MineServer. En Windows y AppImage la versión vieja se reemplaza sola, en Ubuntu, Debian y Fedora quítala con `sudo apt remove mineserver` o `sudo dnf remove mineserver`

Tus mundos se quedan en `Documentos/Minecraft`, bórralos a mano si ya no los quieres.

## Licencia

Software propietario, gratis para uso personal, todos los derechos reservados, mira [LICENSE](LICENSE).

Terronia no está afiliado a Mojang ni a Microsoft. Minecraft es una marca de Mojang Studios. Para usar un servidor de Minecraft aceptas el [EULA de Minecraft](https://aka.ms/MinecraftEULA).
