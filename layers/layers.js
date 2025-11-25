ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:9518").setExtent([107.183641, -7.313303, 107.662771, -6.992060]);
var wms_layers = [];


        var lyr_GoogleTerrainHybrid_0 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Googlemaps_1 = new ol.layer.Tile({
            'title': 'Google maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleEarth_2 = new ol.layer.Tile({
            'title': 'Google Earth',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelliteHybrid_3 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PolaRuang_4 = new ol.format.GeoJSON();
var features_PolaRuang_4 = format_PolaRuang_4.readFeatures(json_PolaRuang_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9518'});
var jsonSource_PolaRuang_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolaRuang_4.addFeatures(features_PolaRuang_4);
var lyr_PolaRuang_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolaRuang_4, 
                style: style_PolaRuang_4,
                popuplayertitle: 'Pola Ruang',
                interactive: true,
    title: 'Pola Ruang<br />\
    <img src="styles/legend/PolaRuang_4_0.png" /> Badan Air<br />\
    <img src="styles/legend/PolaRuang_4_1.png" /> Badan Jalan<br />\
    <img src="styles/legend/PolaRuang_4_2.png" /> Cagar Alam<br />\
    <img src="styles/legend/PolaRuang_4_3.png" /> Kawasan Hortikultura<br />\
    <img src="styles/legend/PolaRuang_4_4.png" /> Kawasan Hutan Lindung<br />\
    <img src="styles/legend/PolaRuang_4_5.png" /> Kawasan Hutan Produksi Terbatas<br />\
    <img src="styles/legend/PolaRuang_4_6.png" /> Kawasan Hutan Produksi Tetap<br />\
    <img src="styles/legend/PolaRuang_4_7.png" /> Kawasan Pariwisata<br />\
    <img src="styles/legend/PolaRuang_4_8.png" /> Kawasan Pembangkitan Tenaga Listrik<br />\
    <img src="styles/legend/PolaRuang_4_9.png" /> Kawasan Perikanan Budi Daya<br />\
    <img src="styles/legend/PolaRuang_4_10.png" /> Kawasan Perkebunan<br />\
    <img src="styles/legend/PolaRuang_4_11.png" /> Kawasan Perlindungan Setempat<br />\
    <img src="styles/legend/PolaRuang_4_12.png" /> Kawasan Permukiman Perdesaan<br />\
    <img src="styles/legend/PolaRuang_4_13.png" /> Kawasan Permukiman Perkotaan<br />\
    <img src="styles/legend/PolaRuang_4_14.png" /> Kawasan Pertahanan dan Keamanan<br />\
    <img src="styles/legend/PolaRuang_4_15.png" /> Kawasan Peruntukan Industri<br />\
    <img src="styles/legend/PolaRuang_4_16.png" /> Kawasan Peruntukan Pertambangan Batuan<br />\
    <img src="styles/legend/PolaRuang_4_17.png" /> Kawasan Peternakan<br />\
    <img src="styles/legend/PolaRuang_4_18.png" /> Kawasan Taman Buru<br />\
    <img src="styles/legend/PolaRuang_4_19.png" /> Kawasan Tanaman Pangan<br />\
    <img src="styles/legend/PolaRuang_4_20.png" /> Kawasan Transportasi<br />\
    <img src="styles/legend/PolaRuang_4_21.png" /> Taman Hutan Raya<br />\
    <img src="styles/legend/PolaRuang_4_22.png" /> Taman Wisata Alam<br />' });

lyr_GoogleTerrainHybrid_0.setVisible(false);lyr_Googlemaps_1.setVisible(false);lyr_GoogleEarth_2.setVisible(false);lyr_GoogleSatelliteHybrid_3.setVisible(true);lyr_PolaRuang_4.setVisible(true);
var layersList = [lyr_GoogleTerrainHybrid_0,lyr_Googlemaps_1,lyr_GoogleEarth_2,lyr_GoogleSatelliteHybrid_3,lyr_PolaRuang_4];
lyr_PolaRuang_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', });
lyr_PolaRuang_4.set('fieldImages', {'NAMOBJ': 'TextEdit', });
lyr_PolaRuang_4.set('fieldLabels', {'NAMOBJ': 'no label', });
lyr_PolaRuang_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});