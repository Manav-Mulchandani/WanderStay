const map = new mapboxgl.Map({
    accessToken: mapToken,
    container: 'map', // container ID
    center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 10 // starting zoom
});

const marker1 = new mapboxgl.Marker({color:'#fe424d'})
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup().setHTML(`<h5>${listing.title}</h5><p>Exact location provided after booking</p>`))
    .addTo(map);