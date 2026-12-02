import { Component } from '@angular/core';
import { WorldMapComponent } from '../components/world-map/world-map.component';
import { MapToolbarComponent } from '../components/map-toolbar/map-toolbar.component';


@Component({
  selector: 'app-map-page',
  standalone: true,
  imports: [WorldMapComponent, MapToolbarComponent],
  templateUrl: './map.page.html'
})
export class MapPage {

}
