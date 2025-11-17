'use client';

export class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map();

  mark(name: string) {
    performance.mark(name);
  }

  measure(name: string, startMark: string, endMark: string) {
    try {
      performance.measure(name, startMark, endMark);
      const measure = performance.getEntriesByName(name)[0];
      
      if (!this.metrics.has(name)) {
        this.metrics.set(name, []);
      }
      this.metrics.get(name)!.push(measure.duration);
    } catch (e) {
      console.error('[v0] Performance measurement error:', e);
    }
  }

  getAverageTime(name: string): number {
    const times = this.metrics.get(name) || [];
    if (times.length === 0) return 0;
    return times.reduce((a, b) => a + b, 0) / times.length;
  }

  clear() {
    this.metrics.clear();
    performance.clearMarks();
    performance.clearMeasures();
  }

  report() {
    const report: Record<string, number> = {};
    this.metrics.forEach((times, name) => {
      report[name] = this.getAverageTime(name);
    });
    return report;
  }
}

export const monitor = new PerformanceMonitor();
