import { drawArt } from '../art/placeholder.js';
import { inBattle } from '../battle/state.js';
import { ZOOM_MAP } from './camera.js';

function outline(ctx, camera, cell, color) {
  const { tile, originX, originY } = camera;
  const width = Math.max(2, Math.round(tile / 24));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.strokeRect(
    originX + cell.x * tile + width / 2,
    originY + cell.y * tile + width / 2,
    tile - width,
    tile - width,
  );
}

export function drawMap(ctx, camera, battle, selection) {
  const { tile, originX, originY, viewW, viewH, cols, rows } = camera;
  ctx.fillStyle = '#14100e';
  ctx.fillRect(0, 0, viewW, viewH);

  // 화면에 보이는 칸만 그린다.
  const left = Math.max(0, Math.floor(-originX / tile));
  const top = Math.max(0, Math.floor(-originY / tile));
  const right = Math.min(cols, Math.ceil((viewW - originX) / tile));
  const bottom = Math.min(rows, Math.ceil((viewH - originY) / tile));
  const visible = (cell) => cell.x >= left && cell.x < right && cell.y >= top && cell.y < bottom;

  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      drawArt(ctx, `terrain:${battle.rows[y][x]}`, originX + x * tile, originY + y * tile, tile);
    }
  }

  ctx.fillStyle = 'rgba(30, 20, 10, 0.22)';
  const line = Math.max(1, Math.round(tile / 96));
  for (let x = left; x <= right; x += 1) {
    ctx.fillRect(originX + x * tile, originY + top * tile, line, (bottom - top) * tile);
  }
  for (let y = top; y <= bottom; y += 1) {
    ctx.fillRect(originX + left * tile, originY + y * tile, (right - left) * tile, line);
  }

  const kind = camera.zoom === ZOOM_MAP ? 'badge' : 'unit';
  for (const unit of battle.units) {
    if (!inBattle(unit) || !visible(unit)) continue;
    drawArt(ctx, `${kind}:${unit.side}:${unit.type}`, originX + unit.x * tile, originY + unit.y * tile, tile);
  }

  if (selection && visible(selection)) outline(ctx, camera, selection, '#ffd45e');
}
