mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates && coordinates.length === 2 ?
        coordinates : [78.9629, 20.5937],
    zoom: 9,
});

if (coordinates && coordinates.length === 2) {
    const marker = new mapboxgl.Marker({ color: "red" })
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
                `<h4>${listingTitle}</h4>
                <p>Exact Location provided after booking</p>`
            )
        )
        .addTo(map);
}