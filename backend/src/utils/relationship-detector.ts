import { ColumnInfo, RelationshipConfig, RelationshipType } from '@core/types';

export class RelationshipDetector {
  /**
   * Detects potential relationships between columns from different sheets
   */
  static detectRelationships(
    fromColumns: ColumnInfo[],
    toColumns: ColumnInfo[]
  ): Array<{
    fromColumn: string;
    toColumn: string;
    similarity: number;
    type: RelationshipType;
  }> {
    const relationships: Array<{
      fromColumn: string;
      toColumn: string;
      similarity: number;
      type: RelationshipType;
    }> = [];

    for (const fromCol of fromColumns) {
      for (const toCol of toColumns) {
        const similarity = this.calculateSimilarity(fromCol, toCol);

        if (similarity > 0.6) {
          relationships.push({
            fromColumn: fromCol.name,
            toColumn: toCol.name,
            similarity,
            type: this.inferRelationshipType(fromCol, toCol),
          });
        }
      }
    }

    // Sort by similarity descending
    return relationships.sort((a, b) => b.similarity - a.similarity);
  }

  /**
   * Calculates similarity between two columns
   * Based on: name similarity, data type, and value overlap
   */
  private static calculateSimilarity(col1: ColumnInfo, col2: ColumnInfo): number {
    let score = 0;

    // Name similarity (40% weight)
    const nameSimilarity = this.stringSimilarity(col1.name, col2.name);
    score += nameSimilarity * 0.4;

    // Type match (40% weight)
    const typeMatch = col1.type === col2.type ? 1 : 0;
    score += typeMatch * 0.4;

    // Value overlap (20% weight)
    if (col1.sampleValues.length > 0 && col2.sampleValues.length > 0) {
      const overlap = this.valueOverlap(col1.sampleValues, col2.sampleValues);
      score += overlap * 0.2;
    }

    return score;
  }

  /**
   * Calculates string similarity using Levenshtein distance
   */
  private static stringSimilarity(str1: string, str2: string): number {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix: number[][] = [];

    for (let i = 0; i <= len2; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= len1; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= len2; i++) {
      for (let j = 1; j <= len1; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    const distance = matrix[len2][len1];
    const maxLen = Math.max(len1, len2);
    return 1 - distance / maxLen;
  }

  /**
   * Calculates overlap between sample values
   */
  private static valueOverlap(values1: any[], values2: any[]): number {
    const set1 = new Set(values1.map((v) => String(v)));
    const set2 = new Set(values2.map((v) => String(v)));

    const intersection = [...set1].filter((v) => set2.has(v)).length;
    const union = new Set([...set1, ...set2]).size;

    return union > 0 ? intersection / union : 0;
  }

  /**
   * Infers the type of relationship based on column characteristics
   */
  private static inferRelationshipType(
    fromCol: ColumnInfo,
    toCol: ColumnInfo
  ): RelationshipType {
    // If both have low uniqueness relative to dataset, likely many-to-many
    // If one has high uniqueness and the other doesn't, likely one-to-many
    // If both have high uniqueness, likely one-to-one

    const uniquenessThreshold = 0.8;

    const fromIsUnique = fromCol.uniqueCount > uniquenessThreshold;
    const toIsUnique = toCol.uniqueCount > uniquenessThreshold;

    if (fromIsUnique && toIsUnique) {
      return RelationshipType.ONE_TO_ONE;
    } else if (fromIsUnique && !toIsUnique) {
      return RelationshipType.ONE_TO_MANY;
    } else if (!fromIsUnique && toIsUnique) {
      return RelationshipType.ONE_TO_MANY;
    }

    return RelationshipType.MANY_TO_MANY;
  }
}
