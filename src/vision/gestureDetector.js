// =====================================================
// BASIC HAND HELPERS
// =====================================================

export function isFingerUp(
  hand,
  tip,
  pip
) {
  if (
    !hand?.[tip] ||
    !hand?.[pip]
  ) {
    return false;
  }

  return (
    hand[tip].y <
    hand[pip].y
  );
}


// =====================================================
// POINTING
// ☝️ Index UP
// Other fingers DOWN
// =====================================================

export function isPointing(hand) {
  if (!hand) {
    return false;
  }

  return (
    isFingerUp(hand, 8, 6) &&
    !isFingerUp(hand, 12, 10) &&
    !isFingerUp(hand, 16, 14) &&
    !isFingerUp(hand, 20, 18)
  );
}


// =====================================================
// OPEN HAND
// 🖐️ All four fingers UP
// =====================================================

export function isOpenHand(hand) {
  if (!hand) {
    return false;
  }

  return (
    isFingerUp(hand, 8, 6) &&
    isFingerUp(hand, 12, 10) &&
    isFingerUp(hand, 16, 14) &&
    isFingerUp(hand, 20, 18)
  );
}


// =====================================================
// FIST
// ✊ All four fingers DOWN
// =====================================================

export function isFist(hand) {
  if (!hand) {
    return false;
  }

  return (
    !isFingerUp(hand, 8, 6) &&
    !isFingerUp(hand, 12, 10) &&
    !isFingerUp(hand, 16, 14) &&
    !isFingerUp(hand, 20, 18)
  );
}


// =====================================================
// DISTANCE
// =====================================================

export function distance(a, b) {
  if (!a || !b) {
    return Infinity;
  }

  const dx = a.x - b.x;
  const dy = a.y - b.y;

  return Math.sqrt(
    dx * dx + dy * dy
  );
}


// =====================================================
// PINCH
// 🤏 Thumb + index close together
// =====================================================

export function isPinching(hand) {
  if (
    !hand?.[4] ||
    !hand?.[8]
  ) {
    return false;
  }

  return (
    distance(
      hand[4],
      hand[8]
    ) < 0.075
  );
}


// =====================================================
// L-SHAPE BASE
// ☝️ Index UP
// Middle/Ring/Pinky DOWN
// Thumb direction checked separately
// =====================================================

function isLBase(hand) {
  if (!hand) {
    return false;
  }

  return (
    isFingerUp(hand, 8, 6) &&
    !isFingerUp(hand, 12, 10) &&
    !isFingerUp(hand, 16, 14) &&
    !isFingerUp(hand, 20, 18)
  );
}


// =====================================================
// LEFT L
// =====================================================

export function isLeftLShape(hand) {
  if (!isLBase(hand)) {
    return false;
  }

  if (
    !hand?.[2] ||
    !hand?.[4]
  ) {
    return false;
  }

  // Mirrored camera:
  // left-side hand should have thumb pointing inward/right.
  return (
    hand[4].x <
    hand[2].x
  );
}


// =====================================================
// RIGHT INVERTED L
// =====================================================

export function isRightInvertedLShape(
  hand
) {
  if (!isLBase(hand)) {
    return false;
  }

  if (
    !hand?.[2] ||
    !hand?.[4]
  ) {
    return false;
  }

  // Mirrored camera:
  // right-side hand should have thumb pointing inward/left.
  return (
    hand[4].x >
    hand[2].x
  );
}


// =====================================================
// SCREEN POINT
// Converts MediaPipe coordinates to mirrored screen
// coordinates.
// =====================================================

export function screenPoint(
  landmark
) {
  if (!landmark) {
    return {
      x: 0,
      y: 0,
    };
  }

  return {
    x: 1 - landmark.x,
    y: landmark.y,
  };
}

// =====================================================
// LANDMARK SMOOTHING
// Exponential moving average per hand. Every landmark
// (including fingertips 4/8/12/16/20) is smoothed so
// tip-vs-joint comparisons stay consistent. Hands are
// matched frame-to-frame by wrist position, so a swap
// in MediaPipe's hand order never blends two hands.
// =====================================================

export function createLandmarkSmoother({
  alpha = 0.5,
  maxWristJump = 0.2,
} = {}) {
  let tracks = [];
  let nextId = 0;
  let ids = new WeakMap();

  function smoothHand(raw, previous) {
    return raw.map((point, index) => {
      const prev = previous?.[index];

      if (!prev) {
        return { ...point };
      }

      return {
        ...point,
        x: prev.x + alpha * (point.x - prev.x),
        y: prev.y + alpha * (point.y - prev.y),
        z:
          (prev.z ?? 0) +
          alpha * ((point.z ?? 0) - (prev.z ?? 0)),
      };
    });
  }

  function smooth(hands = []) {
    const unmatched = [...tracks];
    const nextTracks = [];

    const smoothed = hands.map((raw) => {
      let bestIndex = -1;
      let bestDistance = maxWristJump;

      unmatched.forEach((track, index) => {
        const d = distance(raw[0], track.landmarks[0]);

        if (d < bestDistance) {
          bestDistance = d;
          bestIndex = index;
        }
      });

      const track =
        bestIndex >= 0
          ? unmatched.splice(bestIndex, 1)[0]
          : null;

      const landmarks = smoothHand(
        raw,
        track?.landmarks
      );

      const id = track ? track.id : nextId++;

      nextTracks.push({ id, landmarks });
      ids.set(landmarks, id);

      return landmarks;
    });

    tracks = nextTracks;

    return smoothed;
  }

  function idOf(hand) {
    return ids.get(hand) ?? -1;
  }

  function reset() {
    tracks = [];
    ids = new WeakMap();
  }

  return { smooth, idOf, reset };
}


// =====================================================
// TEMPORAL GESTURE STABILITY
// A gesture only turns ON after it is detected for
// `activateFrames` consecutive frames and only turns
// OFF after `releaseFrames` consecutive misses.
// Call nextFrame() once per processed video frame.
// =====================================================

export function createGestureStabilizer({
  activateFrames = 4,
  releaseFrames = 2,
} = {}) {
  let frame = 0;
  let states = new Map();

  function check(key, detected) {
    let state = states.get(key);

    // A gap of one or more frames without a check
    // means the streak was broken.
    if (!state || state.frame < frame - 1) {
      state = {
        frame: frame - 1,
        hits: 0,
        misses: 0,
        active: false,
      };
      states.set(key, state);
    }

    if (state.frame !== frame) {
      state.frame = frame;

      if (detected) {
        state.hits += 1;
        state.misses = 0;
      } else {
        state.misses += 1;
        state.hits = 0;
      }

      if (!state.active && state.hits >= activateFrames) {
        state.active = true;
      }

      if (state.active && state.misses >= releaseFrames) {
        state.active = false;
      }
    }

    return state.active;
  }

  function nextFrame() {
    frame += 1;
  }

  function reset() {
    states = new Map();
  }

  return { check, nextFrame, reset };
}
