/**
 * Pure TypeScript QR Code Generator (ISO/IEC 18004 compliant subset).
 * Zero runtime dependencies. Supports Versions 1 to 10 with Byte Mode
 * and Error Correction Levels L and M, rendering to standard high-contrast SVG.
 */

export type EccLevel = "L" | "M";

interface VersionSpec {
  version: number;
  totalCodewords: number;
  alignments: number[];
  ecc: {
    L: {
      dataCodewords: number;
      blocks: { count: number; dataPerBlock: number }[];
    };
    M: {
      dataCodewords: number;
      blocks: { count: number; dataPerBlock: number }[];
    };
  };
}

// Table of versions 1-10 specs
const VERSION_SPECS: VersionSpec[] = [
  {
    version: 1,
    totalCodewords: 26,
    alignments: [],
    ecc: {
      L: { dataCodewords: 19, blocks: [{ count: 1, dataPerBlock: 19 }] },
      M: { dataCodewords: 16, blocks: [{ count: 1, dataPerBlock: 16 }] },
    },
  },
  {
    version: 2,
    totalCodewords: 44,
    alignments: [6, 18],
    ecc: {
      L: { dataCodewords: 34, blocks: [{ count: 1, dataPerBlock: 34 }] },
      M: { dataCodewords: 28, blocks: [{ count: 1, dataPerBlock: 28 }] },
    },
  },
  {
    version: 3,
    totalCodewords: 70,
    alignments: [6, 22],
    ecc: {
      L: { dataCodewords: 55, blocks: [{ count: 1, dataPerBlock: 55 }] },
      M: { dataCodewords: 44, blocks: [{ count: 1, dataPerBlock: 44 }] },
    },
  },
  {
    version: 4,
    totalCodewords: 100,
    alignments: [6, 26],
    ecc: {
      L: { dataCodewords: 80, blocks: [{ count: 1, dataPerBlock: 80 }] },
      M: { dataCodewords: 64, blocks: [{ count: 2, dataPerBlock: 32 }] },
    },
  },
  {
    version: 5,
    totalCodewords: 134,
    alignments: [6, 30],
    ecc: {
      L: { dataCodewords: 108, blocks: [{ count: 1, dataPerBlock: 108 }] },
      M: { dataCodewords: 86, blocks: [{ count: 2, dataPerBlock: 43 }] },
    },
  },
  {
    version: 6,
    totalCodewords: 172,
    alignments: [6, 34],
    ecc: {
      L: { dataCodewords: 136, blocks: [{ count: 2, dataPerBlock: 68 }] },
      M: { dataCodewords: 108, blocks: [{ count: 4, dataPerBlock: 27 }] },
    },
  },
  {
    version: 7,
    totalCodewords: 196,
    alignments: [6, 22, 38],
    ecc: {
      L: { dataCodewords: 156, blocks: [{ count: 2, dataPerBlock: 78 }] },
      M: { dataCodewords: 124, blocks: [{ count: 4, dataPerBlock: 31 }] },
    },
  },
  {
    version: 8,
    totalCodewords: 242,
    alignments: [6, 24, 42],
    ecc: {
      L: { dataCodewords: 194, blocks: [{ count: 2, dataPerBlock: 97 }] },
      M: {
        dataCodewords: 154,
        blocks: [
          { count: 2, dataPerBlock: 38 },
          { count: 2, dataPerBlock: 39 },
        ],
      },
    },
  },
  {
    version: 9,
    totalCodewords: 292,
    alignments: [6, 26, 46],
    ecc: {
      L: { dataCodewords: 232, blocks: [{ count: 2, dataPerBlock: 116 }] },
      M: {
        dataCodewords: 182,
        blocks: [
          { count: 3, dataPerBlock: 36 },
          { count: 2, dataPerBlock: 37 },
        ],
      },
    },
  },
  {
    version: 10,
    totalCodewords: 346,
    alignments: [6, 28, 50],
    ecc: {
      L: {
        dataCodewords: 274,
        blocks: [
          { count: 2, dataPerBlock: 68 },
          { count: 2, dataPerBlock: 69 },
        ],
      },
      M: {
        dataCodewords: 216,
        blocks: [
          { count: 4, dataPerBlock: 43 },
          { count: 1, dataPerBlock: 44 },
        ],
      },
    },
  },
];

// Galois Field GF(256) Math
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255]!;
  }
})();

function gfMultiply(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[(GF_LOG[a]! + GF_LOG[b]!) % 255]!;
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const factor = new Uint8Array([1, GF_EXP[i]!]);
    const next = new Uint8Array(poly.length + 1);
    for (let j = 0; j < poly.length; j++) {
      for (let k = 0; k < factor.length; k++) {
        next[j + k] = (next[j + k] ?? 0) ^ gfMultiply(poly[j]!, factor[k]!);
      }
    }
    poly = next;
  }
  return poly;
}

