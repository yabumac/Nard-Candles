#!/usr/bin/env sh
set -e

PORT="${PORT:-8080}"
sed -ri "s/^Listen [0-9]+/Listen ${PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

# Support passing an external MySQL SSL CA certificate via env var (e.g. Aiven)
# Normalizes single-line / space-collapsed / escaped-newline PEM values
if [ -n "${MYSQL_ATTR_SSL_CA_PEM:-}" ]; then
    php -r '
        $raw = getenv("MYSQL_ATTR_SSL_CA_PEM") ?: "";
        $raw = trim($raw, " \t\n\r\0\x0B\"" . chr(39));
        $raw = str_replace(["\\r\\n", "\\n", "\\r"], "\n", $raw);
        if (preg_match_all("/-----BEGIN CERTIFICATE-----(.*?)-----END CERTIFICATE-----/s", $raw, $matches) && count($matches[1]) > 0) {
            $out = "";
            foreach ($matches[1] as $body) {
                $clean = preg_replace("/\s+/", "", $body);
                $out .= "-----BEGIN CERTIFICATE-----\n" . chunk_split($clean, 64, "\n") . "-----END CERTIFICATE-----\n";
            }
            file_put_contents("/tmp/mysql-ca.pem", $out);
            if (!@openssl_x509_read($out)) {
                fwrite(STDERR, "WARNING: Normalized /tmp/mysql-ca.pem failed openssl_x509_read.\n");
            }
        } else {
            fwrite(STDERR, "ERROR: MYSQL_ATTR_SSL_CA_PEM does not contain a valid -----BEGIN CERTIFICATE----- ... -----END CERTIFICATE----- block (length=" . strlen($raw) . ").\n");
            exit(1);
        }
    '
    export MYSQL_ATTR_SSL_CA=/tmp/mysql-ca.pem
fi

php artisan storage:link || true
php artisan config:clear

if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    php artisan migrate --force
fi

if [ "${RUN_SEEDERS:-true}" = "true" ]; then
    php artisan db:seed --force
fi

exec apache2-foreground
