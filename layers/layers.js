ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2154").setExtent([486544.000000, 6760599.414769, 495253.400000, 6774358.900000]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'className':'fond-carte',
            'cacheSize': 1024,
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
                transition: 0,
                maxZoom: 20
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'className':'fond-carte',
            'cacheSize': 1024,
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
                transition: 0,
                maxZoom: 21
            })
        });

        var lyr_WorldTopoMap_2 = new ol.layer.Tile({
            'title': 'ESRI World Topographic Map',
            'type':'base',
            'className':'fond-carte',
            'cacheSize': 1024,
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
                transition: 0,
                maxZoom: 19
            })
        });
var format_Occupationdessolsen2019_3 = new ol.format.GeoJSON();
var features_Occupationdessolsen2019_3 = format_Occupationdessolsen2019_3.readFeatures(json_Occupationdessolsen2019_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Occupationdessolsen2019_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Occupationdessolsen2019_3.addFeatures(features_Occupationdessolsen2019_3);
var lyr_Occupationdessolsen2019_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Occupationdessolsen2019_3, 
                style: style_Occupationdessolsen2019_3,
                popuplayertitle: 'Occupation du sol en 2019',
                interactive: true,
    title: 'Occupation du sol en 2019<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_0.png" /> Activités économiques / services / équipements / vie collective<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_1.png" /> Eau<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_2.png" /> Espaces arborés<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_3.png" /> Habitat / résidentiel<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_4.png" /> Pelouses / herbes / prairies<br />\
    <img src="styles/legend/Occupationdessolsen2019_3_5.png" /> Surfaces artificialisées (routes, parkings, etc.)<br />' });
var format_Occupationdessolsen1969_4 = new ol.format.GeoJSON();
var features_Occupationdessolsen1969_4 = format_Occupationdessolsen1969_4.readFeatures(json_Occupationdessolsen1969_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Occupationdessolsen1969_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Occupationdessolsen1969_4.addFeatures(features_Occupationdessolsen1969_4);
var lyr_Occupationdessolsen1969_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Occupationdessolsen1969_4, 
                style: style_Occupationdessolsen1969_4,
                popuplayertitle: 'Occupation du sol en 1969',
                interactive: true,
    title: 'Occupation du sol en 1969<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_0.png" /> Activités économiques / services / équipements / vie collective<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_1.png" /> Agriculture<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_2.png" /> Eau<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_3.png" /> Espaces arborés<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_4.png" /> Habitat / résidentiel<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_5.png" /> Pelouses / herbes / prairies<br />\
    <img src="styles/legend/Occupationdessolsen1969_4_6.png" /> Surfaces artificialisées (routes, parkings, etc.)<br />' });
var format_tampon_5 = new ol.format.GeoJSON();
var features_tampon_5 = format_tampon_5.readFeatures(json_tampon_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tampon_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tampon_5.addFeatures(features_tampon_5);
var lyr_tampon_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tampon_5, 
                style: style_tampon_5,
                popuplayertitle: 'Zone tampon de 500 m de rayon',
                interactive: false,
                title: '<img src="styles/legend/tampon_5.png" /> Zone tampon de 500 m de rayon'
            });
var format_PourcentagedeparcsparIRIS_6 = new ol.format.GeoJSON();
var features_PourcentagedeparcsparIRIS_6 = format_PourcentagedeparcsparIRIS_6.readFeatures(json_PourcentagedeparcsparIRIS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PourcentagedeparcsparIRIS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PourcentagedeparcsparIRIS_6.addFeatures(features_PourcentagedeparcsparIRIS_6);
var lyr_PourcentagedeparcsparIRIS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PourcentagedeparcsparIRIS_6, 
                style: style_PourcentagedeparcsparIRIS_6,
                popuplayertitle: 'Part de la superficie occupée par des parcs',
                interactive: true,
    title: 'Part de la superficie occupée par des parcs<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_0.png" /> 0 - 3,2 %<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_1.png" /> 3,2 - 8,9 %<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_2.png" /> 8,9 - 18,5 %<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_3.png" /> 18,5 - 57,9 %<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_4.png" /> 57,9 - 94,7 %<br />\
    <img src="styles/legend/PourcentagedeparcsparIRIS_6_5.png" /> Pas de présence de parcs<br />' });
var format_LeMans_7 = new ol.format.GeoJSON();
var features_LeMans_7 = format_LeMans_7.readFeatures(json_LeMans_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeMans_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeMans_7.addFeatures(features_LeMans_7);
var lyr_LeMans_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeMans_7, 
                style: style_LeMans_7,
                popuplayertitle: 'Commune du Mans',
                interactive: false,
                title: '<img src="styles/legend/LeMans_7.png" /> Commune du Mans'
            });
var format_DensitdepopulationparIRIS_8 = new ol.format.GeoJSON();
var features_DensitdepopulationparIRIS_8 = format_DensitdepopulationparIRIS_8.readFeatures(json_DensitdepopulationparIRIS_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DensitdepopulationparIRIS_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DensitdepopulationparIRIS_8.addFeatures(features_DensitdepopulationparIRIS_8);
var lyr_DensitdepopulationparIRIS_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DensitdepopulationparIRIS_8, 
                style: style_DensitdepopulationparIRIS_8,
                popuplayertitle: 'Densité de population par IRIS',
                interactive: true,
    title: 'Densité de population par IRIS<br />\
    <img src="styles/legend/DensitdepopulationparIRIS_8_0.png" /> 5 - 919 hab/km²<br />\
    <img src="styles/legend/DensitdepopulationparIRIS_8_1.png" /> 919 - 3558 hab/km²<br />\
    <img src="styles/legend/DensitdepopulationparIRIS_8_2.png" /> 3558 - 6485 hab/km²<br />\
    <img src="styles/legend/DensitdepopulationparIRIS_8_3.png" /> 6485 - 9047 hab/km²<br />\
    <img src="styles/legend/DensitdepopulationparIRIS_8_4.png" /> 9047 - 12226 hab/km²<br />' });
var format_LeMans_9 = new ol.format.GeoJSON();
var features_LeMans_9 = format_LeMans_9.readFeatures(json_LeMans_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeMans_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeMans_9.addFeatures(features_LeMans_9);
var lyr_LeMans_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeMans_9, 
                style: style_LeMans_9,
                popuplayertitle: 'Commune du Mans',
                interactive: false,
                title: '<img src="styles/legend/LeMans_9.png" /> Commune du Mans'
            });
var format_CLC5classes_10 = new ol.format.GeoJSON();
var features_CLC5classes_10 = format_CLC5classes_10.readFeatures(json_CLC5classes_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CLC5classes_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CLC5classes_10.addFeatures(features_CLC5classes_10);
var lyr_CLC5classes_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CLC5classes_10, 
                style: style_CLC5classes_10,
                popuplayertitle: 'Occupation du sol (CLC, 5 classes)',
                interactive: true,
    title: 'Occupation du sol (CLC, 5 classes)<br />\
    <img src="styles/legend/CLC5classes_10_0.png" /> Territoires artificialisés<br />\
    <img src="styles/legend/CLC5classes_10_1.png" /> Territoires agricoles<br />\
    <img src="styles/legend/CLC5classes_10_2.png" /> Forêts et milieux semi-naturels<br />' });
var format_PleAutomobileTechnologique_11 = new ol.format.GeoJSON();
var features_PleAutomobileTechnologique_11 = format_PleAutomobileTechnologique_11.readFeatures(json_PleAutomobileTechnologique_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PleAutomobileTechnologique_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PleAutomobileTechnologique_11.addFeatures(features_PleAutomobileTechnologique_11);
var lyr_PleAutomobileTechnologique_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PleAutomobileTechnologique_11, 
                style: style_PleAutomobileTechnologique_11,
                popuplayertitle: 'Pôle Automobile & Technologique',
                interactive: false,
    title: 'Pôle Automobile & Technologique<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_0.png" /> Antarès Arena<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_1.png" /> Boucle des 24h du Mans<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_2.png" /> Circuit Bugatti<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_3.png" /> Circuit International de Karting<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_4.png" /> Circuit Maison-Blanche<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_5.png" /> Circuit de karting Alain Prost amateur<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_6.png" /> Circuit de karting Alain Prost professionnel<br />\
    <img src="styles/legend/PleAutomobileTechnologique_11_7.png" /> Technoparc des Hunaudières<br />' });
