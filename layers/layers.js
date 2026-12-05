var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRIGraylight_1 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIGraydark_2 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Islas_fluviales_3 = new ol.format.GeoJSON();
var features_Islas_fluviales_3 = format_Islas_fluviales_3.readFeatures(json_Islas_fluviales_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Islas_fluviales_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Islas_fluviales_3.addFeatures(features_Islas_fluviales_3);
var lyr_Islas_fluviales_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Islas_fluviales_3, 
                style: style_Islas_fluviales_3,
                popuplayertitle: 'Islas_fluviales',
                interactive: true,
                title: '<img src="styles/legend/Islas_fluviales_3.png" /> Islas_fluviales'
            });
var format_Cuerpos_aguas_lenticos_4 = new ol.format.GeoJSON();
var features_Cuerpos_aguas_lenticos_4 = format_Cuerpos_aguas_lenticos_4.readFeatures(json_Cuerpos_aguas_lenticos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cuerpos_aguas_lenticos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cuerpos_aguas_lenticos_4.addFeatures(features_Cuerpos_aguas_lenticos_4);
var lyr_Cuerpos_aguas_lenticos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cuerpos_aguas_lenticos_4, 
                style: style_Cuerpos_aguas_lenticos_4,
                popuplayertitle: 'Cuerpos_aguas_lenticos',
                interactive: true,
                title: '<img src="styles/legend/Cuerpos_aguas_lenticos_4.png" /> Cuerpos_aguas_lenticos'
            });
var format_Cobertura_tierra_5 = new ol.format.GeoJSON();
var features_Cobertura_tierra_5 = format_Cobertura_tierra_5.readFeatures(json_Cobertura_tierra_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cobertura_tierra_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cobertura_tierra_5.addFeatures(features_Cobertura_tierra_5);
var lyr_Cobertura_tierra_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cobertura_tierra_5, 
                style: style_Cobertura_tierra_5,
                popuplayertitle: 'Cobertura_tierra',
                interactive: true,
    title: 'Cobertura_tierra<br />\
    <img src="styles/legend/Cobertura_tierra_5_0.png" /> Bosque denso<br />\
    <img src="styles/legend/Cobertura_tierra_5_1.png" /> Mosaico de cultivos, pastos y espacios naturales<br />\
    <img src="styles/legend/Cobertura_tierra_5_2.png" /> Mosaico de pastos con espacios naturales<br />\
    <img src="styles/legend/Cobertura_tierra_5_3.png" /> Pastos arbolados<br />\
    <img src="styles/legend/Cobertura_tierra_5_4.png" /> Pastos enmalezados<br />\
    <img src="styles/legend/Cobertura_tierra_5_5.png" /> Pastos limpios<br />\
    <img src="styles/legend/Cobertura_tierra_5_6.png" /> Tejido urbano continuo<br />\
    <img src="styles/legend/Cobertura_tierra_5_7.png" /> Turberas<br />\
    <img src="styles/legend/Cobertura_tierra_5_8.png" /> Vegetacion acuatica sobre cuerpos de agua<br />\
    <img src="styles/legend/Cobertura_tierra_5_9.png" /> Vegetacion secundaria o en transicion<br />\
    <img src="styles/legend/Cobertura_tierra_5_10.png" /> Zonas arenosas naturales<br />\
    <img src="styles/legend/Cobertura_tierra_5_11.png" /> Zonas Pantanosas<br />' });
var format_Cauce_principal_6 = new ol.format.GeoJSON();
var features_Cauce_principal_6 = format_Cauce_principal_6.readFeatures(json_Cauce_principal_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cauce_principal_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cauce_principal_6.addFeatures(features_Cauce_principal_6);
var lyr_Cauce_principal_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cauce_principal_6, 
                style: style_Cauce_principal_6,
                popuplayertitle: 'Cauce_principal',
                interactive: true,
                title: '<img src="styles/legend/Cauce_principal_6.png" /> Cauce_principal'
            });
