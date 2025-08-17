FROM php:8.4-cli AS builder

# install composer
COPY --from=composer/composer:latest-bin /composer /usr/local/bin/composer

# Install Node.js and npm
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get update -y \
    && apt-get install -y nodejs

RUN docker-php-ext-install pdo_mysql

ENV DIR_ROOT=/usr/app
COPY . ${DIR_ROOT}
WORKDIR ${DIR_ROOT}

EXPOSE 8000 5173

RUN npm i && npm run build
CMD ["composer", "run", "dev"]
