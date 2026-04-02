# # FROM alpine:latest

# # CMD ["echo","hello, Vibeena!"]

# # Use official Node image
# FROM node:18

# # Create app directory
# WORKDIR /app

# # Copy package files
# COPY package*.json ./

# # Install dependencies
# RUN npm install

# # Copy app source
# COPY . .

# # Expose port
# EXPOSE 3000

# # Run app
# CMD ["npm", "start"]


FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]