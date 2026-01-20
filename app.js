const API_KEY = "9d3928d5db0eaed52deffc48c96fac73";
const CIUDAD = "Arandas,MX"; // Puedes cambiarla

async function consultarClima() {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${CIUDAD}&appid=${API_KEY}&units=metric&lang=es`;

  try {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    document.getElementById("ciudad").textContent = datos.name;
    document.getElementById("temp").textContent =
      `${Math.round(datos.main.temp)}°C`;
    document.getElementById("desc").textContent = datos.weather[0].description;
  } catch (error) {
    console.error("Hubo un error, we:", error);
  }
}

consultarClima();
