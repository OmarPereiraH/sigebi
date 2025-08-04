#!/bin/bash

# Publicar la aplicación
cd /Users/christianfernandomoralesgonzalez/Documents/Sabes/siscom/code/frontend
rm -rf ".nuxt"
npm run generate

# Definir la carpeta destino (repositorio Git)
DESTINY="/Users/christianfernandomoralesgonzalez/Documents/Sabes/compilate/sgpc"

# Limpiar la carpeta destino antes de copiar
rm -rf "$DESTINY"/*

# Copiar el contenido generado a la carpeta destino
cp -R ./dist/* "$DESTINY"

# Cambiar al directorio destino (repositorio Git)
cd "$DESTINY"

# Confirmación
echo "El contenido publicado se ha copiado y enviado a: $DESTINY"