function rsCompute(data: Uint8Array, ecLength: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLength);
  const remainder = new Uint8Array(ecLength);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i]! ^ remainder[0]!;
    for (let j = 0; j < ecLength - 1; j++) {
      remainder[j] = remainder[j + 1]! ^ gfMultiply(gen[j + 1]!, factor);
    }
    remainder[ecLength - 1] = gfMultiply(gen[ecLength]!, factor);
  }
  return remainder;
}

// Bit buffer helper
class BitBuffer {
  private bits: number[] = [];

  put(num: number, length: number) {
    for (let i = length - 1; i >= 0; i--) {
      this.bits.push((num >>> i) & 1);
    }
  }

  get length(): number {
    return this.bits.length;
  }

  getBit(index: number): number {
    return this.bits[index]!;
  }

  getBytes(): Uint8Array {
    const bytes = new Uint8Array(Math.ceil(this.bits.length / 8));
    for (let i = 0; i < this.bits.length; i++) {
      if (this.bits[i]) {
        bytes[i >>> 3] = (bytes[i >>> 3] ?? 0) | (0x80 >>> (i & 7));
      }
    }
    return bytes;
  }
}

// Format info bit masking
const FORMAT_INFO = [
  // L: 01, M: 00
  [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976], // L (01)
  [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0], // M (00)
];

function selectVersion(dataLength: number, eccLevel: EccLevel): VersionSpec {
  for (const spec of VERSION_SPECS) {
    const available = spec.ecc[eccLevel].dataCodewords;
    // Overhead: 4 bits mode + 8 bits (or 16 for v10) count
    const headerBits = spec.version < 10 ? 4 + 8 : 4 + 16;
    if (dataLength * 8 + headerBits <= available * 8) {
      return spec;
    }
  }
  throw new Error(
    `Payload exceeds maximum QR version 10 capacity (${dataLength} bytes).`,
  );
}

