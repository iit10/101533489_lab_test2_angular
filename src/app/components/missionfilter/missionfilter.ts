import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-missionfilter',
  standalone: false,
  templateUrl: './missionfilter.html',
  styleUrl: './missionfilter.css',
})
export class Missionfilter {
  @Input() years: string[] = [];
  @Output() yearChange = new EventEmitter<string>();

  readonly yearControl = new FormControl<string>('all', { nonNullable: true });

  onYearSelectionChange(): void {
    this.yearChange.emit(this.yearControl.value);
  }
}

