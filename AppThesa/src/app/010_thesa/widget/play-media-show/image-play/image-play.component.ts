import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-image-play',
    templateUrl: './image-play.component.html',
    styleUrl: './image-play.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ImagePlayComponent {
  @Input() medias: Array<any> | any;

}
