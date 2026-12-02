import { READ_ON_OPEN } from '../../../core/query/client.js'
import { queryOptions, skipToken } from '@tanstack/react-query'
import type { HttpClient } from '../../../core/http.js'
import { getAllQuestions, getReportDetail, getTopicsNamed } from '../services/authoring-query.service.js'
import { authoringKeys } from './keys.js'

/** Nom saisi à partir duquel l'atelier cherche les sujets homonymes. */
export const SAME_NAME_MIN_LENGTH = 3

export const authoringQueries = {
  named: (http: HttpClient, name: string) =>
    queryOptions({
      queryKey: authoringKeys.named(name),
      queryFn: name.length >= SAME_NAME_MIN_LENGTH ? ({ signal }) => getTopicsNamed(http, name, signal) : skipToken,
    }),
  questions: (http: HttpClient, topicId: string | undefined) =>
    queryOptions({
      queryKey: authoringKeys.questions(topicId),
      queryFn: topicId ? ({ signal }) => getAllQuestions(http, topicId, signal) : skipToken,
      ...READ_ON_OPEN,
    }),
  reportDetail: (http: HttpClient, reportId: string | undefined) =>
    queryOptions({
      queryKey: authoringKeys.reportDetail(reportId),
      queryFn: reportId ? ({ signal }) => getReportDetail(http, reportId, signal) : skipToken,
    }),
}
