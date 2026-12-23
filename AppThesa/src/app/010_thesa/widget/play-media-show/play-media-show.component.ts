import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-video-play-show',
    templateUrl: './play-media-show.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class VideoPlayShowComponent {
@Input() medias: Array<any> | any;

}