var format_Centreville_12 = new ol.format.GeoJSON();
var features_Centreville_12 = format_Centreville_12.readFeatures(json_Centreville_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centreville_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centreville_12.addFeatures(features_Centreville_12);
var lyr_Centreville_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centreville_12, 
                style: style_Centreville_12,
                popuplayertitle: 'Centre-ville',
                interactive: false,
                title: '<img src="styles/legend/Centreville_12.png" /> Centre-ville'
            });
var format_CitPlantagent_13 = new ol.format.GeoJSON();
var features_CitPlantagent_13 = format_CitPlantagent_13.readFeatures(json_CitPlantagent_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CitPlantagent_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CitPlantagent_13.addFeatures(features_CitPlantagent_13);
var lyr_CitPlantagent_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CitPlantagent_13, 
                style: style_CitPlantagent_13,
                popuplayertitle: 'Cité Plantagenêt',
                interactive: false,
                title: '<img src="styles/legend/CitPlantagent_13.png" /> Cité Plantagenêt'
            });
var format_Coursdeauprincipaux_14 = new ol.format.GeoJSON();
var features_Coursdeauprincipaux_14 = format_Coursdeauprincipaux_14.readFeatures(json_Coursdeauprincipaux_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Coursdeauprincipaux_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Coursdeauprincipaux_14.addFeatures(features_Coursdeauprincipaux_14);
var lyr_Coursdeauprincipaux_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Coursdeauprincipaux_14, 
                style: style_Coursdeauprincipaux_14,
                popuplayertitle: 'Cours d\'eau principaux',
                interactive: true,
    title: 'Cours d\'eau principaux<br />\
    <img src="styles/legend/Coursdeauprincipaux_14_0.png" /> L\'Huisne<br />\
    <img src="styles/legend/Coursdeauprincipaux_14_1.png" /> La Sarthe<br />' });
var format_Aroport_15 = new ol.format.GeoJSON();
var features_Aroport_15 = format_Aroport_15.readFeatures(json_Aroport_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aroport_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aroport_15.addFeatures(features_Aroport_15);
var lyr_Aroport_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aroport_15, 
                style: style_Aroport_15,
                popuplayertitle: 'Aéroport',
                interactive: false,
                title: '<img src="styles/legend/Aroport_15.png" /> Aéroport'
            });
var format_Routesimportantes_16 = new ol.format.GeoJSON();
var features_Routesimportantes_16 = format_Routesimportantes_16.readFeatures(json_Routesimportantes_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Routesimportantes_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Routesimportantes_16.addFeatures(features_Routesimportantes_16);
var lyr_Routesimportantes_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Routesimportantes_16, 
                style: style_Routesimportantes_16,
                popuplayertitle: 'Routes importantes',
                interactive: false,
                title: '<img src="styles/legend/Routesimportantes_16.png" /> Routes importantes'
            });
var format_Voiesdetrain_17 = new ol.format.GeoJSON();
var features_Voiesdetrain_17 = format_Voiesdetrain_17.readFeatures(json_Voiesdetrain_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Voiesdetrain_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Voiesdetrain_17.addFeatures(features_Voiesdetrain_17);
var lyr_Voiesdetrain_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Voiesdetrain_17, 
                style: style_Voiesdetrain_17,
                popuplayertitle: 'Voies de train',
                interactive: false,
                title: '<img src="styles/legend/Voiesdetrain_17.png" /> Voies de train'
            });
var format_Voiesdetramway_18 = new ol.format.GeoJSON();
var features_Voiesdetramway_18 = format_Voiesdetramway_18.readFeatures(json_Voiesdetramway_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Voiesdetramway_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Voiesdetramway_18.addFeatures(features_Voiesdetramway_18);
var lyr_Voiesdetramway_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Voiesdetramway_18, 
                style: style_Voiesdetramway_18,
                popuplayertitle: 'Voies de tramway',
                interactive: false,
                title: '<img src="styles/legend/Voiesdetramway_18.png" /> Voies de tramway'
            });
var format_Arrtsdetramway_19 = new ol.format.GeoJSON();
var features_Arrtsdetramway_19 = format_Arrtsdetramway_19.readFeatures(json_Arrtsdetramway_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Arrtsdetramway_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Arrtsdetramway_19.addFeatures(features_Arrtsdetramway_19);
var lyr_Arrtsdetramway_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Arrtsdetramway_19, 
                style: style_Arrtsdetramway_19,
                popuplayertitle: 'Arrêts de tramway',
                interactive: false,
                title: '<img src="styles/legend/Arrtsdetramway_19.png" /> Arrêts de tramway'
            });
var format_GareSNCF_20 = new ol.format.GeoJSON();
var features_GareSNCF_20 = format_GareSNCF_20.readFeatures(json_GareSNCF_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GareSNCF_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GareSNCF_20.addFeatures(features_GareSNCF_20);
var lyr_GareSNCF_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GareSNCF_20, 
                style: style_GareSNCF_20,
                popuplayertitle: 'Gare SNCF',
                interactive: false,
                title: '<img src="styles/legend/GareSNCF_20.png" /> Gare SNCF'
            });
var format_Mairie_21 = new ol.format.GeoJSON();
var features_Mairie_21 = format_Mairie_21.readFeatures(json_Mairie_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mairie_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mairie_21.addFeatures(features_Mairie_21);
var lyr_Mairie_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mairie_21, 
                style: style_Mairie_21,
                popuplayertitle: 'Mairie',
                interactive: false,
                title: '<img src="styles/legend/Mairie_21.png" /> Mairie'
            });
var format_LeMans_22 = new ol.format.GeoJSON();
var features_LeMans_22 = format_LeMans_22.readFeatures(json_LeMans_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeMans_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeMans_22.addFeatures(features_LeMans_22);
var lyr_LeMans_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeMans_22, 
                style: style_LeMans_22,
                popuplayertitle: 'Commune du Mans',
                interactive: false,
                title: '<img src="styles/legend/LeMans_22.png" /> Commune du Mans'
            });
var group_Exercice1 = new ol.layer.Group({
                                layers: [lyr_CLC5classes_10,lyr_PleAutomobileTechnologique_11,lyr_Centreville_12,lyr_CitPlantagent_13,lyr_Coursdeauprincipaux_14,lyr_Aroport_15,lyr_Routesimportantes_16,lyr_Voiesdetrain_17,lyr_Voiesdetramway_18,lyr_Arrtsdetramway_19,lyr_GareSNCF_20,lyr_Mairie_21,lyr_LeMans_22,],
                                fold: 'open',
                                title: 'Exercice 1'});
var group_Exercice2 = new ol.layer.Group({
                                layers: [lyr_DensitdepopulationparIRIS_8,lyr_LeMans_9,],
                                fold: 'open',
                                title: 'Exercice 2'});
var group_Exercice3 = new ol.layer.Group({
                                layers: [lyr_PourcentagedeparcsparIRIS_6,lyr_LeMans_7,],
                                fold: 'open',
                                title: 'Exercice 3'});
var group_Exercice5 = new ol.layer.Group({
                                layers: [lyr_Occupationdessolsen2019_3,lyr_Occupationdessolsen1969_4,lyr_tampon_5,],
                                fold: 'open',
                                title: 'Exercice 5'});
var group_Fondsdecarte = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,lyr_GoogleMaps_1,lyr_WorldTopoMap_2,],
                                fold: 'open',
                                title: 'Fonds de carte'});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_WorldTopoMap_2.setVisible(true);lyr_Occupationdessolsen2019_3.setVisible(true);lyr_Occupationdessolsen1969_4.setVisible(true);lyr_tampon_5.setVisible(true);lyr_PourcentagedeparcsparIRIS_6.setVisible(true);lyr_LeMans_7.setVisible(true);lyr_DensitdepopulationparIRIS_8.setVisible(true);lyr_LeMans_9.setVisible(true);lyr_CLC5classes_10.setVisible(true);lyr_PleAutomobileTechnologique_11.setVisible(true);lyr_Centreville_12.setVisible(true);lyr_CitPlantagent_13.setVisible(true);lyr_Coursdeauprincipaux_14.setVisible(true);lyr_Aroport_15.setVisible(true);lyr_Routesimportantes_16.setVisible(true);lyr_Voiesdetrain_17.setVisible(true);lyr_Voiesdetramway_18.setVisible(true);lyr_Arrtsdetramway_19.setVisible(true);lyr_GareSNCF_20.setVisible(true);lyr_Mairie_21.setVisible(true);lyr_LeMans_22.setVisible(true);
