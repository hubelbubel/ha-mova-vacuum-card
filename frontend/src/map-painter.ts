/**
 * Lädt das Kartenbild der Kamera, ordnet die Pixel den Räumen zu und malt die Karte in den Farben
 * der Karte neu (gewählte und erledigte Räume hervorgehoben).
 */
import { classify, paint, type Affine, type Palette, type RoomRef } from "./map";

export class MapPainter {
  width = 0;
  height = 0;
  classes?: Int16Array;
  /** Original, falls das Bild nicht ausgelesen werden kann (dann ohne Umfärben). */
  image?: HTMLImageElement;
  private _key = "";

  /** Lädt neu, wenn sich der Schlüssel (Kartenstand, Räume) geändert hat. */
  load(src: string, key: string, rooms: RoomRef[], toImage: Affine, ready: () => void): void {
    if (key === this._key) return;
    this._key = key;
    const img = new Image();
    img.onload = () => {
      if (key !== this._key) return;
      this.width = img.naturalWidth;
      this.height = img.naturalHeight;
      this.image = img;
      this.classes = undefined;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = this.width;
        canvas.height = this.height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, this.width, this.height).data;
        this.classes = classify(data, this.width, this.height, rooms, toImage);
      } catch {
        // Fremde Herkunft oder kein Canvas: das Originalbild zeigen.
      }
      ready();
    };
    img.onerror = () => {
      if (key === this._key) this._key = "";
    };
    img.src = src;
  }

  get ready(): boolean {
    return this.width > 0;
  }

  /** Malt in das Canvas; ohne Zuordnung das Originalbild. */
  draw(canvas: HTMLCanvasElement, palette: Palette): void {
    if (!this.ready) return;
    if (canvas.width !== this.width) canvas.width = this.width;
    if (canvas.height !== this.height) canvas.height = this.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!this.classes) {
      ctx.clearRect(0, 0, this.width, this.height);
      if (this.image) ctx.drawImage(this.image, 0, 0);
      return;
    }
    const out = ctx.createImageData(this.width, this.height);
    paint(this.classes, out.data, palette);
    ctx.putImageData(out, 0, 0);
  }

  /** Raumindex am Bildpunkt, sonst -1. */
  roomAt(x: number, y: number): number {
    if (!this.classes) return -1;
    const px = Math.round(x);
    const py = Math.round(y);
    if (px < 0 || py < 0 || px >= this.width || py >= this.height) return -1;
    // Wände zwischen Räumen sind schmal: in einem kleinen Umkreis nach einem Raum suchen.
    for (let r = 0; r <= 3; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const qx = px + dx;
          const qy = py + dy;
          if (qx < 0 || qy < 0 || qx >= this.width || qy >= this.height) continue;
          const c = this.classes[qy * this.width + qx];
          if (c >= 0) return c;
        }
      }
    }
    return -1;
  }
}
