import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'ASP.NET Core + Angular App';
  forecasts: WeatherForecast[] = [];
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadWeatherForecasts();
  }

  loadWeatherForecasts() {
    this.loading = true;
    this.error = null;
    
    this.http.get<WeatherForecast[]>('http://localhost:5000/api/weatherforecast')
      .subscribe({
        next: (data) => {
          this.forecasts = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load weather forecasts. Make sure the backend is running.';
          this.loading = false;
          console.error('Error:', err);
        }
      });
  }
}

