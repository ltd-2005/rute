export interface Page {
  word: string; // right-hand header word
  render(): string;
  mount?(root: HTMLElement): void; // build pinned scenes and listeners (before the intro)
  intro?(root: HTMLElement): void; // plays when the preloader or panel leaves
}
