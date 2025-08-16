FROM php:8.4-cli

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

RUN npm install && npm run build
CMD ["composer", "run", "dev"]
# CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
