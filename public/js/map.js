

const mapData = JSON.parse(document.getElementById('listing-map-data').textContent);
mapboxgl.accessToken = mapData.mapToken;
const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: "mapbox://styles/mapbox/streets-v12",
    center: mapData.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9 // starting zoom
});

const popupContent = document.createElement('div');
const popupHeading = document.createElement('h5');
popupHeading.textContent = mapData.location;
const popupDescription = document.createElement('p');
popupDescription.textContent = 'Map position is based on the listing location.';
popupContent.append(popupHeading, popupDescription);

const marker = new mapboxgl.Marker()
    .setLngLat(mapData.coordinates)
    .setPopup( new mapboxgl.Popup({offset: 25})
    .setDOMContent(popupContent))
    .addTo(map);
