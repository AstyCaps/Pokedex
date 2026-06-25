        const searchInput = document.getElementById('search-input');
        const loadingElement = document.getElementById('loading');
        const container = document.getElementById('pokemon-container');

        let allPokemonData = [];
        async function getPokemons() {
            loadingElement.style.display = 'block';
            container.innerHTML = '';

            try {
                const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
                const listData = await response.json();
                const detailPromises = listData.results.map(pokemon =>
                    fetch(pokemon.url).then(res => res.json())
                );

                allPokemonData = await Promise.all(detailPromises);
                renderPokemons(allPokemonData);
            } catch (error) {
                console.error("Erro ao buscar Pokémons:", error);
                container.innerHTML = `<p style="color: red; grid-column: 1/-1; text-align:center;">Falha ao carregar dados.</p>`;
            } finally {
                loadingElement.style.display = 'none';
            }
        }
        function renderPokemons(pokemonList) {
            container.innerHTML = '';
        if (pokemonList.length === 0) {
            container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: #666;">Nenhum Pokémon Encontrado.</p>`;
            return;
        }
        pokemonList.forEach(pokemon => {
            const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

            const card = document.createElement('div');
            card.classList.add('pokemon-card');
            
            card.innerHTML = `
            <img src="${imageUrl}" alt="${pokemon.name}">
            <div class="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</div>
            <div class="pokemon-name">${pokemon.name}</div>
            `;

            container.appendChild(card);
        });
        }
        searchInput.addEventListener('input', (event) => {
            const searchTerm = event.target.value.toLowerCase().trim();
            const filteredPokemon = allPokemonData.filter(pokemon =>
                pokemon.name.toLowerCase().includes(searchTerm) ||
                pokemon.id.toString() === searchTerm
            );

            renderPokemons(filteredPokemon);
        });

        getPokemons();