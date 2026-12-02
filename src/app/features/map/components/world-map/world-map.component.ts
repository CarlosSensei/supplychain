import { AfterViewInit, Component, effect, inject, Injector } from '@angular/core';
import * as maplibregl from 'maplibre-gl';
import { Feature, FeatureCollection, LineString } from 'geojson';
import { MapStore } from '../../../../store/map/map.store';
import { MapFilterStore } from '../../../../store/map-filter/map-filter.store';

@Component({
  selector: 'app-world-map',
  standalone: true,
  templateUrl: './world-map.component.html',
  styleUrls: ['./world-map.component.scss']
})
export class WorldMapComponent implements AfterViewInit {

  private map!: maplibregl.Map;
  private supplierMarkers:
  maplibregl.Marker[] = [];

  private warehouseMarkers:
    maplibregl.Marker[] = [];

  private portMarkers:
    maplibregl.Marker[] = [];

  private incidentMarkers:
    maplibregl.Marker[] = [];

  private readonly mapStore = inject(MapStore);
  private readonly filters = inject(MapFilterStore);
  private injector = inject(Injector);

  ngAfterViewInit(): void {

    this.initializeMap();

  }

  private initializeMap(): void {

    this.map = new maplibregl.Map({

      container: 'map',

      style:
        'https://demotiles.maplibre.org/style.json',

      center: [10, 35],

      zoom: 1.8

    });

    this.map.on('load', () => {

      this.onMapLoaded();

    });

  }

  private onMapLoaded(): void {

    this.addRoutes();

    this.addNodes();

    this.addIncidents();
    
    this.fitWorldBounds();

    effect(() => {

      const showSuppliers =
        this.filters.showSuppliers();

      const showWarehouses =
        this.filters.showWarehouses();

      const showPorts =
        this.filters.showPorts();

      const showRoutes =
        this.filters.showRoutes();

      const showIncidents =
        this.filters.showIncidents();

      this.updateVisibility(
        showSuppliers,
        showWarehouses,
        showPorts,
        showRoutes,
        showIncidents
      );

    },{ injector: this.injector });

  }

  private updateVisibility(  
    showSuppliers: boolean,
    showWarehouses: boolean,
    showPorts: boolean,
    showRoutes: boolean,
    showIncidents: boolean): void {

    console.log(
      'FILTERS',
      showSuppliers,
      showWarehouses,
      showPorts,
      showRoutes,
      showIncidents
    );

    this.supplierMarkers
      .forEach(marker => {

        marker.getElement().style.display =
          showSuppliers ? '' : 'none';

      });

    this.warehouseMarkers
      .forEach(marker => {

        marker.getElement().style.display =
          showWarehouses ? '' : 'none';

      });

    this.portMarkers
      .forEach(marker => {

        marker.getElement().style.display =
          showPorts ? '' : 'none';

      });

    this.incidentMarkers.forEach(marker => {

      marker.getElement().style.display =
        showIncidents ? '' : 'none';

    });
    
    if (this.map.getLayer('routes-layer')) {

      this.map.setLayoutProperty(
        'routes-layer',
        'visibility',
        showRoutes
          ? 'visible'
          : 'none'
      );
    
    }

  }

  // ==================================================
  // NODES
  // ==================================================

  private addNodes(): void {

    const nodes =
      this.mapStore.nodes();

    nodes.forEach(node => {

      const popup =
        new maplibregl.Popup({
          offset: 25
        })
        .setHTML(
          this.createPopupContent(
            node
          )
        );

      const marker =
        new maplibregl.Marker()
          .setLngLat([
            node.longitude,
            node.latitude
          ])
          .setPopup(popup)
          .addTo(this.map);  
          
      if (node.type === 'supplier') {

        this.supplierMarkers.push(
          marker
        );

      }

      if (node.type === 'warehouse') {

        this.warehouseMarkers.push(
          marker
        );

      }

      if (node.type === 'port') {

        this.portMarkers.push(
          marker
        );

      }

    });

  }

  private createPopupContent(
    node: any
  ): string {

    return `
      <div class="node-popup">

        <h3>
          ${this.getTypeIcon(node.type)}
          ${node.name}
        </h3>

        <hr>

        <p>
          <b>Type:</b>
          ${node.type}
        </p>

        <p>
          <b>Latitude:</b>
          ${node.latitude.toFixed(4)}
        </p>

        <p>
          <b>Longitude:</b>
          ${node.longitude.toFixed(4)}
        </p>

      </div>
    `;
  }

  private getTypeIcon(
    type: string
  ): string {

    switch (type) {

      case 'supplier':
        return '🏭';

      case 'warehouse':
        return '📦';

      case 'port':
        return '🚢';

      default:
        return '📍';

    }

  }

  // ==================================================
  // ROUTES
  // ==================================================

  private addRoutes(): void {

    const routes =
      this.mapStore.routes();

    const features:
      Feature<LineString>[] =

      routes.map(route => ({

        type: 'Feature',

        geometry: {

          type: 'LineString',

          coordinates: [
            [
              route.source.longitude,
              route.source.latitude
            ],
            [
              route.destination.longitude,
              route.destination.latitude
            ]
          ]

        },

        properties: {

          routeId:
            route.route.id,

          transportType:
            route.route.transportType

        }

      }));

    const geoJson:
      FeatureCollection<LineString> = {

      type: 'FeatureCollection',

      features

    };

    this.map.addSource('routes', {

      type: 'geojson',

      data: geoJson

    });

    this.map.addLayer({

      id: 'routes-layer',

      type: 'line',

      source: 'routes',

      paint: {

        'line-color': [

          'match',

          ['string', ['get', 'transportType']],

          'sea',
          '#0ea5e9',

          'road',
          '#22c55e',

          'rail',
          '#f59e0b',

          'air',
          '#ef4444',

          '#94a3b8'
        ],

        'line-width': [

          'match',

          ['get', 'transportType'],

          'sea', 3,
          'road', 2,
          'rail', 2,
          'air', 4,

          2
        ],

        'line-opacity': 0.8

      }

    });

    this.map.setLayoutProperty(
      'routes-layer',
      'visibility',
      this.filters.showRoutes()
        ? 'visible'
        : 'none'
    );

    console.log(this.mapStore.routes()[0]);
    console.log(features[0]);

  }

  // ==================================================
  // MAP
  // ==================================================

  private fitWorldBounds(): void {

    const nodes =
      this.mapStore.nodes();

    const bounds =
      new maplibregl.LngLatBounds();

    nodes.forEach(node => {

      bounds.extend([
        node.longitude,
        node.latitude
      ]);

    });

    this.map.fitBounds(
      bounds,
      {
        padding: 80
      }
    );

  }

  // ==================================================
  // INCIDENTS
  // ==================================================

  private addIncidents(): void {

    const incidents = this.mapStore.incidents();

    incidents.forEach(incident => {

      if (!incident.entity) {
        return;
      }

      const marker = document.createElement('div');

      marker.className = `incident-marker ${incident.severity}`;

      const incidentMarker =
        new maplibregl.Marker({
          element: marker
        })
        .setLngLat([
          incident.entity.longitude,
          incident.entity.latitude
        ])
        .setPopup(
          new maplibregl.Popup({
            offset: 25
          }).setHTML(`
            <h3>${incident.title}</h3>
            <p>
              Severity:
              ${incident.severity}
            </p>
          `)
        )
        .addTo(this.map);

      this.incidentMarkers.push(
        incidentMarker
      );

    });

  }

}