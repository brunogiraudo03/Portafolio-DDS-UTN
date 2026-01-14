document.addEventListener('DOMContentLoaded', () => {
    
    const contenedorPaíses = document.getElementById('contenedorPaíses');
    const mensajeCarga = document.getElementById('mensajeCarga');

    const URL_API = 'http://localhost:3000/api/countries';

    async function fetchPaises() {
        try {
            
            if (mensajeCarga) {
                mensajeCarga.style.display = 'none';
            }

            const response = await fetch(URL_API);
            if (!response.ok) {
                throw new Error(`HTTP Error!! status: ${response.status}`);
                
            }
                
            const paises = await response.json();
            
            contenedorPaíses.innerHTML = "";
            mostrarPaises(paises);

        } catch (error) {
            console.error("Error al mostrar países: ", error);
            contenedorPaíses.innerHTML = `<p> Error al cargar los países </p>`
        }
    }

    function mostrarPaises(paises) {
        if (!paises || paises.lenght === 0) {
            contenedorPaíses.innerHTML = `<p> No se encontraron países </p>`;
            return
        }
    
        paises.forEach(pais => {

            // Crear un div para la columna (Bootstrap Grid)
            const colDiv = document.createElement('div');
            colDiv.classList.add('col'); // Clase para columna en Bootstrap Grid
            
            // Crear un div para la tarjeta de Bootstrap
            const cardDiv = document.createElement('div');
            cardDiv.classList.add('card','h-100', 'country-card', 'shadow-sm'); // h-100 para que todas tengan la misma altura

            // Crear el cuerpo de la tarjeta
            const cardBodyDiv = document.createElement('div');
            cardBodyDiv.classList.add('card-body');

            // Agregar contenido a la tarjeta
            const flagImg = document.createElement('img');
            flagImg.src = pais.flag || 'placeholder.svg'; // Usar una imagen placeholder si no hay bandera
            flagImg.alt = `Bandera de ${pais.name}`;
            flagImg.classList.add('country-flag'); // Clase CSS personalizada para la bandera

            const nameElement = document.createElement('h4');
            nameElement.classList.add('card-title', 'mt-2');
            nameElement.textContent = pais.name;

            const populationElement = document.createElement('p');
            populationElement.classList.add('card-text', 'mb-1');
            populationElement.textContent = `Población: ${pais.population ? pais.population.toLocaleString() : 'N/D'}`; // Formato de número

            const currencyElement = document.createElement('p');
            currencyElement.classList.add('card-text');
            currencyElement.textContent = `Moneda: ${pais.currency || 'N/D'}`;

            // Ensamblar la tarjeta
            cardBodyDiv.appendChild(flagImg);
            cardBodyDiv.appendChild(nameElement);
            cardBodyDiv.appendChild(populationElement);
            cardBodyDiv.appendChild(currencyElement);
            cardDiv.appendChild(cardBodyDiv);
            colDiv.appendChild(cardDiv); // Añadir la tarjeta a la columna

            // Añadir la columna al contenedor principal
            contenedorPaíses.appendChild(colDiv);

            });
    }

    fetchPaises();

});