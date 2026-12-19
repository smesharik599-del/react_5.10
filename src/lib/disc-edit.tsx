export function Shorted(disc: string, MaxLength: number) {
  if (disc.length <= MaxLength) {
    return disc;
  }

  const LastIn = disc.lastIndexOf(" ", MaxLength);
  if (LastIn === -1) {
    return disc;
  }
  return disc.slice(0, LastIn) + "...";
}
