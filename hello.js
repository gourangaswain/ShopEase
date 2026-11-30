<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Button</title>
</head>
<body>

    <button id="cartButton" onclick="changeColor()">
        Add to Cart
    </button>

    <script>
        function changeColor() {
            document.getElementById("cartButton").style.backgroundColor = "green";
        }
    </script>

</body>
</html>