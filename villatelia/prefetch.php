<?php
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (isset($_POST['marketplace_search'])) {
        $json = json_decode($_POST['marketplace_search'], true);
        if (isset($json['data']['marketplace_search']['feed_units']['edges'])) {
            $edges = $json['data']['marketplace_search']['feed_units']['edges'];
            foreach ($edges as $edge) {
                print_r($edge);
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Prefetch</title>
</head>

<body>
    <form action="prefetch.php" method="post">
        <h1>Prefetch anuncios</h1>
        <div>
            <textarea name="marketplace_search" cols="100" rows="20"></textarea>
        </div>
        <div>
            <input type="submit" value="Enviar">
        </div>
    </form>
</body>

</html>