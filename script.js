const input = document.getElementById('ville-input');
const btn = document.getElementById('recherche-btn');
const resultat = document.getElementById('resultat');

const cle = 'c36db00098bc5e0d3923a14a76ffd408';

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') btn.click();
});

btn.addEventListener('click', function() {
    const ville = input.value.trim();

    if (!ville) {
        resultat.innerHTML = '<p class="message-erreur">Veuillez entrer un nom de ville.</p>';
        return;
    }

    resultat.innerHTML = '<p class="chargement">Chargement...</p>';

    const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + ville + '&appid=' + cle + '&units=metric&lang=fr';

    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.cod !== 200) {
                resultat.innerHTML = '<p class="message-erreur">Ville introuvable : ' + ville + '</p>';
                return;
            }

            const temp = Math.round(data.main.temp);
            const description = data.weather[0].description;
            const humidite = data.main.humidity;
            const vent = Math.round(data.wind.speed * 3.6);

            resultat.innerHTML = `
                <div class="meteo-info">
                    <p class="ville-nom">${data.name}, ${data.sys.country}</p>
                    <p class="temperature">${temp}<span>°C</span></p>
                    <p class="description">${description}</p>
                    <div class="details">
                        <div class="detail-item">
                            <p class="detail-label">Humidité</p>
                            <p class="detail-valeur">${humidite}%</p>
                        </div>
                        <div class="detail-item">
                            <p class="detail-label">Vent</p>
                            <p class="detail-valeur">${vent} km/h</p>
                        </div>
                        <div class="detail-item">
                            <p class="detail-label">Ressenti</p>
                            <p class="detail-valeur">${Math.round(data.main.feels_like)}°C</p>
                        </div>
                    </div>
                </div>
            `;
        })
        .catch(function() {
            resultat.innerHTML = '<p class="message-erreur">Erreur réseau. Vérifiez votre connexion.</p>';
        });
});