export function generateQrMatrix(
  text: string,
  eccLevel: EccLevel = "L",
): boolean[][] {
  const encoder = new TextEncoder();
  const rawBytes = encoder.encode(text);
  const spec = selectVersion(rawBytes.length, eccLevel);
  const size = 17 + 4 * spec.version;

  // Encode data in byte mode (0100)
  const bb = new BitBuffer();
  bb.put(0b0100, 4); // Byte mode indicator
  bb.put(rawBytes.length, spec.version < 10 ? 8 : 16);
  for (const b of rawBytes) {
    bb.put(b, 8);
  }

  const targetDataCodewords = spec.ecc[eccLevel].dataCodewords;
  // Terminator
  const diffBits = targetDataCodewords * 8 - bb.length;
  bb.put(0, Math.min(4, Math.max(0, diffBits)));

  // Byte alignment
  while (bb.length % 8 !== 0) {
    bb.put(0, 1);
  }

  // Pad bytes: alternating 0xEC, 0x11
  let padToggle = false;
  while (bb.length < targetDataCodewords * 8) {
    bb.put(padToggle ? 0x11 : 0xec, 8);
    padToggle = !padToggle;
  }

  const dataBytes = bb.getBytes();

  // Split into blocks and compute EC
  const blocksSpec = spec.ecc[eccLevel].blocks;
  const totalEcCodewords = spec.totalCodewords - targetDataCodewords;
  let totalBlocks = 0;
  for (const b of blocksSpec) totalBlocks += b.count;
  const ecPerBlock = Math.floor(totalEcCodewords / totalBlocks);

  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let byteOffset = 0;

  for (const b of blocksSpec) {
    for (let c = 0; c < b.count; c++) {
      const blockData = dataBytes.slice(
        byteOffset,
        byteOffset + b.dataPerBlock,
      );
      dataBlocks.push(blockData);
      ecBlocks.push(rsCompute(blockData, ecPerBlock));
      byteOffset += b.dataPerBlock;
    }
  }

  // Interleave data and ec codewords
  const interleaved: number[] = [];
  let maxDataLen = 0;
  for (const db of dataBlocks) maxDataLen = Math.max(maxDataLen, db.length);

  for (let i = 0; i < maxDataLen; i++) {
    for (const db of dataBlocks) {
      if (i < db.length) interleaved.push(db[i]!);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const eb of ecBlocks) {
      if (i < eb.length) interleaved.push(eb[i]!);
    }
  }

  // Matrix setup: null = unassigned, true = black, false = white
  const matrix: (boolean | null)[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null),
  );
  const isFunction: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false),
  );

  function markFinder(r: number, c: number) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
          isFunction[nr]![nc] = true;
          if (dr === -1 || dr === 7 || dc === -1 || dc === 7) {
            matrix[nr]![nc] = false;
          } else if (dr === 0 || dr === 6 || dc === 0 || dc === 6) {
            matrix[nr]![nc] = true;
          } else if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) {
            matrix[nr]![nc] = true;
          } else {
            matrix[nr]![nc] = false;
          }
        }
      }
    }
  }

  // 1. Finder patterns
  markFinder(0, 0);
  markFinder(0, size - 7);
  markFinder(size - 7, 0);

  // 2. Alignment patterns
  const aligns = spec.alignments;
  for (let i = 0; i < aligns.length; i++) {
    for (let j = 0; j < aligns.length; j++) {
      const ar = aligns[i]!;
      const ac = aligns[j]!;
      // Skip if overlaps with finders
      if (
        (ar < 9 && ac < 9) ||
        (ar < 9 && ac > size - 9) ||
        (ar > size - 9 && ac < 9)
      ) {
        continue;
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          isFunction[ar + dr]![ac + dc] = true;
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          matrix[ar + dr]![ac + dc] = dist !== 1;
        }
      }
    }
  }

  // 3. Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (!isFunction[6]![i]) {
      isFunction[6]![i] = true;
      matrix[6]![i] = i % 2 === 0;
    }
    if (!isFunction[i]![6]) {
      isFunction[i]![6] = true;
      matrix[i]![6] = i % 2 === 0;
    }
  }

  // 4. Dark module
  isFunction[4 * spec.version + 9]![8] = true;
  matrix[4 * spec.version + 9]![8] = true;

  // 5. Reserve format info areas
  for (let i = 0; i < 9; i++) {
    if (!isFunction[8]![i]) isFunction[8]![i] = true;
    if (!isFunction[i]![8]) isFunction[i]![8] = true;
  }
  for (let i = size - 8; i < size; i++) {
    if (!isFunction[8]![i]) isFunction[8]![i] = true;
    if (!isFunction[i]![8]) isFunction[i]![8] = true;
  }

  // Fill data bits
  const finalBits = new BitBuffer();
  for (const byte of interleaved) {
    finalBits.put(byte, 8);
  }

  let bitIdx = 0;
  let upwards = true;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--; // Skip vertical timing column
    const colList = [right, right - 1];
    const rowList = upwards
      ? Array.from({ length: size }, (_, i) => size - 1 - i)
      : Array.from({ length: size }, (_, i) => i);

    for (const r of rowList) {
      for (const c of colList) {
        if (!isFunction[r]![c]) {
          const bitVal =
            bitIdx < finalBits.length ? finalBits.getBit(bitIdx) === 1 : false;
          matrix[r]![c] = bitVal;
          bitIdx++;
        }
      }
    }
    upwards = !upwards;
  }

  // Mask pattern 0: (row + col) % 2 === 0 (standard balanced default mask)
  const mask = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isFunction[r]![c]) {
        if ((r + c) % 2 === 0) {
          matrix[r]![c] = !matrix[r]![c];
        }
      }
    }
  }

  // Format information bits
  const eccIdx = eccLevel === "L" ? 0 : 1;
  const formatBits = FORMAT_INFO[eccIdx]![mask]!;

  // Write format bits around top-left, top-right, bottom-left
  for (let i = 0; i < 15; i++) {
    const bit = ((formatBits >>> i) & 1) === 1;
    // Top-left
    if (i <= 5) matrix[8]![i] = bit;
    else if (i === 6) matrix[8]![7] = bit;
    else if (i === 7) matrix[8]![8] = bit;
    else if (i === 8) matrix[7]![8] = bit;
    else matrix[14 - i]![8] = bit;

    // Split across top-right & bottom-left
    if (i < 8) {
      matrix[size - 1 - i]![8] = bit;
    } else {
      matrix[8]![size - 15 + i] = bit;
    }
  }

  return matrix.map((row) => row.map((cell) => cell === true));
}

export interface QrSvgOptions {
  size?: number;
  margin?: number;
  eccLevel?: EccLevel;
  darkColor?: string;
  lightColor?: string;
  title?: string;
}

export function generateQrSvg(
  text: string,
  options: QrSvgOptions = {},
): string {
  const {
    size = 240,
    margin = 4,
    eccLevel = "L",
    darkColor = "#111827",
    lightColor = "#ffffff",
    title = "QR Code",
  } = options;

  const matrix = generateQrMatrix(text, eccLevel);
  const moduleCount = matrix.length;
  const fullSize = moduleCount + 2 * margin;

  let pathData = "";
  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      if (matrix[r]![c]) {
        const x = c + margin;
        const y = r + margin;
        pathData += `M${x},${y}h1v1h-1z `;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fullSize} ${fullSize}" width="${size}" height="${size}" shape-rendering="crispEdges" role="img" aria-label="${title}">
  <rect width="${fullSize}" height="${fullSize}" fill="${lightColor}"/>
  <path d="${pathData.trim()}" fill="${darkColor}"/>
</svg>`;
}
