# Imagen oficial Node.js
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos de dependencias primero
COPY package*.json ./

# Instala las dependencias del proyecto
RUN npm install

# Copia el resto del código fuente
COPY . .

# Exponer el puerto en el que escucha Express
EXPOSE 3000

# Iniciar el microservicio
CMD ["node", "app.js"]