var layersList = [group_Fondsdecarte,group_Exercice5,group_Exercice3,group_Exercice2,group_Exercice1];
lyr_Occupationdessolsen2019_3.set('fieldAliases', {'id': 'id', 'Classe': 'Classe', 'Pct_superf': 'Pct_superf', 'Superf': 'Superf', 'Superficie': 'Superficie', 'Proportion': 'Proportion', });
lyr_Occupationdessolsen1969_4.set('fieldAliases', {'id': 'id', 'Classe': 'Classe', 'Pct_superf': 'Pct_superf', 'Superf': 'Superf', 'Superficie': 'Superficie', 'Proportion': 'Proportion', });
lyr_tampon_5.set('fieldAliases', {'id': 'id', });
lyr_PourcentagedeparcsparIRIS_6.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_insee': 'code_insee', 'nom_commun': 'nom_commun', 'iris': 'iris', 'code_iris': 'code_iris', 'nom_iris': 'nom_iris', 'type_iris': 'type_iris', 'aireirisha': 'aireirisha', 'ID': 'ID', 'CATEGORIE': 'CATEGORIE', 'NATURE': 'NATURE', 'NAT_DETAIL': 'NAT_DETAIL', 'TOPONYME': 'TOPONYME', 'STATUT_TOP': 'STATUT_TOP', 'IMPORTANCE': 'IMPORTANCE', 'FICTIF': 'FICTIF', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'INSEE_COM': 'INSEE_COM', 'NOM_COM': 'NOM_COM', 'CODE_POST': 'CODE_POST', 'ID_BAN': 'ID_BAN', 'NOMCOMMERC': 'NOMCOMMERC', 'ID_BAN_ODO': 'ID_BAN_ODO', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'leisure': 'leisure', 'operator_t': 'operator_t', 'operator': 'operator', 'garden_sty': 'garden_sty', 'amenity': 'amenity', 'surface': 'surface', 'highway': 'highway', 'website': 'website', 'barrier': 'barrier', 'landuse': 'landuse', 'level': 'level', 'layer': 'layer', 'descriptio': 'descriptio', 'wall': 'wall', 'building': 'building', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'name': 'name', 'garden_typ': 'garden_typ', 'fee': 'fee', 'access': 'access', 'type': 'type', 'landcover': 'landcover', 'parking': 'parking', 'wheelchair': 'wheelchair', 'natural': 'natural', 'wikimedia_': 'wikimedia_', 'ref_FR_FAN': 'ref_FR_FAN', 'place': 'place', 'start_date': 'start_date', 'school_FR': 'school_FR', 'ref_UAI': 'ref_UAI', 'name_etymo': 'name_etymo', 'name_ety_1': 'name_ety_1', 'addr_stree': 'addr_stree', 'addr_postc': 'addr_postc', 'addr_city': 'addr_city', 'alt_name': 'alt_name', 'opening_ho': 'opening_ho', 'path': 'path', 'fid_2': 'fid_2', 'cleabs_2': 'cleabs_2', 'code_ins_1': 'code_ins_1', 'nom_comm_1': 'nom_comm_1', 'iris_2': 'iris_2', 'code_iris_': 'code_iris_', 'nom_iris_2': 'nom_iris_2', 'type_iris_': 'type_iris_', 'aireiris_1': 'aireiris_1', 'aireparcha': 'aireparcha', 'pct_parcs': 'pct_parcs', 'Superficie': 'Superficie', 'Proportion': 'Proportion', 'SuperfIris': 'SuperfIris', });
lyr_LeMans_7.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_offici': 'nom_offici', 'nom_offi_1': 'nom_offi_1', 'statut': 'statut', 'code_insee': 'code_insee', 'population': 'population', 'date_du_re': 'date_du_re', 'organisme_': 'organisme_', 'code_ins_1': 'code_ins_1', 'code_ins_2': 'code_ins_2', 'code_ins_3': 'code_ins_3', 'code_ins_4': 'code_ins_4', 'codes_sire': 'codes_sire', 'code_siren': 'code_siren', 'code_posta': 'code_posta', 'superficie': 'superficie', });
lyr_DensitdepopulationparIRIS_8.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_insee': 'code_insee', 'nom_commun': 'nom_commun', 'iris': 'iris', 'code_iris': 'code_iris', 'nom_iris': 'nom_iris', 'type_iris': 'type_iris', 'Population': 'Population', 'DensitePop': 'DensitePop', 'Superf': 'Superf', 'Densite': 'Densite', 'SuperfIris': 'SuperfIris', });
lyr_LeMans_9.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_offici': 'nom_offici', 'nom_offi_1': 'nom_offi_1', 'statut': 'statut', 'code_insee': 'code_insee', 'population': 'population', 'date_du_re': 'date_du_re', 'organisme_': 'organisme_', 'code_ins_1': 'code_ins_1', 'code_ins_2': 'code_ins_2', 'code_ins_3': 'code_ins_3', 'code_ins_4': 'code_ins_4', 'codes_sire': 'codes_sire', 'code_siren': 'code_siren', 'code_posta': 'code_posta', 'superficie': 'superficie', });
lyr_CLC5classes_10.set('fieldAliases', {'ID': 'ID', 'CODE_18': 'CODE_18', 'AREA_HA': 'AREA_HA', 'Palier1': 'Palier1', 'LIB_NIV1': 'LIB_NIV1', 'Superficie': 'Superficie', 'Libelle': 'Libelle', });
lyr_PleAutomobileTechnologique_11.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'CATEGORIE': 'CATEGORIE', 'NATURE': 'NATURE', 'NAT_DETAIL': 'NAT_DETAIL', 'TOPONYME': 'TOPONYME', 'STATUT_TOP': 'STATUT_TOP', 'IMPORTANCE': 'IMPORTANCE', 'FICTIF': 'FICTIF', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'INSEE_COM': 'INSEE_COM', 'NOM_COM': 'NOM_COM', 'CODE_POST': 'CODE_POST', 'ID_BAN': 'ID_BAN', 'NOMCOMMERC': 'NOMCOMMERC', 'ID_BAN_ODO': 'ID_BAN_ODO', 'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'tunnel': 'tunnel', 'width': 'width', 'access': 'access', 'name_en': 'name_en', 'layer': 'layer', 'bridge': 'bridge', 'maxspeed': 'maxspeed', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'surface': 'surface', 'lit': 'lit', 'lanes': 'lanes', 'sport': 'sport', 'oneway': 'oneway', 'alt_name': 'alt_name', 'path': 'path', 'couche': 'couche', });
lyr_Centreville_12.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_insee': 'code_insee', 'nom_commun': 'nom_commun', 'iris': 'iris', 'code_iris': 'code_iris', 'nom_iris': 'nom_iris', 'type_iris': 'type_iris', 'aireirisha': 'aireirisha', 'ID': 'ID', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', 'layer': 'layer', 'path': 'path', });
lyr_CitPlantagent_13.set('fieldAliases', {'FID': 'FID', 'ID': 'ID', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', });
lyr_Coursdeauprincipaux_14.set('fieldAliases', {'ID': 'ID', 'CODE_HYDRO': 'CODE_HYDRO', 'CODE_PAYS': 'CODE_PAYS', 'NATURE': 'NATURE', 'FICTIF': 'FICTIF', 'ETAT': 'ETAT', 'POS_SOL': 'POS_SOL', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'ACQU_ALTI': 'ACQU_ALTI', 'PREC_ALTI': 'PREC_ALTI', 'SRC_COORD': 'SRC_COORD', 'SRC_ALTI': 'SRC_ALTI', 'STATUT': 'STATUT', 'PERSISTANC': 'PERSISTANC', 'FOSSE': 'FOSSE', 'NAVIGABL': 'NAVIGABL', 'SALINITE': 'SALINITE', 'NUM_ORDRE': 'NUM_ORDRE', 'CLA_ORDRE': 'CLA_ORDRE', 'ORIGINE': 'ORIGINE', 'PER_ORDRE': 'PER_ORDRE', 'SENS_ECOUL': 'SENS_ECOUL', 'RES_COULAN': 'RES_COULAN', 'TRACECONNU': 'TRACECONNU', 'LARGEUR': 'LARGEUR', 'BRAS': 'BRAS', 'COMMENT': 'COMMENT', 'CODE_CARTH': 'CODE_CARTH', 'IPE': 'IPE', 'ID_IPE': 'ID_IPE', 'ID_C_EAU': 'ID_C_EAU', 'ID_ND_INI': 'ID_ND_INI', 'ID_ND_FIN': 'ID_ND_FIN', 'ID_S_HYDRO': 'ID_S_HYDRO', 'ID_ENT_TR': 'ID_ENT_TR', 'NOM_C_EAU': 'NOM_C_EAU', 'NOM_ENT_TR': 'NOM_ENT_TR', });
lyr_Aroport_15.set('fieldAliases', {'ID': 'ID', 'CATEGORIE': 'CATEGORIE', 'NATURE': 'NATURE', 'USAGE': 'USAGE', 'TOPONYME': 'TOPONYME', 'STATUT_TOP': 'STATUT_TOP', 'FICTIF': 'FICTIF', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'ALTITUDE': 'ALTITUDE', 'CODE_ICAO': 'CODE_ICAO', 'CODE_IATA': 'CODE_IATA', });
lyr_Routesimportantes_16.set('fieldAliases', {'ID': 'ID', 'NATURE': 'NATURE', 'NOM_COLL_G': 'NOM_COLL_G', 'NOM_COLL_D': 'NOM_COLL_D', 'IMPORTANCE': 'IMPORTANCE', 'FICTIF': 'FICTIF', 'POS_SOL': 'POS_SOL', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'ACQU_ALTI': 'ACQU_ALTI', 'PREC_ALTI': 'PREC_ALTI', 'NB_VOIES': 'NB_VOIES', 'LARGEUR': 'LARGEUR', 'IT_VERT': 'IT_VERT', 'PRIVE': 'PRIVE', 'SENS': 'SENS', 'BUS': 'BUS', 'URBAIN': 'URBAIN', 'VIT_MOY_VL': 'VIT_MOY_VL', 'ACCES_VL': 'ACCES_VL', 'ACCES_PED': 'ACCES_PED', 'FERMETURE': 'FERMETURE', 'NAT_RESTR': 'NAT_RESTR', 'RESTR_H': 'RESTR_H', 'RESTR_P': 'RESTR_P', 'RESTR_PPE': 'RESTR_PPE', 'RESTR_LAR': 'RESTR_LAR', 'RESTR_LON': 'RESTR_LON', 'RESTR_MAT': 'RESTR_MAT', 'BORNEDEB_G': 'BORNEDEB_G', 'BORNEDEB_D': 'BORNEDEB_D', 'BORNEFIN_G': 'BORNEFIN_G', 'BORNEFIN_D': 'BORNEFIN_D', 'INSEECOM_G': 'INSEECOM_G', 'INSEECOM_D': 'INSEECOM_D', 'ALIAS_G': 'ALIAS_G', 'ALIAS_D': 'ALIAS_D', 'DATE_SERV': 'DATE_SERV', 'ID_RN': 'ID_RN', 'ID_ITI': 'ID_ITI', 'NUMERO': 'NUMERO', 'NUM_EUROP': 'NUM_EUROP', 'CL_ADMIN': 'CL_ADMIN', 'GESTION': 'GESTION', 'TOPONYME': 'TOPONYME', 'ITI_CYCL': 'ITI_CYCL', 'VOIE_VERTE': 'VOIE_VERTE', 'NATURE_ITI': 'NATURE_ITI', 'NOM_ITI': 'NOM_ITI', 'DELESTAGE': 'DELESTAGE', 'SRC_BAN_G': 'SRC_BAN_G', 'SRC_BAN_D': 'SRC_BAN_D', 'NOM_BAN_G': 'NOM_BAN_G', 'NOM_BAN_D': 'NOM_BAN_D', 'LD_BAN_G': 'LD_BAN_G', 'LD_BAN_D': 'LD_BAN_D', 'ID_BAN_G': 'ID_BAN_G', 'ID_BAN_D': 'ID_BAN_D', 'SENS_CYC_G': 'SENS_CYC_G', 'SENS_CYC_D': 'SENS_CYC_D', 'CYCLABLE_G': 'CYCLABLE_G', 'CYCLABLE_D': 'CYCLABLE_D', 'RETOURDFCI': 'RETOURDFCI', 'GAB_DFCI': 'GAB_DFCI', 'IMPAS_DFCI': 'IMPAS_DFCI', 'NDET_DFCI': 'NDET_DFCI', 'OALIM_DFCI': 'OALIM_DFCI', 'PTMAX_DFCI': 'PTMAX_DFCI', 'PISTE_DFCI': 'PISTE_DFCI', 'DFCI_DEBRO': 'DFCI_DEBRO', 'DFCI_FOSSE': 'DFCI_FOSSE', 'SENS_DFCI': 'SENS_DFCI', 'TERR_DFCI': 'TERR_DFCI', 'VIT_DFCI': 'VIT_DFCI', 'CROIS_DFCI': 'CROIS_DFCI', 'CAT_DFCI': 'CAT_DFCI', 'VITESSE_CO': 'VITESSE_CO', 'ID_BAN_O_D': 'ID_BAN_O_D', 'ID_BAN_O_G': 'ID_BAN_O_G', });
lyr_Voiesdetrain_17.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'NATURE': 'NATURE', 'POS_SOL': 'POS_SOL', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'ACQU_ALTI': 'ACQU_ALTI', 'PREC_ALTI': 'PREC_ALTI', 'ELECTRIFIE': 'ELECTRIFIE', 'LARGEUR': 'LARGEUR', 'NB_VOIES': 'NB_VOIES', 'USAGE': 'USAGE', 'VITES_MAX': 'VITES_MAX', 'ID_VFN': 'ID_VFN', 'TOPONYME': 'TOPONYME', });
lyr_Voiesdetramway_18.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'railway': 'railway', 'foot': 'foot', 'name': 'name', 'covered': 'covered', 'service': 'service', 'tunnel': 'tunnel', 'cutting': 'cutting', 'psv': 'psv', 'oneway': 'oneway', 'lit': 'lit', 'lanes': 'lanes', 'highway': 'highway', 'bicycle': 'bicycle', 'access': 'access', 'maxspeed': 'maxspeed', 'bridge': 'bridge', 'passenger_': 'passenger_', 'layer': 'layer', 'voltage': 'voltage', 'usage': 'usage', 'surface': 'surface', 'operator': 'operator', 'gauge': 'gauge', 'frequency': 'frequency', 'electrifie': 'electrifie', });
lyr_Arrtsdetramway_19.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'railway': 'railway', 'surveillan': 'surveillan', 'surveill_1': 'surveill_1', 'man_made': 'man_made', 'crossing_i': 'crossing_i', 'crossing_b': 'crossing_b', 'vending': 'vending', 'crossing_l': 'crossing_l', 'bicycle': 'bicycle', 'highway': 'highway', 'old_name': 'old_name', 'railway_si': 'railway_si', 'supervised': 'supervised', 'maxheight': 'maxheight', 'crossing': 'crossing', 'wikidata': 'wikidata', 'wheelchair': 'wheelchair', 'tram': 'tram', 'tactile_pa': 'tactile_pa', 'shelter': 'shelter', 'route_ref': 'route_ref', 'ref_Setram': 'ref_Setram', 'public_tra': 'public_tra', 'operator': 'operator', 'name': 'name', 'gtfs_stop_': 'gtfs_stop_', 'gtfs_sto_1': 'gtfs_sto_1', 'check_date': 'check_date', 'bench': 'bench', 'amenity': 'amenity', 'crossing_1': 'crossing_1', });
lyr_GareSNCF_20.set('fieldAliases', {'MEAN_X': 'MEAN_X', 'MEAN_Y': 'MEAN_Y', });
lyr_Mairie_21.set('fieldAliases', {'ID': 'ID', 'CATEGORIE': 'CATEGORIE', 'NATURE': 'NATURE', 'NAT_DETAIL': 'NAT_DETAIL', 'TOPONYME': 'TOPONYME', 'STATUT_TOP': 'STATUT_TOP', 'IMPORTANCE': 'IMPORTANCE', 'FICTIF': 'FICTIF', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'ACQU_PLANI': 'ACQU_PLANI', 'PREC_PLANI': 'PREC_PLANI', 'INSEE_COM': 'INSEE_COM', 'NOM_COM': 'NOM_COM', 'CODE_POST': 'CODE_POST', 'ID_BAN': 'ID_BAN', 'NOMCOMMERC': 'NOMCOMMERC', 'ID_BAN_ODO': 'ID_BAN_ODO', });
lyr_LeMans_22.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_offici': 'nom_offici', 'nom_offi_1': 'nom_offi_1', 'statut': 'statut', 'code_insee': 'code_insee', 'population': 'population', 'date_du_re': 'date_du_re', 'organisme_': 'organisme_', 'code_ins_1': 'code_ins_1', 'code_ins_2': 'code_ins_2', 'code_ins_3': 'code_ins_3', 'code_ins_4': 'code_ins_4', 'codes_sire': 'codes_sire', 'code_siren': 'code_siren', 'code_posta': 'code_posta', 'superficie': 'superficie', });
lyr_Occupationdessolsen2019_3.set('fieldImages', {'id': 'TextEdit', 'Classe': 'TextEdit', 'Pct_superf': '', 'Superf': '', 'Superficie': '', 'Proportion': '', });
lyr_Occupationdessolsen1969_4.set('fieldImages', {'id': 'TextEdit', 'Classe': 'TextEdit', 'Pct_superf': '', 'Superf': '', 'Superficie': '', 'Proportion': '', });
lyr_tampon_5.set('fieldImages', {'id': 'TextEdit', });
lyr_PourcentagedeparcsparIRIS_6.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'code_insee': 'TextEdit', 'nom_commun': 'TextEdit', 'iris': 'TextEdit', 'code_iris': 'TextEdit', 'nom_iris': 'TextEdit', 'type_iris': 'TextEdit', 'aireirisha': 'TextEdit', 'ID': 'TextEdit', 'CATEGORIE': 'TextEdit', 'NATURE': 'TextEdit', 'NAT_DETAIL': 'TextEdit', 'TOPONYME': 'TextEdit', 'STATUT_TOP': 'TextEdit', 'IMPORTANCE': 'TextEdit', 'FICTIF': 'TextEdit', 'ETAT': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'ACQU_PLANI': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'INSEE_COM': 'TextEdit', 'NOM_COM': 'TextEdit', 'CODE_POST': 'TextEdit', 'ID_BAN': 'TextEdit', 'NOMCOMMERC': 'TextEdit', 'ID_BAN_ODO': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'leisure': 'TextEdit', 'operator_t': 'TextEdit', 'operator': 'TextEdit', 'garden_sty': 'TextEdit', 'amenity': 'TextEdit', 'surface': 'TextEdit', 'highway': 'TextEdit', 'website': 'TextEdit', 'barrier': 'TextEdit', 'landuse': 'TextEdit', 'level': 'TextEdit', 'layer': 'TextEdit', 'descriptio': 'TextEdit', 'wall': 'TextEdit', 'building': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'name': 'TextEdit', 'garden_typ': 'TextEdit', 'fee': 'TextEdit', 'access': 'TextEdit', 'type': 'TextEdit', 'landcover': 'TextEdit', 'parking': 'TextEdit', 'wheelchair': 'TextEdit', 'natural': 'TextEdit', 'wikimedia_': 'TextEdit', 'ref_FR_FAN': 'TextEdit', 'place': 'TextEdit', 'start_date': 'TextEdit', 'school_FR': 'TextEdit', 'ref_UAI': 'TextEdit', 'name_etymo': 'TextEdit', 'name_ety_1': 'TextEdit', 'addr_stree': 'TextEdit', 'addr_postc': 'TextEdit', 'addr_city': 'TextEdit', 'alt_name': 'TextEdit', 'opening_ho': 'TextEdit', 'path': 'TextEdit', 'fid_2': 'TextEdit', 'cleabs_2': 'TextEdit', 'code_ins_1': 'TextEdit', 'nom_comm_1': 'TextEdit', 'iris_2': 'TextEdit', 'code_iris_': 'TextEdit', 'nom_iris_2': 'TextEdit', 'type_iris_': 'TextEdit', 'aireiris_1': 'TextEdit', 'aireparcha': 'TextEdit', 'pct_parcs': 'TextEdit', 'Superficie': 'TextEdit', 'Proportion': 'TextEdit', 'SuperfIris': 'TextEdit', });
lyr_LeMans_7.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_offici': 'TextEdit', 'nom_offi_1': 'TextEdit', 'statut': 'TextEdit', 'code_insee': 'TextEdit', 'population': 'TextEdit', 'date_du_re': 'DateTime', 'organisme_': 'TextEdit', 'code_ins_1': 'TextEdit', 'code_ins_2': 'TextEdit', 'code_ins_3': 'TextEdit', 'code_ins_4': 'TextEdit', 'codes_sire': 'TextEdit', 'code_siren': 'TextEdit', 'code_posta': 'TextEdit', 'superficie': 'TextEdit', });
lyr_DensitdepopulationparIRIS_8.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'code_insee': 'TextEdit', 'nom_commun': 'TextEdit', 'iris': 'TextEdit', 'code_iris': 'TextEdit', 'nom_iris': 'TextEdit', 'type_iris': 'TextEdit', 'Population': 'TextEdit', 'DensitePop': 'TextEdit', 'Superf': 'TextEdit', 'Densite': 'TextEdit', 'SuperfIris': 'TextEdit', });
lyr_LeMans_9.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_offici': 'TextEdit', 'nom_offi_1': 'TextEdit', 'statut': 'TextEdit', 'code_insee': 'TextEdit', 'population': 'TextEdit', 'date_du_re': 'DateTime', 'organisme_': 'TextEdit', 'code_ins_1': 'TextEdit', 'code_ins_2': 'TextEdit', 'code_ins_3': 'TextEdit', 'code_ins_4': 'TextEdit', 'codes_sire': 'TextEdit', 'code_siren': 'TextEdit', 'code_posta': 'TextEdit', 'superficie': 'TextEdit', });
lyr_CLC5classes_10.set('fieldImages', {'ID': '', 'CODE_18': '', 'AREA_HA': '', 'Palier1': '', 'LIB_NIV1': '', 'Superficie': '', 'Libelle': '', });
lyr_PleAutomobileTechnologique_11.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'CATEGORIE': 'TextEdit', 'NATURE': 'TextEdit', 'NAT_DETAIL': 'TextEdit', 'TOPONYME': 'TextEdit', 'STATUT_TOP': 'TextEdit', 'IMPORTANCE': 'TextEdit', 'FICTIF': 'TextEdit', 'ETAT': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'TextEdit', 'DATE_CONF': 'TextEdit', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'ACQU_PLANI': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'INSEE_COM': 'TextEdit', 'NOM_COM': 'TextEdit', 'CODE_POST': 'TextEdit', 'ID_BAN': 'TextEdit', 'NOMCOMMERC': 'TextEdit', 'ID_BAN_ODO': 'TextEdit', 'name': 'TextEdit', 'cmt': 'TextEdit', 'desc': 'TextEdit', 'src': 'TextEdit', 'link1_href': 'TextEdit', 'link1_text': 'TextEdit', 'link1_type': 'TextEdit', 'link2_href': 'TextEdit', 'link2_text': 'TextEdit', 'link2_type': 'TextEdit', 'number': 'TextEdit', 'type': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'access': 'TextEdit', 'name_en': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'maxspeed': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'surface': 'TextEdit', 'lit': 'TextEdit', 'lanes': 'TextEdit', 'sport': 'TextEdit', 'oneway': 'TextEdit', 'alt_name': 'TextEdit', 'path': 'TextEdit', 'couche': 'TextEdit', });
lyr_Centreville_12.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'code_insee': 'TextEdit', 'nom_commun': 'TextEdit', 'iris': 'TextEdit', 'code_iris': 'TextEdit', 'nom_iris': 'TextEdit', 'type_iris': 'TextEdit', 'aireirisha': 'TextEdit', 'ID': 'Range', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_CitPlantagent_13.set('fieldImages', {'FID': '', 'ID': '', 'Shape__Are': '', 'Shape__Len': '', });
lyr_Coursdeauprincipaux_14.set('fieldImages', {'ID': 'TextEdit', 'CODE_HYDRO': 'TextEdit', 'CODE_PAYS': 'TextEdit', 'NATURE': 'TextEdit', 'FICTIF': 'TextEdit', 'ETAT': 'TextEdit', 'POS_SOL': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'ACQU_PLANI': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'ACQU_ALTI': 'TextEdit', 'PREC_ALTI': 'TextEdit', 'SRC_COORD': 'TextEdit', 'SRC_ALTI': 'TextEdit', 'STATUT': 'TextEdit', 'PERSISTANC': 'TextEdit', 'FOSSE': 'TextEdit', 'NAVIGABL': 'TextEdit', 'SALINITE': 'TextEdit', 'NUM_ORDRE': 'TextEdit', 'CLA_ORDRE': 'TextEdit', 'ORIGINE': 'TextEdit', 'PER_ORDRE': 'TextEdit', 'SENS_ECOUL': 'TextEdit', 'RES_COULAN': 'TextEdit', 'TRACECONNU': 'TextEdit', 'LARGEUR': 'TextEdit', 'BRAS': 'TextEdit', 'COMMENT': 'TextEdit', 'CODE_CARTH': 'TextEdit', 'IPE': 'TextEdit', 'ID_IPE': 'TextEdit', 'ID_C_EAU': 'TextEdit', 'ID_ND_INI': 'TextEdit', 'ID_ND_FIN': 'TextEdit', 'ID_S_HYDRO': 'TextEdit', 'ID_ENT_TR': 'TextEdit', 'NOM_C_EAU': 'TextEdit', 'NOM_ENT_TR': 'TextEdit', });
lyr_Aroport_15.set('fieldImages', {'ID': 'TextEdit', 'CATEGORIE': 'TextEdit', 'NATURE': 'TextEdit', 'USAGE': 'TextEdit', 'TOPONYME': 'TextEdit', 'STATUT_TOP': 'TextEdit', 'FICTIF': 'TextEdit', 'ETAT': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'ACQU_PLANI': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'ALTITUDE': 'TextEdit', 'CODE_ICAO': 'TextEdit', 'CODE_IATA': 'TextEdit', });
lyr_Routesimportantes_16.set('fieldImages', {'ID': '', 'NATURE': '', 'NOM_COLL_G': '', 'NOM_COLL_D': '', 'IMPORTANCE': '', 'FICTIF': '', 'POS_SOL': '', 'ETAT': '', 'DATE_CREAT': '', 'DATE_MAJ': '', 'DATE_APP': '', 'DATE_CONF': '', 'SOURCE': '', 'ID_SOURCE': '', 'ACQU_PLANI': '', 'PREC_PLANI': '', 'ACQU_ALTI': '', 'PREC_ALTI': '', 'NB_VOIES': '', 'LARGEUR': '', 'IT_VERT': '', 'PRIVE': '', 'SENS': '', 'BUS': '', 'URBAIN': '', 'VIT_MOY_VL': '', 'ACCES_VL': '', 'ACCES_PED': '', 'FERMETURE': '', 'NAT_RESTR': '', 'RESTR_H': '', 'RESTR_P': '', 'RESTR_PPE': '', 'RESTR_LAR': '', 'RESTR_LON': '', 'RESTR_MAT': '', 'BORNEDEB_G': '', 'BORNEDEB_D': '', 'BORNEFIN_G': '', 'BORNEFIN_D': '', 'INSEECOM_G': '', 'INSEECOM_D': '', 'ALIAS_G': '', 'ALIAS_D': '', 'DATE_SERV': '', 'ID_RN': '', 'ID_ITI': '', 'NUMERO': '', 'NUM_EUROP': '', 'CL_ADMIN': '', 'GESTION': '', 'TOPONYME': '', 'ITI_CYCL': '', 'VOIE_VERTE': '', 'NATURE_ITI': '', 'NOM_ITI': '', 'DELESTAGE': '', 'SRC_BAN_G': '', 'SRC_BAN_D': '', 'NOM_BAN_G': '', 'NOM_BAN_D': '', 'LD_BAN_G': '', 'LD_BAN_D': '', 'ID_BAN_G': '', 'ID_BAN_D': '', 'SENS_CYC_G': '', 'SENS_CYC_D': '', 'CYCLABLE_G': '', 'CYCLABLE_D': '', 'RETOURDFCI': '', 'GAB_DFCI': '', 'IMPAS_DFCI': '', 'NDET_DFCI': '', 'OALIM_DFCI': '', 'PTMAX_DFCI': '', 'PISTE_DFCI': '', 'DFCI_DEBRO': '', 'DFCI_FOSSE': '', 'SENS_DFCI': '', 'TERR_DFCI': '', 'VIT_DFCI': '', 'CROIS_DFCI': '', 'CAT_DFCI': '', 'VITESSE_CO': '', 'ID_BAN_O_D': '', 'ID_BAN_O_G': '', });
lyr_Voiesdetrain_17.set('fieldImages', {'fid': '', 'ID': '', 'NATURE': '', 'POS_SOL': '', 'ETAT': '', 'DATE_CREAT': '', 'DATE_MAJ': '', 'DATE_APP': '', 'DATE_CONF': '', 'SOURCE': '', 'ID_SOURCE': '', 'ACQU_PLANI': '', 'PREC_PLANI': '', 'ACQU_ALTI': '', 'PREC_ALTI': '', 'ELECTRIFIE': '', 'LARGEUR': '', 'NB_VOIES': '', 'USAGE': '', 'VITES_MAX': '', 'ID_VFN': '', 'TOPONYME': '', });
lyr_Voiesdetramway_18.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'railway': '', 'foot': '', 'name': '', 'covered': '', 'service': '', 'tunnel': '', 'cutting': '', 'psv': '', 'oneway': '', 'lit': '', 'lanes': '', 'highway': '', 'bicycle': '', 'access': '', 'maxspeed': '', 'bridge': '', 'passenger_': '', 'layer': '', 'voltage': '', 'usage': '', 'surface': '', 'operator': '', 'gauge': '', 'frequency': '', 'electrifie': '', });
lyr_Arrtsdetramway_19.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'railway': '', 'surveillan': '', 'surveill_1': '', 'man_made': '', 'crossing_i': '', 'crossing_b': '', 'vending': '', 'crossing_l': '', 'bicycle': '', 'highway': '', 'old_name': '', 'railway_si': '', 'supervised': '', 'maxheight': '', 'crossing': '', 'wikidata': '', 'wheelchair': '', 'tram': '', 'tactile_pa': '', 'shelter': '', 'route_ref': '', 'ref_Setram': '', 'public_tra': '', 'operator': '', 'name': '', 'gtfs_stop_': '', 'gtfs_sto_1': '', 'check_date': '', 'bench': '', 'amenity': '', 'crossing_1': '', });
lyr_GareSNCF_20.set('fieldImages', {'MEAN_X': 'TextEdit', 'MEAN_Y': 'TextEdit', });
lyr_Mairie_21.set('fieldImages', {'ID': 'TextEdit', 'CATEGORIE': 'TextEdit', 'NATURE': 'TextEdit', 'NAT_DETAIL': 'TextEdit', 'TOPONYME': 'TextEdit', 'STATUT_TOP': 'TextEdit', 'IMPORTANCE': 'TextEdit', 'FICTIF': 'TextEdit', 'ETAT': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'ACQU_PLANI': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'INSEE_COM': 'TextEdit', 'NOM_COM': 'TextEdit', 'CODE_POST': 'TextEdit', 'ID_BAN': 'TextEdit', 'NOMCOMMERC': 'TextEdit', 'ID_BAN_ODO': 'TextEdit', });
lyr_LeMans_22.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_offici': 'TextEdit', 'nom_offi_1': 'TextEdit', 'statut': 'TextEdit', 'code_insee': 'TextEdit', 'population': 'TextEdit', 'date_du_re': 'DateTime', 'organisme_': 'TextEdit', 'code_ins_1': 'TextEdit', 'code_ins_2': 'TextEdit', 'code_ins_3': 'TextEdit', 'code_ins_4': 'TextEdit', 'codes_sire': 'TextEdit', 'code_siren': 'TextEdit', 'code_posta': 'TextEdit', 'superficie': 'TextEdit', });
lyr_Occupationdessolsen2019_3.set('fieldLabels', {'id': 'hidden field', 'Classe': 'header label - visible with data', 'Pct_superf': 'hidden field', 'Superf': 'hidden field', 'Superficie': 'header label - visible with data', 'Proportion': 'header label - visible with data', });
lyr_Occupationdessolsen1969_4.set('fieldLabels', {'id': 'hidden field', 'Classe': 'header label - visible with data', 'Pct_superf': 'hidden field', 'Superf': 'hidden field', 'Superficie': 'header label - visible with data', 'Proportion': 'header label - visible with data', });
lyr_tampon_5.set('fieldLabels', {'id': 'no label', });
lyr_PourcentagedeparcsparIRIS_6.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'code_insee': 'hidden field', 'nom_commun': 'hidden field', 'iris': 'hidden field', 'code_iris': 'hidden field', 'nom_iris': 'hidden field', 'type_iris': 'hidden field', 'aireirisha': 'hidden field', 'ID': 'hidden field', 'CATEGORIE': 'hidden field', 'NATURE': 'hidden field', 'NAT_DETAIL': 'hidden field', 'TOPONYME': 'hidden field', 'STATUT_TOP': 'hidden field', 'IMPORTANCE': 'hidden field', 'FICTIF': 'hidden field', 'ETAT': 'hidden field', 'DATE_CREAT': 'hidden field', 'DATE_MAJ': 'hidden field', 'DATE_APP': 'hidden field', 'DATE_CONF': 'hidden field', 'SOURCE': 'hidden field', 'ID_SOURCE': 'hidden field', 'ACQU_PLANI': 'hidden field', 'PREC_PLANI': 'hidden field', 'INSEE_COM': 'hidden field', 'NOM_COM': 'hidden field', 'CODE_POST': 'hidden field', 'ID_BAN': 'hidden field', 'NOMCOMMERC': 'hidden field', 'ID_BAN_ODO': 'hidden field', 'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'leisure': 'hidden field', 'operator_t': 'hidden field', 'operator': 'hidden field', 'garden_sty': 'hidden field', 'amenity': 'hidden field', 'surface': 'hidden field', 'highway': 'hidden field', 'website': 'hidden field', 'barrier': 'hidden field', 'landuse': 'hidden field', 'level': 'hidden field', 'layer': 'hidden field', 'descriptio': 'hidden field', 'wall': 'hidden field', 'building': 'hidden field', 'wikipedia': 'hidden field', 'wikidata': 'hidden field', 'name': 'hidden field', 'garden_typ': 'hidden field', 'fee': 'hidden field', 'access': 'hidden field', 'type': 'hidden field', 'landcover': 'hidden field', 'parking': 'hidden field', 'wheelchair': 'hidden field', 'natural': 'hidden field', 'wikimedia_': 'hidden field', 'ref_FR_FAN': 'hidden field', 'place': 'hidden field', 'start_date': 'hidden field', 'school_FR': 'hidden field', 'ref_UAI': 'hidden field', 'name_etymo': 'hidden field', 'name_ety_1': 'hidden field', 'addr_stree': 'hidden field', 'addr_postc': 'hidden field', 'addr_city': 'hidden field', 'alt_name': 'hidden field', 'opening_ho': 'hidden field', 'path': 'hidden field', 'fid_2': 'hidden field', 'cleabs_2': 'hidden field', 'code_ins_1': 'hidden field', 'nom_comm_1': 'hidden field', 'iris_2': 'hidden field', 'code_iris_': 'hidden field', 'nom_iris_2': 'hidden field', 'type_iris_': 'hidden field', 'aireiris_1': 'hidden field', 'aireparcha': 'hidden field', 'pct_parcs': 'hidden field', 'Superficie': 'header label - visible with data', 'Proportion': 'header label - visible with data', 'SuperfIris': 'header label - visible with data', });
lyr_LeMans_7.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nom_offici': 'no label', 'nom_offi_1': 'no label', 'statut': 'no label', 'code_insee': 'no label', 'population': 'no label', 'date_du_re': 'no label', 'organisme_': 'no label', 'code_ins_1': 'no label', 'code_ins_2': 'no label', 'code_ins_3': 'no label', 'code_ins_4': 'no label', 'codes_sire': 'no label', 'code_siren': 'no label', 'code_posta': 'no label', 'superficie': 'no label', });
lyr_DensitdepopulationparIRIS_8.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'code_insee': 'hidden field', 'nom_commun': 'hidden field', 'iris': 'hidden field', 'code_iris': 'hidden field', 'nom_iris': 'hidden field', 'type_iris': 'hidden field', 'Population': 'hidden field', 'DensitePop': 'hidden field', 'Superf': 'header label - visible with data', 'Densite': 'header label - visible with data', 'SuperfIris': 'header label - visible with data', });
lyr_LeMans_9.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nom_offici': 'no label', 'nom_offi_1': 'no label', 'statut': 'no label', 'code_insee': 'no label', 'population': 'no label', 'date_du_re': 'no label', 'organisme_': 'no label', 'code_ins_1': 'no label', 'code_ins_2': 'no label', 'code_ins_3': 'no label', 'code_ins_4': 'no label', 'codes_sire': 'no label', 'code_siren': 'no label', 'code_posta': 'no label', 'superficie': 'no label', });
lyr_CLC5classes_10.set('fieldLabels', {'ID': 'hidden field', 'CODE_18': 'hidden field', 'AREA_HA': 'hidden field', 'Palier1': 'hidden field', 'LIB_NIV1': 'hidden field', 'Superficie': 'header label - visible with data', 'Libelle': 'header label - visible with data', });
lyr_PleAutomobileTechnologique_11.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'CATEGORIE': 'no label', 'NATURE': 'no label', 'NAT_DETAIL': 'no label', 'TOPONYME': 'no label', 'STATUT_TOP': 'no label', 'IMPORTANCE': 'no label', 'FICTIF': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'ACQU_PLANI': 'no label', 'PREC_PLANI': 'no label', 'INSEE_COM': 'no label', 'NOM_COM': 'no label', 'CODE_POST': 'no label', 'ID_BAN': 'no label', 'NOMCOMMERC': 'no label', 'ID_BAN_ODO': 'no label', 'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'tunnel': 'no label', 'width': 'no label', 'access': 'no label', 'name_en': 'no label', 'layer': 'no label', 'bridge': 'no label', 'maxspeed': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'surface': 'no label', 'lit': 'no label', 'lanes': 'no label', 'sport': 'no label', 'oneway': 'no label', 'alt_name': 'no label', 'path': 'no label', 'couche': 'no label', });
lyr_Centreville_12.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'code_insee': 'no label', 'nom_commun': 'no label', 'iris': 'no label', 'code_iris': 'no label', 'nom_iris': 'no label', 'type_iris': 'no label', 'aireirisha': 'no label', 'ID': 'no label', 'Shape__Are': 'no label', 'Shape__Len': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_CitPlantagent_13.set('fieldLabels', {'FID': 'no label', 'ID': 'no label', 'Shape__Are': 'no label', 'Shape__Len': 'no label', });
lyr_Coursdeauprincipaux_14.set('fieldLabels', {'ID': 'hidden field', 'CODE_HYDRO': 'hidden field', 'CODE_PAYS': 'hidden field', 'NATURE': 'hidden field', 'FICTIF': 'hidden field', 'ETAT': 'hidden field', 'POS_SOL': 'hidden field', 'DATE_CREAT': 'hidden field', 'DATE_MAJ': 'hidden field', 'DATE_APP': 'hidden field', 'DATE_CONF': 'hidden field', 'SOURCE': 'hidden field', 'ID_SOURCE': 'hidden field', 'ACQU_PLANI': 'hidden field', 'PREC_PLANI': 'hidden field', 'ACQU_ALTI': 'hidden field', 'PREC_ALTI': 'hidden field', 'SRC_COORD': 'hidden field', 'SRC_ALTI': 'hidden field', 'STATUT': 'hidden field', 'PERSISTANC': 'hidden field', 'FOSSE': 'hidden field', 'NAVIGABL': 'hidden field', 'SALINITE': 'hidden field', 'NUM_ORDRE': 'hidden field', 'CLA_ORDRE': 'hidden field', 'ORIGINE': 'hidden field', 'PER_ORDRE': 'hidden field', 'SENS_ECOUL': 'hidden field', 'RES_COULAN': 'hidden field', 'TRACECONNU': 'hidden field', 'LARGEUR': 'hidden field', 'BRAS': 'hidden field', 'COMMENT': 'hidden field', 'CODE_CARTH': 'hidden field', 'IPE': 'hidden field', 'ID_IPE': 'hidden field', 'ID_C_EAU': 'hidden field', 'ID_ND_INI': 'hidden field', 'ID_ND_FIN': 'hidden field', 'ID_S_HYDRO': 'hidden field', 'ID_ENT_TR': 'hidden field', 'NOM_C_EAU': 'header label - visible with data', 'NOM_ENT_TR': 'hidden field', });
lyr_Aroport_15.set('fieldLabels', {'ID': 'no label', 'CATEGORIE': 'no label', 'NATURE': 'no label', 'USAGE': 'no label', 'TOPONYME': 'no label', 'STATUT_TOP': 'no label', 'FICTIF': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'ACQU_PLANI': 'no label', 'PREC_PLANI': 'no label', 'ALTITUDE': 'no label', 'CODE_ICAO': 'no label', 'CODE_IATA': 'no label', });
lyr_Routesimportantes_16.set('fieldLabels', {'ID': 'no label', 'NATURE': 'no label', 'NOM_COLL_G': 'no label', 'NOM_COLL_D': 'no label', 'IMPORTANCE': 'no label', 'FICTIF': 'no label', 'POS_SOL': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'ACQU_PLANI': 'no label', 'PREC_PLANI': 'no label', 'ACQU_ALTI': 'no label', 'PREC_ALTI': 'no label', 'NB_VOIES': 'no label', 'LARGEUR': 'no label', 'IT_VERT': 'no label', 'PRIVE': 'no label', 'SENS': 'no label', 'BUS': 'no label', 'URBAIN': 'no label', 'VIT_MOY_VL': 'no label', 'ACCES_VL': 'no label', 'ACCES_PED': 'no label', 'FERMETURE': 'no label', 'NAT_RESTR': 'no label', 'RESTR_H': 'no label', 'RESTR_P': 'no label', 'RESTR_PPE': 'no label', 'RESTR_LAR': 'no label', 'RESTR_LON': 'no label', 'RESTR_MAT': 'no label', 'BORNEDEB_G': 'no label', 'BORNEDEB_D': 'no label', 'BORNEFIN_G': 'no label', 'BORNEFIN_D': 'no label', 'INSEECOM_G': 'no label', 'INSEECOM_D': 'no label', 'ALIAS_G': 'no label', 'ALIAS_D': 'no label', 'DATE_SERV': 'no label', 'ID_RN': 'no label', 'ID_ITI': 'no label', 'NUMERO': 'no label', 'NUM_EUROP': 'no label', 'CL_ADMIN': 'no label', 'GESTION': 'no label', 'TOPONYME': 'no label', 'ITI_CYCL': 'no label', 'VOIE_VERTE': 'no label', 'NATURE_ITI': 'no label', 'NOM_ITI': 'no label', 'DELESTAGE': 'no label', 'SRC_BAN_G': 'no label', 'SRC_BAN_D': 'no label', 'NOM_BAN_G': 'no label', 'NOM_BAN_D': 'no label', 'LD_BAN_G': 'no label', 'LD_BAN_D': 'no label', 'ID_BAN_G': 'no label', 'ID_BAN_D': 'no label', 'SENS_CYC_G': 'no label', 'SENS_CYC_D': 'no label', 'CYCLABLE_G': 'no label', 'CYCLABLE_D': 'no label', 'RETOURDFCI': 'no label', 'GAB_DFCI': 'no label', 'IMPAS_DFCI': 'no label', 'NDET_DFCI': 'no label', 'OALIM_DFCI': 'no label', 'PTMAX_DFCI': 'no label', 'PISTE_DFCI': 'no label', 'DFCI_DEBRO': 'no label', 'DFCI_FOSSE': 'no label', 'SENS_DFCI': 'no label', 'TERR_DFCI': 'no label', 'VIT_DFCI': 'no label', 'CROIS_DFCI': 'no label', 'CAT_DFCI': 'no label', 'VITESSE_CO': 'no label', 'ID_BAN_O_D': 'no label', 'ID_BAN_O_G': 'no label', });
lyr_Voiesdetrain_17.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'NATURE': 'no label', 'POS_SOL': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'ACQU_PLANI': 'no label', 'PREC_PLANI': 'no label', 'ACQU_ALTI': 'no label', 'PREC_ALTI': 'no label', 'ELECTRIFIE': 'no label', 'LARGEUR': 'no label', 'NB_VOIES': 'no label', 'USAGE': 'no label', 'VITES_MAX': 'no label', 'ID_VFN': 'no label', 'TOPONYME': 'no label', });
lyr_Voiesdetramway_18.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'railway': 'no label', 'foot': 'no label', 'name': 'no label', 'covered': 'no label', 'service': 'no label', 'tunnel': 'no label', 'cutting': 'no label', 'psv': 'no label', 'oneway': 'no label', 'lit': 'no label', 'lanes': 'no label', 'highway': 'no label', 'bicycle': 'no label', 'access': 'no label', 'maxspeed': 'no label', 'bridge': 'no label', 'passenger_': 'no label', 'layer': 'no label', 'voltage': 'no label', 'usage': 'no label', 'surface': 'no label', 'operator': 'no label', 'gauge': 'no label', 'frequency': 'no label', 'electrifie': 'no label', });
lyr_Arrtsdetramway_19.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'railway': 'no label', 'surveillan': 'no label', 'surveill_1': 'no label', 'man_made': 'no label', 'crossing_i': 'no label', 'crossing_b': 'no label', 'vending': 'no label', 'crossing_l': 'no label', 'bicycle': 'no label', 'highway': 'no label', 'old_name': 'no label', 'railway_si': 'no label', 'supervised': 'no label', 'maxheight': 'no label', 'crossing': 'no label', 'wikidata': 'no label', 'wheelchair': 'no label', 'tram': 'no label', 'tactile_pa': 'no label', 'shelter': 'no label', 'route_ref': 'no label', 'ref_Setram': 'no label', 'public_tra': 'no label', 'operator': 'no label', 'name': 'no label', 'gtfs_stop_': 'no label', 'gtfs_sto_1': 'no label', 'check_date': 'no label', 'bench': 'no label', 'amenity': 'no label', 'crossing_1': 'no label', });
lyr_GareSNCF_20.set('fieldLabels', {'MEAN_X': 'no label', 'MEAN_Y': 'no label', });
lyr_Mairie_21.set('fieldLabels', {'ID': 'no label', 'CATEGORIE': 'no label', 'NATURE': 'no label', 'NAT_DETAIL': 'no label', 'TOPONYME': 'no label', 'STATUT_TOP': 'no label', 'IMPORTANCE': 'no label', 'FICTIF': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'hidden field', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'ACQU_PLANI': 'no label', 'PREC_PLANI': 'no label', 'INSEE_COM': 'no label', 'NOM_COM': 'no label', 'CODE_POST': 'no label', 'ID_BAN': 'no label', 'NOMCOMMERC': 'no label', 'ID_BAN_ODO': 'no label', });
lyr_LeMans_22.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'nom_offici': 'hidden field', 'nom_offi_1': 'hidden field', 'statut': 'hidden field', 'code_insee': 'hidden field', 'population': 'hidden field', 'date_du_re': 'hidden field', 'organisme_': 'hidden field', 'code_ins_1': 'hidden field', 'code_ins_2': 'hidden field', 'code_ins_3': 'hidden field', 'code_ins_4': 'hidden field', 'codes_sire': 'hidden field', 'code_siren': 'hidden field', 'code_posta': 'hidden field', 'superficie': 'hidden field', });
lyr_LeMans_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
// Noms des champs des infobulles, identiques d’un exercice à l’autre
lyr_Occupationdessolsen2019_3.get('fieldAliases')['Proportion'] = 'Part de la superficie';
lyr_Occupationdessolsen1969_4.get('fieldAliases')['Proportion'] = 'Part de la superficie';
lyr_PourcentagedeparcsparIRIS_6.get('fieldAliases')['SuperfIris'] = 'Superficie de l’IRIS';
lyr_PourcentagedeparcsparIRIS_6.get('fieldAliases')['Superficie'] = 'Superficie des parcs';
lyr_PourcentagedeparcsparIRIS_6.get('fieldAliases')['Proportion'] = 'Part de la superficie';
lyr_DensitdepopulationparIRIS_8.get('fieldAliases')['SuperfIris'] = 'Superficie de l’IRIS';
lyr_DensitdepopulationparIRIS_8.get('fieldAliases')['Densite'] = 'Densité de population';
lyr_CLC5classes_10.get('fieldAliases')['Libelle'] = 'Classe';
lyr_Coursdeauprincipaux_14.get('fieldAliases')['NOM_C_EAU'] = 'Nom';
