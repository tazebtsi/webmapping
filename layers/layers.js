var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Project_AOI_1 = new ol.format.GeoJSON();
var features_Project_AOI_1 = format_Project_AOI_1.readFeatures(json_Project_AOI_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Project_AOI_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Project_AOI_1.addFeatures(features_Project_AOI_1);
var lyr_Project_AOI_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Project_AOI_1, 
                style: style_Project_AOI_1,
                popuplayertitle: 'Project_AOI',
                interactive: false,
                title: '<img src="styles/legend/Project_AOI_1.png" /> Project_AOI'
            });
var format_MostSuitableLocation_2_2 = new ol.format.GeoJSON();
var features_MostSuitableLocation_2_2 = format_MostSuitableLocation_2_2.readFeatures(json_MostSuitableLocation_2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MostSuitableLocation_2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MostSuitableLocation_2_2.addFeatures(features_MostSuitableLocation_2_2);
var lyr_MostSuitableLocation_2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MostSuitableLocation_2_2, 
                style: style_MostSuitableLocation_2_2,
                popuplayertitle: 'Most Suitable Location_2',
                interactive: false,
    title: 'Most Suitable Location_2<br />\
    <img src="styles/legend/MostSuitableLocation_2_2_0.png" /> Less Suitable Site<br />\
    <img src="styles/legend/MostSuitableLocation_2_2_1.png" /> Most Suitable Site<br />\
    <img src="styles/legend/MostSuitableLocation_2_2_2.png" /> Not Suitable site<br />\
    <img src="styles/legend/MostSuitableLocation_2_2_3.png" /> Not Suitable Site<br />' });
var format_Existing_HealthFacility_3 = new ol.format.GeoJSON();
var features_Existing_HealthFacility_3 = format_Existing_HealthFacility_3.readFeatures(json_Existing_HealthFacility_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Existing_HealthFacility_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Existing_HealthFacility_3.addFeatures(features_Existing_HealthFacility_3);
var lyr_Existing_HealthFacility_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Existing_HealthFacility_3, 
                style: style_Existing_HealthFacility_3,
                popuplayertitle: 'Existing_Health Facility',
                interactive: false,
    title: 'Existing_Health Facility<br />\
    <img src="styles/legend/Existing_HealthFacility_3_0.png" /> Hospital<br />\
    <img src="styles/legend/Existing_HealthFacility_3_1.png" /> Specialty Center<br />\
    <img src="styles/legend/Existing_HealthFacility_3_2.png" /> Specialty Clinic<br />\
    <img src="styles/legend/Existing_HealthFacility_3_3.png" /> Health Center<br />\
    <img src="styles/legend/Existing_HealthFacility_3_4.png" /> Clinic<br />\
    <img src="styles/legend/Existing_HealthFacility_3_5.png" /> Pharmacy<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Project_AOI_1.setVisible(true);lyr_MostSuitableLocation_2_2.setVisible(true);lyr_Existing_HealthFacility_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Project_AOI_1,lyr_MostSuitableLocation_2_2,lyr_Existing_HealthFacility_3];
lyr_Project_AOI_1.set('fieldAliases', {'ZONE_': 'ZONE_', 'LUSE_CODE': 'LUSE_CODE', 'Use_Type': 'Use_Type', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'WOREDA': 'WOREDA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MostSuitableLocation_2_2.set('fieldAliases', {'ZONE_': 'ZONE_', 'LUSE_CODE': 'LUSE_CODE', 'Use_Type': 'Use_Type', 'AREA': 'AREA', 'WOREDA': 'WOREDA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'OBJECTID': 'OBJECTID', 'suitabilit': 'suitabilit', });
lyr_Existing_HealthFacility_3.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Ownership': 'Ownership', 'Type': 'Type', 'admin3Name': 'admin3Name', 'admin2Name': 'admin2Name', 'admin1Name': 'admin1Name', 'admin1Pcod': 'admin1Pcod', 'City': 'City', 'Kebele': 'Kebele', 'Status': 'Status', });
lyr_Project_AOI_1.set('fieldImages', {'ZONE_': 'Range', 'LUSE_CODE': 'TextEdit', 'Use_Type': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'WOREDA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_MostSuitableLocation_2_2.set('fieldImages', {'ZONE_': 'Range', 'LUSE_CODE': 'TextEdit', 'Use_Type': 'TextEdit', 'AREA': 'TextEdit', 'WOREDA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'OBJECTID': 'Range', 'suitabilit': 'TextEdit', });
lyr_Existing_HealthFacility_3.set('fieldImages', {'Id': 'TextEdit', 'Name': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Ownership': 'TextEdit', 'Type': 'TextEdit', 'admin3Name': 'TextEdit', 'admin2Name': 'TextEdit', 'admin1Name': 'TextEdit', 'admin1Pcod': 'TextEdit', 'City': 'TextEdit', 'Kebele': 'TextEdit', 'Status': 'TextEdit', });
lyr_Project_AOI_1.set('fieldLabels', {'ZONE_': 'no label', 'LUSE_CODE': 'no label', 'Use_Type': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'WOREDA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_MostSuitableLocation_2_2.set('fieldLabels', {'ZONE_': 'no label', 'LUSE_CODE': 'no label', 'Use_Type': 'no label', 'AREA': 'no label', 'WOREDA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'OBJECTID': 'no label', 'suitabilit': 'no label', });
lyr_Existing_HealthFacility_3.set('fieldLabels', {'Id': 'hidden field', 'Name': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Altitude': 'hidden field', 'Ownership': 'inline label - always visible', 'Type': 'inline label - always visible', 'admin3Name': 'hidden field', 'admin2Name': 'hidden field', 'admin1Name': 'header label - visible with data', 'admin1Pcod': 'hidden field', 'City': 'no label', 'Kebele': 'hidden field', 'Status': 'hidden field', });
lyr_Existing_HealthFacility_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});