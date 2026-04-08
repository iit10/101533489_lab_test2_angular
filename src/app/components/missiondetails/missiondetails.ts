import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission } from '../../models/mission.model';
import { SpacexService } from '../../services/spacex.service';

@Component({
  selector: 'app-missiondetails',
  standalone: false,
  templateUrl: './missiondetails.html',
  styleUrl: './missiondetails.css',
})
export class Missiondetails implements OnInit {
  mission = signal<Mission | null>(null);
  loading = signal<boolean>(false);
  error = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private spacexService: SpacexService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error.set('Mission id is missing.');
      return;
    }

    this.loading.set(true);

    this.spacexService.getAllMissions().subscribe({
      next: (missions) => {
        const selectedMission = missions.find((item) => item.flight_number === Number(id));

        if (!selectedMission) {
          this.error.set('Mission not found.');
        } else {
          this.mission.set(selectedMission);
        }

        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load mission details.');
        this.loading.set(false);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/missions']);
  }

  hasAnyLinks(): boolean {
    const currentMission = this.mission();

    if (!currentMission) {
      return false;
    }

    return Boolean(
      currentMission.links.article_link ||
        currentMission.links.wikipedia ||
        currentMission.links.video_link,
    );
  }
}

