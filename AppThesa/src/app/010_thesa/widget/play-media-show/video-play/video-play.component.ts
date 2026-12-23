import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-video-play',
    templateUrl: './video-play.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class VideoPlayComponent {
  @Input() medias: Array<any> | any;

  ngOnChanges() {

  }
}