var format_Delimitacion_rio_7 = new ol.format.GeoJSON();
var features_Delimitacion_rio_7 = format_Delimitacion_rio_7.readFeatures(json_Delimitacion_rio_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Delimitacion_rio_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Delimitacion_rio_7.addFeatures(features_Delimitacion_rio_7);
var lyr_Delimitacion_rio_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Delimitacion_rio_7, 
                style: style_Delimitacion_rio_7,
                popuplayertitle: 'Delimitacion_rio',
                interactive: true,
                title: '<img src="styles/legend/Delimitacion_rio_7.png" /> Delimitacion_rio'
            });
var format_Zona_Estudio_8 = new ol.format.GeoJSON();
var features_Zona_Estudio_8 = format_Zona_Estudio_8.readFeatures(json_Zona_Estudio_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zona_Estudio_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zona_Estudio_8.addFeatures(features_Zona_Estudio_8);
var lyr_Zona_Estudio_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zona_Estudio_8, 
                style: style_Zona_Estudio_8,
                popuplayertitle: 'Zona_Estudio',
                interactive: true,
                title: '<img src="styles/legend/Zona_Estudio_8.png" /> Zona_Estudio'
            });
var format_Cobertura_afectada_9 = new ol.format.GeoJSON();
var features_Cobertura_afectada_9 = format_Cobertura_afectada_9.readFeatures(json_Cobertura_afectada_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cobertura_afectada_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cobertura_afectada_9.addFeatures(features_Cobertura_afectada_9);
var lyr_Cobertura_afectada_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cobertura_afectada_9, 
                style: style_Cobertura_afectada_9,
                popuplayertitle: 'Cobertura_afectada',
                interactive: true,
                title: '<img src="styles/legend/Cobertura_afectada_9.png" /> Cobertura_afectada'
            });
var format_Referencias_asentamientos_10 = new ol.format.GeoJSON();
var features_Referencias_asentamientos_10 = format_Referencias_asentamientos_10.readFeatures(json_Referencias_asentamientos_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Referencias_asentamientos_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Referencias_asentamientos_10.addFeatures(features_Referencias_asentamientos_10);
var lyr_Referencias_asentamientos_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Referencias_asentamientos_10, 
                style: style_Referencias_asentamientos_10,
                popuplayertitle: 'Referencias_asentamientos',
                interactive: true,
                title: '<img src="styles/legend/Referencias_asentamientos_10.png" /> Referencias_asentamientos'
            });

