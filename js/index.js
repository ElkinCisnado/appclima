const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.card-top img');
const cardInfo = document.querySelector('.back-card');

const formatTemp = (temp) => Math.round(temp);
const isDayTime = (icon) => icon.includes('d');

// 1. MOLDE ORIGINAL (Para la tarjeta principal - Grande)
const generateMainCardContent = (temp, description, max, min, feels, humidity) => {
    return `
        <div class="text-center threedots mb-2" style="letter-spacing: 3px; font-size: 1.2rem; line-height: 0.5;">&bull;&bull;&bull;</div>
        <div class="card-mid row">
            <div class="col-8 text-center temp">
                <span>${formatTemp(temp)}&deg;C</span>
            </div>
            <div class="col-4 condition-temp">
                <p class="condition text-capitalize">${description}</p>
                <p class="high">${formatTemp(max)}&deg;C</p>
                <p class="low">${formatTemp(min)}&deg;C</p>
            </div>
        </div>

        <div class="icon-container card shadow mx-auto">
            <img src="img/cloud.svg" alt="icono-clima" />
        </div>

        <div class="card-bottom px-5 py-4 row">
            <div class="col text-center border-end">
                <p>${formatTemp(feels)}&deg;C</p>
                <span>Feels Like</span>
            </div>
            <div class="col text-center">
                <p>${humidity}%</p>
                <span>Humidity</span>
            </div>
        </div>
    `;
};

// 2. MOLDE MINI (Para las tarjetas de los siguientes días)
const generateMiniCardContent = (temp, description, max, min, feels, humidity) => {
    return `
        <div class="text-center threedots mb-1" style="letter-spacing: 2px; font-size: 0.8rem; line-height: 0.5; color: #ccc;">&bull;&bull;&bull;</div>
        
        <div class="row align-items-center my-2 text-dark">
            <div class="col-7 text-center">
                <span style="font-size: 2rem; font-weight: 100; line-height: 1;">${formatTemp(temp)}&deg;C</span>
            </div>
            <div class="col-5 ps-0" style="font-size: 0.75rem; line-height: 1.2;">
                <p class="fw-bold mb-1 text-capitalize text-truncate" style="max-width: 70px;">${description}</p>
                <p class="text-danger m-0">↑${formatTemp(max)}&deg;</p>
                <p class="text-primary m-0">↓${formatTemp(min)}&deg;</p>
            </div>
        </div>

        <div class="card shadow-sm mx-auto my-2 d-flex align-items-center justify-content-center" 
             style="width: 42px; height: 42px; background-color: #212529; border-radius: 50%; border: none;">
            <img src="img/cloud.svg" alt="icono" style="width: 25px;" />
        </div>

        <div class="row text-center mt-2 pt-2 border-top mx-0" style="font-size: 0.7rem; line-height: 1.1; color: #6c757d;">
            <div class="col-6 border-end px-1">
                <p class="fw-bold m-0 text-dark">${formatTemp(feels)}&deg;C</p>
                <span>Feels</span>
            </div>
            <div class="col-6 px-1">
                <p class="fw-bold m-0 text-dark">${humidity}%</p>
                <span>Hum</span>
            </div>
        </div>
    `;
};

// FUNCIÓN PRINCIPAL
const updateWeatherApp = (city, forecastData) => {
    const imageName = city.weather[0].icon;
    const currentIsDay = isDayTime(imageName);
    
    // Configurar tarjeta principal
    cityName.textContent = city.name;
    cardBody.innerHTML = generateMainCardContent(
        city.main.temp, city.weather[0].description, 
        city.main.temp_max, city.main.temp_min, city.main.feels_like, city.main.humidity
    );

    if (currentIsDay) {
        timeImage.setAttribute('src', 'img/day_image.svg');
        cityName.className = 'text-black text-center w-100 mb-0 mt-3 fs-3';
    } else {
        timeImage.setAttribute('src', 'img/night_image.svg');
        cityName.className = 'text-white text-center w-100 mb-0 mt-3 fs-3';
    }

    // Limpiar bloque anterior si existe
    const oldContainer = document.getElementById('horizontal-forecast-row');
    if (oldContainer) oldContainer.remove();

    // FILTRADO CAMBIADO: Quitamos el .slice(0,3) para dejar que entren TODOS los días (incluidos Sábado y Domingo)
    const dailyData = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

    // Construir las tarjetas minis usando columnas responsivas de Bootstrap
    let cardsHTML = '';
    dailyData.forEach(day => {
        const date = new Date(day.dt_txt);
        const dayName = date.toLocaleDateString('es-ES', { weekday: 'long' });
        
        const dayIsDay = isDayTime(day.weather[0].icon);
        const bgImg = dayIsDay ? 'img/day_image.svg' : 'img/night_image.svg';
        const textClass = dayIsDay ? 'text-black' : 'text-white';

        // col-12 en celular (uno abajo de otro) y col-md-4 en pantallas más grandes
        cardsHTML += `
            <div class="col-12 col-md-4 p-2">
                <div class="card shadow-sm border-0" style="border-radius: 20px; overflow: hidden; background: white;">
                    <div class="position-relative" style="height: 65px; overflow: hidden;">
                        <img src="${bgImg}" class="w-100 h-100" style="object-fit: cover;" alt="fondo">
                        <div class="position-absolute top-50 start-50 translate-middle text-center w-100">
                            <p class="${textClass} m-0 fw-bold text-capitalize" style="font-size: 1rem; letter-spacing: 0.5px;">${dayName}</p>
                        </div>
                    </div>
                    <div class="p-3">
                        ${generateMiniCardContent(
                            day.main.temp, day.weather[0].description,
                            day.main.temp_max, day.main.temp_min, day.main.feels_like, day.main.humidity
                        )}
                    </div>
                </div>
            </div>
        `;
    });

    // Envoltura contenedora elástica con el ancho perfecto de tu tarjeta original (450px)
    const finalRowHTML = `
        <div id="horizontal-forecast-row" class="row justify-content-center w-100 mt-4 mx-auto" style="max-width: 450px;">
            ${cardsHTML}
        </div>
    `;

    cardInfo.insertAdjacentHTML('afterend', finalRowHTML);
    cardInfo.classList.remove('d-none');
};

// Evento Submit
searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const citySearched = cityValue.value.trim();
    if(!citySearched) return;
    searchForm.reset();

    Promise.all([requestCity(citySearched), requestForecast(citySearched)])
        .then(([currentData, forecastData]) => {
            updateWeatherApp(currentData, forecastData);
        })
        .catch(error => console.error("Error:", error));
});