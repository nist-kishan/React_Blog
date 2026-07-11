const MATCH_THRESHOLD = 0.55;

export const euclideanDistance = (descriptorA, descriptorB) => {
  if (!descriptorA?.length || !descriptorB?.length) {
    return Number.POSITIVE_INFINITY;
  }

  let sum = 0;
  for (let index = 0; index < descriptorA.length; index += 1) {
    const diff = descriptorA[index] - descriptorB[index];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
};

export const findBestFaceMatch = (probeDescriptor, usersWithFaces) => {
  let bestMatch = null;
  let bestDistance = Number.POSITIVE_INFINITY;

  usersWithFaces.forEach((user) => {
    const distance = euclideanDistance(probeDescriptor, user.faceDescriptor);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestMatch = user;
    }
  });

  if (!bestMatch || bestDistance > MATCH_THRESHOLD) {
    return { ok: false, distance: bestDistance };
  }

  return { ok: true, user: bestMatch, distance: bestDistance };
};

export const descriptorToArray = (descriptor) => Array.from(descriptor);
