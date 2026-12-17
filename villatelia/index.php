<?php
require_once 'Medoo.php';

$image_dir = 'd:/temp/villatelia/';
$villatelia_profile_url = 'https://www.facebook.com/profile.php?id=61588224596605';

function download_image($url, $directorio, $archivo = null)
{
    // Crear el directorio si no existe
    if (!is_dir($directorio)) {
        mkdir($directorio, 0755, true);
    }

    // Inicializar cURL
    $ch = curl_init($url);

    if ($archivo == null) {
        $archivo = $directorio . date('Ymd_His') . '.jpg';
    } else {
        $archivo = $directorio . $archivo;
    }


    // Abrir archivo local para escritura
    $fp = fopen($archivo, 'wb');

    curl_setopt($ch, CURLOPT_FILE, $fp);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
    curl_setopt($ch, CURLOPT_FAILONERROR, true);

    $resultado = curl_exec($ch);

    if ($resultado === false) {
        echo 'Error: ' . curl_error($ch);
    } else {
        echo '<p>Imagen descargada correctamente: ' . $archivo . '</p>';
    }

    curl_close($ch);
    fclose($fp);
}

function extraer_url_google_maps(String $texto)
{
    // Expresión regular para detectar enlaces de Google Maps (completos y acortados)
    $patron = '`https?://(maps\.google\.com|(www\.)?google\.com/maps|maps\.app\.goo\.gl|goo\.gl/maps)[^\s"\'\n\r]+`i';

    if (preg_match($patron, $texto, $coincidencias)) {
        return $coincidencias[0]; // Retorna la primera URL encontrada
    }

    return null; // Si no encuentra ninguna URL
}

function obtener_coordenadas(String $urlCortas)
{
    // Paso 1: Inicializar cURL para obtener la URL expandida (real)
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $urlCortas);
    curl_setopt($ch, CURLOPT_HEADER, true);    // Necesitamos las cabeceras para ver la redirección
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, false); // No seguir automáticamente, queremos atrapar la cabecera 'Location'
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)');

    $respuesta = curl_exec($ch);
    $info = curl_getinfo($ch);
    curl_close($ch);

    // Buscar la URL completa en las cabeceras de redirección (Location)
    $urlCompleta = '';
    if (preg_match('/^Location:\s+(https?:\/\/[^\r\n]+)/mi', $respuesta, $matches)) {
        $urlCompleta = trim($matches[1]);
    } else {
        // Si no redirige, usamos la URL original por si ya era una URL larga
        $urlCompleta = $info['url'];
    }

    // Paso 2: Extraer latitud y longitud usando Expresiones Regulares (Regex)
    // Las coordenadas suelen venir tras el símbolo '@' (ej: @-17.783,-63.182,15z)
    if (preg_match('/https:\/\/maps\.google\.com\?q\=(-?\d+\.\d+),(-?\d+\.\d+)/', $urlCompleta, $coordenadas)) {
        return [
            'latitud'  => $coordenadas[1],
            'longitud' => $coordenadas[2],
            'url_real' => $urlCompleta
        ];
    }
    if (preg_match('/https:\/\/maps\.google\.com\/maps\?q\=(-?\d+\.\d+),(-?\d+\.\d+)/', $urlCompleta, $coordenadas)) {
        return [
            'latitud'  => $coordenadas[1],
            'longitud' => $coordenadas[2],
            'url_real' => $urlCompleta
        ];
    }
    if (preg_match('/https:\/\/www\.google\.com\/maps\/place\/(-?\d+\.\d+),(-?\d+\.\d+)/', $urlCompleta, $coordenadas)) {
        return [
            'latitud'  => $coordenadas[1],
            'longitud' => $coordenadas[2],
            'url_real' => $urlCompleta
        ];
    }
    if (preg_match('/https:\/\/www\.google\.com\/maps\/dir\/(-?\d+\.\d+),(-?\d+\.\d+)/', $urlCompleta, $coordenadas)) {
        return [
            'latitud'  => $coordenadas[1],
            'longitud' => $coordenadas[2],
            'url_real' => $urlCompleta
        ];
    }

    return null; // No se encontraron coordenadas
}

if (isset($_GET['json'])) {
    //parsear el parametro get json
    $json = json_decode($_GET['json'], true);

    if (isset($json['images'])) {
        // descargar cada imagen
        foreach ($json['images'] as $img) {
            $arr = explode('?', basename($img));
            $archivo = reset($arr);
            download_image($img, $image_dir, $archivo);
        }
    }

    // buscar el enlace de google maps
    $google_maps_url = extraer_url_google_maps($json['redacted_description']);
    if (!is_null($google_maps_url)) {
        $coordenadas = obtener_coordenadas($google_maps_url);
        if (!is_null($coordenadas)) {
            // open database
            $db = new Medoo\Medoo([
                'type' => 'sqlite',
                'database' => 'db.sqlite'
            ]);

            $row = $db->select('post', 'id', ['id' => $coordenadas['latitud'] . ',' . $coordenadas['longitud']]);

            if (empty($row)) {
                $db->insert('post', [
                    'id' => $coordenadas['latitud'] . ',' . $coordenadas['longitud'],
                    'lat' => $coordenadas['latitud'],
                    'long' => $coordenadas['longitud'],
                    'redacted_description' => $json['redacted_description'],
                    'creation_time' => strtotime('now')
                ]);
                $stored = true;
            } else {
                echo 'Already stored ' . $coordenadas['latitud'] . ',' . $coordenadas['longitud'];
            }
        }
    }

    if (empty($stored)) exit();

    // abrir google chrome
    exec('start chrome ' . escapeshellarg($villatelia_profile_url));

    include "html/con_datos.html";
} else {
    include "html/sin_datos.html";
}
