export const rollPlanning = (rawLength: number, maxOrderedLength = 100, allowance = 2) => {
  if (!Number.isFinite(rawLength) || rawLength <= 0 || !Number.isFinite(maxOrderedLength) || !Number.isFinite(allowance) || allowance < 0 || maxOrderedLength <= allowance) return [];
  const maxRawLength = maxOrderedLength - allowance;
  const pieces: { rawLength: number; orderedLength: number }[] = [];
  let remaining = rawLength;
  while (remaining > 1e-8) {
    const pieceLength = Math.min(maxRawLength, remaining);
    pieces.push({ rawLength: pieceLength, orderedLength: Math.ceil(pieceLength - 1e-9) + allowance });
    remaining -= pieceLength;
  }
  return pieces;
};