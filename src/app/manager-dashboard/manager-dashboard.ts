import { Component, OnInit } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [NgxChartsModule, HttpClientModule],
  templateUrl: './manager-dashboard.html',
  styleUrl: './manager-dashboard.scss'
})
export class ManagerDashboardComponent {
  multi: any[] = [];
  view: [number, number] = [700, 300];
  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/sessions').subscribe(data => {
      this.multi = data.map(d => ({
        name: d.trainee,
        email: d.email,
        role: d.role,
        startedAt: d.startedAt,
        endedAt: d.endedAt,
        transcriptCount: d.transcriptCount,
        snippet: d.snippet,
        series: [
          { name: "Fluency", value: d.fluency },
          { name: "Clarity", value: d.clarity },
          { name: "Grammar", value: d.grammar }
        ]
      }));
    });
  }
  exportCSV() {
  window.open("http://localhost:5000/api/sessions/export", "_blank");
}

}
