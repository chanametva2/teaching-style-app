import { questions } from './questions';
import {
  archetypes,
  getArchetype,
  calculateFitRating,
  type ElementType,
  type ModalityType,
  type FitRating,
} from './archetypes';

export type ElementScores = Record<ElementType, number>;
export type ModalityScores = Record<ModalityType, number>;

export interface TeachingResults {
  elementScores: ElementScores;
  modalityScores: ModalityScores;
  topElement: ElementType;
  topModality: ModalityType;
  archetype?: (typeof archetypes)[0];
  isMixed: boolean;
  blendedArchetypes?: (typeof archetypes)[0][];
  fitRating: FitRating;
}

export function calculateScores(answers: Record<number, number>): TeachingResults {
  const elementScores: ElementScores = {
    fire: 0,
    earth: 0,
    air: 0,
    water: 0,
  };

  const modalityScores: ModalityScores = {
    cardinal: 0,
    fixed: 0,
    mutable: 0,
  };

  questions.forEach((q, index) => {
    const rawAnswer = answers[index + 1] ?? 1;
    const normalizedScore = q.reverse ? 6 - rawAnswer : rawAnswer;

    if (q.section === 'element') {
      elementScores[q.dimension as ElementType] += normalizedScore;
    } else {
      modalityScores[q.dimension as ModalityType] += normalizedScore;
    }
  });

  const elementEntries = Object.entries(elementScores) as [ElementType, number][];
  const modalityEntries = Object.entries(modalityScores) as [ModalityType, number][];

  const maxElementScore = Math.max(...elementEntries.map(([, v]) => v));
  const maxModalityScore = Math.max(...modalityEntries.map(([, v]) => v));

  const topElements = elementEntries
    .filter(([, v]) => v === maxElementScore)
    .map(([k]) => k);
  const topModalities = modalityEntries
    .filter(([, v]) => v === maxModalityScore)
    .map(([k]) => k);

  const topElement = topElements[0];
  const topModality = topModalities[0];

  const isMixed = topElements.length > 1 || topModalities.length > 1;

  const fitRating = calculateFitRating(elementScores, modalityScores);

  if (isMixed) {
    const blended: (typeof archetypes)[0][] = [];
    for (const el of topElements) {
      for (const mod of topModalities) {
        const arch = getArchetype(el, mod);
        if (arch) blended.push(arch);
      }
    }
    return {
      elementScores,
      modalityScores,
      topElement,
      topModality,
      isMixed: true,
      blendedArchetypes: blended.slice(0, 2),
      fitRating,
    };
  }

  const archetype = getArchetype(topElement, topModality);

  return {
    elementScores,
    modalityScores,
    topElement,
    topModality,
    archetype,
    isMixed: false,
    fitRating,
  };
}
