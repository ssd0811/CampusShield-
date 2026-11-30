export interface GeolocationResult {
  latitude: number;
  longitude: number;
  accuracy: number;
  detectedAt: string;
}

export interface GeolocationErrorResult {
  code: 'PERMISSION_DENIED' | 'POSITION_UNAVAILABLE' | 'TIMEOUT' | 'UNSUPPORTED' | 'UNKNOWN';
  message: string;
}

export const CAMPUS_BUILDINGS = [
  'Administrative Block & Principal Office (Floors 1-2)',
  'CSE & Computer Center Block (Ground & 2nd Floor)',
  'ECE & EEE Electrical Sciences Block',
  'ISE & Information Science Block',
  'Civil & Environmental Engineering Block',
  'Mechanical & CAD Lab Block',
  'Chemical & Materials Science Block',
  'Central Facility & Central Library (Over 60k Volumes)',
  'Computing Centre Facility (CCF) & Placement Cell',
  'Bosch Rexroth Automation Training Centre',
  'Startup Incubation Centre & Student Innovation Cell',
  'SDMCET Boys Hostel (Block 1 / Dhavalagiri)',
  'SDMCET Boys Hostel (Block 2 / Block 3)',
  'SDMCET Girls Hostel (Sharada & Nethravathi Blocks)',
  'Indoor Sports Complex & Gymnasium',
  'Main College Auditorium & Open-Air Quadrangle',
  'SDMCET Health Care Center / Emergency First Aid',
  'Main College Gate & Security Post (Kalaghatagi Road Entry)',
  'Hostel Gate & Dhavalagiri Checkpost',
  'Campus Canteen, Bakery & Karnataka Bank Complex',
];

export const locationService = {
  detectLocation(): Promise<GeolocationResult> {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        const err: GeolocationErrorResult = {
          code: 'UNSUPPORTED',
          message: 'Geolocation is not supported by your browser or device.',
        };
        reject(err);
        return;
      }

      const options: PositionOptions = {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 10000,
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: Math.round(position.coords.accuracy),
            detectedAt: new Date().toISOString(),
          });
        },
        (error) => {
          let code: GeolocationErrorResult['code'] = 'UNKNOWN';
          let message = 'Unable to detect your location.';

          switch (error.code) {
            case error.PERMISSION_DENIED:
              code = 'PERMISSION_DENIED';
              message = 'Location permission was denied. Please allow location access in your browser settings or select your campus area manually.';
              break;
            case error.POSITION_UNAVAILABLE:
              code = 'POSITION_UNAVAILABLE';
              message = 'GPS location is currently unavailable. Please verify your connection or select your location manually.';
              break;
            case error.TIMEOUT:
              code = 'TIMEOUT';
              message = 'Location detection timed out. Please try again or select your building manually.';
              break;
            default:
              code = 'UNKNOWN';
              message = error.message || 'An unexpected error occurred while detecting location.';
          }

          const err: GeolocationErrorResult = { code, message };
          reject(err);
        },
        options
      );
    });
  },

  getCampusBuildings(): string[] {
    return CAMPUS_BUILDINGS;
  },
};
