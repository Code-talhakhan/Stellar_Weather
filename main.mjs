async function get_weather(event) {
    event.preventDefault()

    const cityName = document.querySelector("#cityName").value
    const api_key = "ee5fc1b1d0daaa278dea42238bbcef39"

    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${api_key}`
        )

        const data = response.data

        const kelvin = data.list[0].main.temp
        const celsius = kelvin - 273.15

        const timezone = data.city.timezone / 3600

        document.querySelector(".Country").innerHTML = data.city.country
        document.querySelector(".city").innerHTML = data.city.name
        document.querySelector(".population").innerHTML = data.city.population
        document.querySelector(".temp").innerHTML = celsius.toFixed(1) + " °C"
        document.querySelector(".time").innerHTML = "UTC " + timezone
        document.querySelector(".pressure").innerHTML = data.list[0].main.pressure + " hPa"
        document.querySelector(".humidity").innerHTML = data.list[0].main.humidity + "%"
        document.querySelector(".sea_level").innerHTML =
            data.list[0].main.sea_level
                ? data.list[0].main.sea_level + " m"
                : "N/A"

    } catch (error) {
        alert("City not found ❌")
    }
}
