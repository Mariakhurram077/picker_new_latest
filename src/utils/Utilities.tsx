export function getElapsedTimeHoursMins(from: Date, to: Date): string {
    const millis = to.getTime() - from.getTime();
  
    const hours = Math.floor(millis / (1000 * 60 * 60));
    const minutes = Math.floor((millis / (1000 * 60)) % 60);
  
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}`;
  }
  
  export function formatMinutesSeconds(seconds: number): string {
    const minutes = Math.floor((seconds / 60) % 60);
    const secs = Math.floor(seconds % 60);
  
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }
  