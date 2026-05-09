const getIntersection = (array1: number[], array2: number[]): number[] => {
  const set1 = new Set(array1);
  const set2 = new Set(array2);

  const intersection: number[] = [];

  for (const num of set1) {
    if (set2.has(num)) {
      intersection.push(num);
    }
  }
  return intersection;
};

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
