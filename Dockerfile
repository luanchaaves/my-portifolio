FROM nginx:alpine

# Remove default configuration and assets
RUN rm -rf /etc/nginx/conf.d/default.conf /usr/share/nginx/html/*

# Copy custom nginx configuration with security headers & gzip
COPY nginx.conf /etc/nginx/nginx.conf

# Copy application static files
COPY . /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Functional container healthcheck
HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1:80/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