lyr_GoogleSatellite_0.setVisible(false);lyr_ESRIGraylight_1.setVisible(true);lyr_ESRIGraydark_2.setVisible(false);lyr_Islas_fluviales_3.setVisible(true);lyr_Cuerpos_aguas_lenticos_4.setVisible(true);lyr_Cobertura_tierra_5.setVisible(true);lyr_Cauce_principal_6.setVisible(true);lyr_Delimitacion_rio_7.setVisible(true);lyr_Zona_Estudio_8.setVisible(true);lyr_Cobertura_afectada_9.setVisible(true);lyr_Referencias_asentamientos_10.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ESRIGraylight_1,lyr_ESRIGraydark_2,lyr_Islas_fluviales_3,lyr_Cuerpos_aguas_lenticos_4,lyr_Cobertura_tierra_5,lyr_Cauce_principal_6,lyr_Delimitacion_rio_7,lyr_Zona_Estudio_8,lyr_Cobertura_afectada_9,lyr_Referencias_asentamientos_10];
lyr_Islas_fluviales_3.set('fieldAliases', {'id': 'id', 'Area_ha': 'Area_ha', 'Nombre': 'Nombre', 'Ano': 'Ano', });
lyr_Cuerpos_aguas_lenticos_4.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'Area_ha': 'Area_ha', 'ano': 'ano', });
lyr_Cobertura_tierra_5.set('fieldAliases', {'objectid': 'objectid', 'apoyo': 'apoyo', 'cambio': 'cambio', 'confiabili': 'confiabili', 'insumo': 'insumo', 'cod': 'cod', 'Tipo': 'Tipo', 'st_length(': 'st_length(', 'Area_ha': 'Area_ha', });
lyr_Cauce_principal_6.set('fieldAliases', {'id': 'id', 'Area_ha': 'Area_ha', 'Nombre': 'Nombre', 'Ano': 'Ano', });
lyr_Delimitacion_rio_7.set('fieldAliases', {'id': 'id', 'Ribera': 'Ribera', 'Long_km': 'Long_km', 'Ano': 'Ano', });
lyr_Zona_Estudio_8.set('fieldAliases', {'Id': 'Id', 'Zona': 'Zona', 'Area_ha': 'Area_ha', });
lyr_Cobertura_afectada_9.set('fieldAliases', {'Area_ha': 'Area_ha', 'cod': 'cod', 'leyenda_3n': 'leyenda_3n', });
lyr_Referencias_asentamientos_10.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', });
lyr_Islas_fluviales_3.set('fieldImages', {'id': 'TextEdit', 'Area_ha': 'TextEdit', 'Nombre': 'TextEdit', 'Ano': '', });
lyr_Cuerpos_aguas_lenticos_4.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', 'Area_ha': 'TextEdit', 'ano': 'TextEdit', });
lyr_Cobertura_tierra_5.set('fieldImages', {'objectid': 'TextEdit', 'apoyo': 'TextEdit', 'cambio': 'TextEdit', 'confiabili': 'TextEdit', 'insumo': 'TextEdit', 'cod': 'TextEdit', 'Tipo': 'TextEdit', 'st_length(': 'TextEdit', 'Area_ha': 'TextEdit', });
lyr_Cauce_principal_6.set('fieldImages', {'id': 'TextEdit', 'Area_ha': 'TextEdit', 'Nombre': 'TextEdit', 'Ano': 'TextEdit', });
lyr_Delimitacion_rio_7.set('fieldImages', {'id': 'TextEdit', 'Ribera': 'TextEdit', 'Long_km': 'TextEdit', 'Ano': '', });
lyr_Zona_Estudio_8.set('fieldImages', {'Id': 'Range', 'Zona': 'TextEdit', 'Area_ha': 'TextEdit', });
lyr_Cobertura_afectada_9.set('fieldImages', {'Area_ha': 'TextEdit', 'cod': 'TextEdit', 'leyenda_3n': 'TextEdit', });
lyr_Referencias_asentamientos_10.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', });
lyr_Islas_fluviales_3.set('fieldLabels', {'id': 'hidden field', 'Area_ha': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'Ano': 'hidden field', });
lyr_Cuerpos_aguas_lenticos_4.set('fieldLabels', {'id': 'hidden field', 'Nombre': 'inline label - visible with data', 'Area_ha': 'inline label - visible with data', 'ano': 'hidden field', });
lyr_Cobertura_tierra_5.set('fieldLabels', {'objectid': 'hidden field', 'apoyo': 'hidden field', 'cambio': 'hidden field', 'confiabili': 'hidden field', 'insumo': 'hidden field', 'cod': 'hidden field', 'Tipo': 'inline label - visible with data', 'st_length(': 'hidden field', 'Area_ha': 'inline label - visible with data', });
lyr_Cauce_principal_6.set('fieldLabels', {'id': 'hidden field', 'Area_ha': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'Ano': 'hidden field', });
lyr_Delimitacion_rio_7.set('fieldLabels', {'id': 'hidden field', 'Ribera': 'no label', 'Long_km': 'inline label - visible with data', 'Ano': 'hidden field', });
lyr_Zona_Estudio_8.set('fieldLabels', {'Id': 'hidden field', 'Zona': 'hidden field', 'Area_ha': 'inline label - visible with data', });
lyr_Cobertura_afectada_9.set('fieldLabels', {'Area_ha': 'inline label - visible with data', 'cod': 'hidden field', 'leyenda_3n': 'hidden field', });
lyr_Referencias_asentamientos_10.set('fieldLabels', {'id': 'hidden field', 'Nombre': 'inline label - visible with data', });
lyr_Referencias_asentamientos_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});