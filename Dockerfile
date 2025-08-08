# Bruk offisiell Node base image
FROM node:20

# Sett arbeidsmappe
WORKDIR /app

# Kopier app-filer
COPY . .

# Installer avhengigheter
RUN npm install

# Start app
CMD ["node", "server.js"]

# Eksponer port
EXPOSE 3001
