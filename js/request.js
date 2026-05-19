const key = 'cbe3dd267a18f6c89943b3eff94f1ed7';

// 1. Tu función actual (Mejorada con unidades métricas y lenguaje en español)
const requestCity = async (city) => {
    const baseURL = 'https://api.openweathermap.org/data/2.5/weather';
    // Agregamos &units=metric (para Celsius) y &lang=es (para textos en español)
    const query = `?q=${city}&appid=${key}&units=metric&lang=es`;

    const response = await fetch(baseURL + query);
    const data = await response.json();
    return data;
}

// 2. NUEVA FUNCIÓN: Para obtener el clima de los siguientes días
const requestForecast = async (city) => {
    const baseURL = 'https://api.openweathermap.org/data/2.5/forecast';
    const query = `?q=${city}&appid=${key}&units=metric&lang=es`;

    const response = await fetch(baseURL + query);
    const data = await response.json();
    return data; // Esto devuelve una lista de los próximos 5 días
}