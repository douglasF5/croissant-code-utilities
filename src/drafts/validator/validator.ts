type ValidatorSummaryObject = {
  description?: string | null;
  result: boolean;
  failedReason?: string | null;
};
type ValidatorPredicate<T> = (input: T) => boolean | ValidatorSummaryObject;

/** Run a list of predicated functions on an input in order to validate it. */
export function validate<T>(input: T, predicatesList: ValidatorPredicate<T>[]) {
  let $allPassed = true;
  const $summaryList: ValidatorSummaryObject[] = [];

  predicatesList.forEach((predicate) => {
    const resultSummary = predicate(input);

    if (typeof resultSummary === 'boolean') {
      $summaryList.push({
        description: null,
        result: resultSummary,
        failedReason: null,
      });

      if (!resultSummary) {
        $allPassed = false;
      }
      return;
    }

    $summaryList.push({
      description: resultSummary.description ?? null,
      result: resultSummary.result,
      failedReason: resultSummary.failedReason ?? null,
    });
    if (!resultSummary.result) {
      $allPassed = false;
    }
  });

  return {
    allPassed: $allPassed,
    summary: $summaryList,
  };
}

/** Create a validator function. */
export function createValidator<T>(predicatesList: ValidatorPredicate<T>[]) {
  return (input: T) => validate(input, predicatesList);
}
