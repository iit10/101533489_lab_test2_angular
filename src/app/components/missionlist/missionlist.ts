import { Component, OnInit, computed, signal } from '@angular/core';
import { Mission } from '../../models/mission.model';
import { SpacexService } from '../../services/spacex.service';

@Component({
  selector: 'app-missionlist',
  standalone: false,
  templateUrl: './missionlist.html',
  styleUrl: './missionlist.css',
})
export class Missionlist implements OnInit {
  missions = signal<Mission[]>([]);
  allMissions = signal<Mission[]>([]);
  selectedYear = signal<string>('all');
  loading = signal<boolean>(false);
  error = signal<string>('');

  years = computed(() => {
    const uniqueYears = new Set(this.allMissions().map((mission) => mission.launch_year));
    return Array.from(uniqueYears).sort((a, b) => Number(b) - Number(a));
  });

  constructor(private spacexService: SpacexService) {}

  ngOnInit(): void {
    this.loadAllMissions();
  }

  onYearChanged(year: string): void {
    this.selectedYear.set(year);

    if (year === 'all') {
      this.loadAllMissions();
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.spacexService.getMissionsByYear(year).subscribe({
      next: (missions) => {
        this.missions.set(missions);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load missions for the selected year.');
        this.loading.set(false);
      },
    });
  }

  private loadAllMissions(): void {
    this.loading.set(true);
    this.error.set('');

    this.spacexService.getAllMissions().subscribe({
      next: (missions) => {
        this.allMissions.set(missions);
        this.missions.set(missions);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load SpaceX missions.');
        this.loading.set(false);
      },
    });
  }
}

