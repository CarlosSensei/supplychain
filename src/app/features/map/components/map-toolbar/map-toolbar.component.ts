import {
  Component,
  inject
} from '@angular/core';

import { FormsModule }
  from '@angular/forms';

import { MapFilterStore }
  from '../../../../store/map-filter/map-filter.store';

@Component({
  selector: 'app-map-toolbar',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl:
    './map-toolbar.component.html',
  styleUrls: [
    './map-toolbar.component.scss'
  ]
})
export class MapToolbarComponent {

  readonly filters =
    inject(MapFilterStore);

}
