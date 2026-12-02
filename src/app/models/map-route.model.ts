import { Route } from './route.model';
import { Node } from './node.model';

export interface MapRoute {

    route: Route;
    source: Node;
    destination: Node;
}