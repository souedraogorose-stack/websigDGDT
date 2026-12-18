var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_InfrastructuresEducatives_1 = new ol.format.GeoJSON();
var features_InfrastructuresEducatives_1 = format_InfrastructuresEducatives_1.readFeatures(json_InfrastructuresEducatives_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InfrastructuresEducatives_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InfrastructuresEducatives_1.addFeatures(features_InfrastructuresEducatives_1);
var lyr_InfrastructuresEducatives_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InfrastructuresEducatives_1, 
                style: style_InfrastructuresEducatives_1,
                popuplayertitle: 'Infrastructures Educatives',
                interactive: true,
    title: 'Infrastructures Educatives<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_0.png" /> CEBNF/CPAF<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_1.png" /> CEG<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_2.png" /> Centre de formation<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_3.png" /> Complexe scolaire<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_4.png" /> Ecole franco-arabe/médersa<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_5.png" /> Ecole primaire<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_6.png" /> Institut ou école supérieure<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_7.png" /> Lycée d’enseignement général<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_8.png" /> Lycée technique/professionnel<br />\
    <img src="styles/legend/InfrastructuresEducatives_1_9.png" /> Préscolaire<br />' });

lyr_communes_bf_0.setVisible(true);lyr_InfrastructuresEducatives_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_InfrastructuresEducatives_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'ind_nb_points_eau': 'ind_nb_points_eau', 'ind_menages_2025_fictif': 'ind_menages_2025_fictif', });
lyr_InfrastructuresEducatives_1.set('fieldAliases', {'Région': 'Région', 'province': 'province', 'Région_1': 'Région_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Précision': 'Précision', 'Sources financement': 'Sources financement', 'Disponibilité électricité': 'Disponibilité électricité', 'Disponibilité eau potable': 'Disponibilité eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'ind_nb_points_eau': 'Range', 'ind_menages_2025_fictif': 'Range', });
lyr_InfrastructuresEducatives_1.set('fieldImages', {'Région': 'TextEdit', 'province': 'TextEdit', 'Région_1': 'TextEdit', 'Commune': 'TextEdit', 'Arrondissement': 'TextEdit', 'Villages': 'TextEdit', 'Nom de Infrastructures': 'TextEdit', 'Nom complet de l\'infrastructure': 'TextEdit', 'Categorie Infrastructure': 'TextEdit', 'Etat infrastructure': 'TextEdit', 'Accessibilite physique': 'TextEdit', 'Fonctionnalite': 'TextEdit', 'Materiaux_construction': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Précision': 'TextEdit', 'Sources financement': 'TextEdit', 'Disponibilité électricité': 'TextEdit', 'Disponibilité eau potable': 'TextEdit', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'no label', 'code_com': 'no label', 'nom': 'no label', 'province': 'no label', 'ind_nb_points_eau': 'no label', 'ind_menages_2025_fictif': 'no label', });
lyr_InfrastructuresEducatives_1.set('fieldLabels', {'Région': 'no label', 'province': 'no label', 'Région_1': 'no label', 'Commune': 'no label', 'Arrondissement': 'no label', 'Villages': 'no label', 'Nom de Infrastructures': 'no label', 'Nom complet de l\'infrastructure': 'no label', 'Categorie Infrastructure': 'no label', 'Etat infrastructure': 'no label', 'Accessibilite physique': 'no label', 'Fonctionnalite': 'no label', 'Materiaux_construction': 'no label', 'Latitude': 'hidden field', 'Longitude': 'no label', 'Altitude': 'no label', 'Précision': 'no label', 'Sources financement': 'no label', 'Disponibilité électricité': 'no label', 'Disponibilité eau potable': 'no label', });
lyr_InfrastructuresEducatives_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});