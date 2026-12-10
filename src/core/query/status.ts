/** L'état d'une lecture, sous la forme qu'en attendent les apps. */
export interface ReadStatus {
  readonly isPending: boolean
  readonly isError: boolean
  readonly isFetching: boolean
  readonly isRefetching: boolean
  readonly refetch: () => Promise<unknown>
}

export const statusOf = ({ isPending, isError, isFetching, isRefetching, refetch }: ReadStatus) => ({
  isPending,
  isError,
  isFetching,
  isRefetching,
  refetch,
})

interface PagesStatus<Next> extends ReadStatus {
  readonly isSuccess: boolean
  readonly isPlaceholderData: boolean
  readonly isFetchingNextPage: boolean
  readonly isFetchNextPageError: boolean
  readonly hasNextPage: boolean
  readonly fetchNextPage: Next
}

/** L'état d'une liste paginée. */
export const pagesStatusOf = <Next>(query: PagesStatus<Next>) => ({
  ...statusOf(query),
  isSuccess: query.isSuccess,
  isPlaceholderData: query.isPlaceholderData,
  isFetchingNextPage: query.isFetchingNextPage,
  isFetchNextPageError: query.isFetchNextPageError,
  hasNextPage: query.hasNextPage,
  fetchNextPage: query.fetchNextPage,
})

/**
 * L'état commun des lectures qui composent un écran : en erreur, en cours ou en relecture dès que l'une l'est ;
 * `refetch` les relit toutes. L'attente (`isPending`) dépend de la donnée composée : chaque hook la donne.
 */
export const combinedStatusOf = (parts: readonly Omit<ReadStatus, 'isPending'>[]) => ({
  isError: parts.some((part) => part.isError),
  isFetching: parts.some((part) => part.isFetching),
  isRefetching: parts.some((part) => part.isRefetching),
  refetch: () => Promise.all(parts.map((part) => part.refetch())),
})
