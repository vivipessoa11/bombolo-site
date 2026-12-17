import { FIGURE_PATH, WORDMARK_PATH } from './logoPaths';
import { CUTS, DRESS, LAYER } from './dress';

const RED = '#691f06';

/** Draws a 1080 x 1350 card with the signora in the visitor's flavours. */
export const drawSignora = async (title: string, names: string[], colors: (readonly [string, string])[]): Promise<Blob> => {
   const serif = '"Noto Serif Display"';
   await Promise.all([document.fonts.load(`400 60px ${serif}`, title + names.join('')), document.fonts.load(`italic 400 60px ${serif}`, title)]);
   const canvas = document.createElement('canvas');
   canvas.width = 1080;
   canvas.height = 1350;
   const c = canvas.getContext('2d')!;
   c.fillStyle = '#F6F0E8';
   c.fillRect(0, 0, 1080, 1350);

   // The figure is drawn in the logo's own coordinates
   c.save();
   c.translate(540, 60);
   c.scale(0.58, 0.58);
   c.translate(-1125, -165);
   c.save();
   c.clip(new Path2D(DRESS));
   colors.forEach(([base, edge], i) => {
      c.save();
      c.translate(0, CUTS[colors.length][i]);
      const layer = new Path2D(LAYER);
      c.fillStyle = base;
      c.fill(layer);
      c.strokeStyle = edge;
      c.lineWidth = 7;
      c.stroke(layer);
      c.restore();
   });
   c.restore();
   c.fillStyle = RED;
   c.fill(new Path2D(FIGURE_PATH), 'evenodd');
   c.restore();

   c.fillStyle = RED;
   c.textAlign = 'center';
   c.font = `italic 400 46px ${serif}`;
   c.fillText(title, 540, 862);
   const line = names.length > 3 ? 74 : 84;
   names.forEach((n, i) => {
      let size = names.length > 3 ? 60 : 70;
      do { c.font = `400 ${size}px ${serif}`; size -= 2; } while (c.measureText(n).width > 960 && size > 30);
      c.fillText(n, 540, 862 + line * (i + 1) + 8);
   });

   c.save();
   c.translate(540, 1262);
   c.scale(0.19, 0.19);
   c.translate(-943, -1465);
   c.fill(new Path2D(WORDMARK_PATH), 'evenodd');
   c.restore();

   return new Promise((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error('canvas'))), 'image/png'));
};
