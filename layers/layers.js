var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_030124datasetparksgardensandpublicspaces_1 = new ol.format.GeoJSON();
var features_030124datasetparksgardensandpublicspaces_1 = format_030124datasetparksgardensandpublicspaces_1.readFeatures(json_030124datasetparksgardensandpublicspaces_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_030124datasetparksgardensandpublicspaces_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_030124datasetparksgardensandpublicspaces_1.addFeatures(features_030124datasetparksgardensandpublicspaces_1);
var lyr_030124datasetparksgardensandpublicspaces_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_030124datasetparksgardensandpublicspaces_1, 
                style: style_030124datasetparksgardensandpublicspaces_1,
                popuplayertitle: '030124-dataset-parks-gardens-and-public-spaces',
                interactive: true,
                title: '<img src="styles/legend/030124datasetparksgardensandpublicspaces_1.png" /> 030124-dataset-parks-gardens-and-public-spaces'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_030124datasetparksgardensandpublicspaces_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_030124datasetparksgardensandpublicspaces_1];
lyr_030124datasetparksgardensandpublicspaces_1.set('fieldAliases', {'Name': 'Name', 'CultureDescription': 'CultureDescription', 'Address1': 'Address1', 'Address2': 'Address2', 'NaceCode': 'NaceCode', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Region': 'Region', 'DccAreaNew': 'DccAreaNew', 'CensusSmallArea': 'CensusSmallArea', 'ElectoralDivision': 'ElectoralDivision', });
lyr_030124datasetparksgardensandpublicspaces_1.set('fieldImages', {'Name': '', 'CultureDescription': '', 'Address1': '', 'Address2': '', 'NaceCode': '', 'Latitude': '', 'Longitude': '', 'Region': '', 'DccAreaNew': '', 'CensusSmallArea': '', 'ElectoralDivision': '', });
lyr_030124datasetparksgardensandpublicspaces_1.set('fieldLabels', {'Name': 'no label', 'CultureDescription': 'no label', 'Address1': 'no label', 'Address2': 'no label', 'NaceCode': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Region': 'no label', 'DccAreaNew': 'no label', 'CensusSmallArea': 'no label', 'ElectoralDivision': 'no label', });
lyr_030124datasetparksgardensandpublicspaces_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});