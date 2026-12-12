
// UCHAGUZI KENYA - PARTY DIRECTORY

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("partiesContainer");
    const search = document.getElementById("partySearch");
    const noResults = document.getElementById("noResults");

    if (!container || !search) {
        console.error("Party directory elements missing.");
        return;
    }

    if (typeof politicalParties === "undefined") {
        container.textContent = "Party database could not load.";
        return;
    }

    function displayParties(list) {

        container.innerHTML = "";

        list.forEach(party => {

            const card = document.createElement("div");
            card.className = "party-card";

            const name = document.createElement("h2");
            name.textContent = party.name;

            const abbreviation = document.createElement("h3");
            abbreviation.textContent = party.abbreviation;

            const description = document.createElement("p");
            description.textContent =
                "Explore party history, leadership and electoral information.";

            const status = document.createElement("span");
            status.className = "party-status";
            status.textContent = party.status;

            card.append(name, abbreviation, description, status);

            container.appendChild(card);

        });

        if (noResults) {
            noResults.style.display =
                list.length === 0 ? "block" : "none";
        }
    }

    function searchParties() {

        const query = search.value.toLowerCase().trim();

        const results = politicalParties.filter(party =>

            party.name.toLowerCase().includes(query) ||
            party.abbreviation.toLowerCase().includes(query)

        );

        displayParties(results);
    }

    displayParties(politicalParties);

    search.addEventListener("input", searchParties);

});
