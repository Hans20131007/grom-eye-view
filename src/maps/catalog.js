/**
 * The map stacks the maps panel offers, free of renderer code: an `ion` stack's
 * `style` is the Cesium ion world imagery asset it shows (2, aerial; 3,
 * aerial with labels), the values of Cesium's `IonWorldImageryStyle`.
 */
export const MAP_STACKS = [
  {
    id: 'photoreal',
    label: 'Google 3D', // i18n-ignore: imagery product name
    shortLabel: '3D',
    kind: 'photoreal',
    requiresIon: false,
  },
  {
    id: 'bing-aerial',
    label: 'Bing Aerial', // i18n-ignore: imagery product name
    shortLabel: 'Aerial',
    kind: 'ion',
    style: 2,
    requiresIon: true,
  },
  {
    id: 'bing-labels',
    label: 'Bing Labels', // i18n-ignore: imagery product name
    shortLabel: 'Labels',
    kind: 'ion',
    style: 3,
    requiresIon: true,
  },
  {
    id: 'esri-imagery',
    label: 'Esri Satellite', // i18n-ignore: imagery product name
    shortLabel: 'SAT',
    kind: 'esri-imagery',
    requiresIon: false,
  },
  {
    id: 'osm',
    label: 'OSM', // i18n-ignore: imagery product name
    shortLabel: 'OSM',
    kind: 'osm',
    requiresIon: false,
  },
  // Domestic (China) basemaps. Amap tiles are GCJ-02: vehicles and places
  // drawn from WGS-84 data sit a few hundred metres from the roads they are
  // on, as with any Chinese consumer map. Keep the label as the product name.
  {
    id: 'amap-satellite',
    label: '高德卫星影像', // i18n-ignore: imagery product name
    shortLabel: '高德卫星',
    kind: 'xyz',
    url: 'https://webst01.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
    maxLevel: 18,
    credit: '© 高德地图 AutoNavi',
    requiresIon: false,
  },
  {
    id: 'amap-vector',
    label: '高德地图', // i18n-ignore: imagery product name
    shortLabel: '高德路网',
    kind: 'xyz',
    url: 'https://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
    maxLevel: 18,
    credit: '© 高德地图 AutoNavi',
    requiresIon: false,
  },
];
