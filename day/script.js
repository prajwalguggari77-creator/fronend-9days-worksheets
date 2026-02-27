<!DOCTYPE html>
<html>
<head>
<title>Traffic Light</title>

<style>
body {
  text-align: center;
  font-family: Arial;
}

.traffic-box {
  width: 120px;
  background: black;
  padding: 20px;
  border-radius: 20px;
  margin: 20px auto;
}

.light {
  width: 70px;
  height: 70px;
  background: grey;
  border-radius: 50%;
  margin: 15px auto;
}

button {
  padding: 10px 20px;
  margin: 5px;
  font-size: 16px;
}
</style>
</head>

<body>

<h2>Traffic Light</h2>

<div class="traffic-box">
  <div id="red" class="light"></div>
  <div id="yellow" class="light"></div>
  <div id="green" class="light"></div>
</div>

<button onclick="showRed()">Red</button>
<button onclick="showYellow()">Yellow</button>
<button onclick="showGreen()">Green</button>

<script>
function offLights() {
  document.getElementById("red").style.background = "grey";
  document.getElementById("yellow").style.background = "grey";
  document.getElementById("green").style.background = "grey";
}

function showRed() {
  offLights();
  document.getElementById("red").style.background = "red";
}

function showYellow() {
  offLights();
  document.getElementById("yellow").style.background = "yellow";
}

function showGreen() {
  offLights();
  document.getElementById("green").style.background = "green";
}
</script>

</body>
</html>