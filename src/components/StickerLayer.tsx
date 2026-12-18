import React, { useRef } from 'react';
import { Copy, Layers, RotateCw, Trash2 } from 'lucide-react';
import { getBuiltInSticker } from '../data/builtInStickers';
import type { CustomStickerAsset, PlacedSticker } from '../types/keepsake';

interface StickerLayerProps {
  stickers: PlacedSticker[];
  customStickers: CustomStickerAsset[];
  selectedStickerId: string | null;
  viewMode: boolean;
  onSelectSticker: (stickerInstanceId: string | null) => void;
  onUpdateSticker: (stickerInstanceId: string, patch: Partial<PlacedSticker>) => void;
  onBringForward: (stickerInstanceId: string) => void;
  onDuplicateSticker: (stickerInstanceId: string) => void;
  onDeleteSticker: (stickerInstanceId: string) => void;
}

export const StickerLayer: React.FC<StickerLayerProps> = ({
  stickers,
  customStickers,
  selectedStickerId,
  viewMode,
  onSelectSticker,
  onUpdateSticker,
  onBringForward,
  onDuplicateSticker,
  onDeleteSticker,
}) => {
  const layerRef = useRef<HTMLDivElement | null>(null);

  const startDrag = (
    e: React.PointerEvent,
    sticker: PlacedSticker,
    mode: 'move' | 'resize' | 'rotate'
  ) => {
    if (viewMode) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectSticker(sticker.id);

    const layerEl = layerRef.current;
    if (!layerEl) return;

    const rect = layerEl.getBoundingClientRect();
    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const startX = sticker.x;
    const startY = sticker.y;
    const startWidth = sticker.width;

    const centerPxX = rect.left + (sticker.x / 100) * rect.width;
    const centerPxY = rect.top + (sticker.y / 100) * rect.height;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (mode === 'move') {
        const dxPct = ((moveEvent.clientX - startClientX) / rect.width) * 100;
        const dyPct = ((moveEvent.clientY - startClientY) / rect.height) * 100;
        onUpdateSticker(sticker.id, {
          x: clamp(startX + dxPct, 4, 96),
          y: clamp(startY + dyPct, 4, 96),
        });
      } else if (mode === 'resize') {
        const dxPct = ((moveEvent.clientX - startClientX) / rect.width) * 100;
        onUpdateSticker(sticker.id, {
          width: clamp(startWidth + dxPct * 1.4, 8, 56),
        });
      } else if (mode === 'rotate') {
        const angleRad = Math.atan2(
          moveEvent.clientY - centerPxY,
          moveEvent.clientX - centerPxX
        );
        const angleDeg = Math.round((angleRad * 180) / Math.PI + 90);
        onUpdateSticker(sticker.id, {
          rotation: normalizeAngle(angleDeg),
        });
      }
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  return (
    <div
      ref={layerRef}
      className={`sticker-layer ${viewMode ? 'is-view-mode' : ''}`}
      onPointerDown={() => {
        if (!viewMode && selectedStickerId) {
          onSelectSticker(null);
        }
      }}
    >
      {stickers.map((sticker) => {
        const builtIn = getBuiltInSticker(sticker.stickerId);
        const custom = customStickers.find((c) => c.id === sticker.stickerId);
        if (!builtIn && !custom) return null;

        const isSelected = !viewMode && selectedStickerId === sticker.id;

        return (
          <div
            key={sticker.id}
            className={`placed-sticker ${isSelected ? 'is-selected' : ''} ${
              viewMode ? 'is-locked' : ''
            }`}
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              width: `${sticker.width}%`,
              zIndex: sticker.zIndex,
              transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg)`,
            }}
            onPointerDown={(e) => startDrag(e, sticker, 'move')}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="placed-sticker-visual">
              {builtIn ? (
                builtIn.render('sticker-svg-graphic')
              ) : custom ? (
                <img
                  src={custom.dataUrl}
                  alt={custom.name}
                  className="sticker-custom-img"
                  draggable={false}
                />
              ) : null}
            </div>

            {isSelected && (
              <>
                <div className="sticker-selection-outline" aria-hidden="true" />
                <button
                  type="button"
                  className="sticker-handle sticker-handle-rotate"
                  title="Drag to rotate"
                  aria-label="Rotate sticker"
                  onPointerDown={(e) => startDrag(e, sticker, 'rotate')}
                >
                  <RotateCw size={11} />
                </button>
                <button
                  type="button"
                  className="sticker-handle sticker-handle-resize"
                  title="Drag to resize"
                  aria-label="Resize sticker"
                  onPointerDown={(e) => startDrag(e, sticker, 'resize')}
                />
                <div
                  className="sticker-floating-actions"
                  style={{ transform: `translateX(-50%) rotate(${-sticker.rotation}deg)` }}
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onBringForward(sticker.id)}
                    title="Bring to front"
                    aria-label="Bring sticker forward"
                  >
                    <Layers size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateSticker(sticker.id)}
                    title="Duplicate sticker"
                    aria-label="Duplicate sticker"
                  >
                    <Copy size={12} />
                  </button>
                  <button
                    type="button"
                    className="is-danger"
                    onClick={() => onDeleteSticker(sticker.id)}
                    title="Remove sticker"
                    aria-label="Remove sticker"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Number(val.toFixed(2))));
}

function normalizeAngle(deg: number): number {
  let angle = ((deg + 180) % 360) - 180;
  if (angle < -180) angle += 360;
  return angle;
}
