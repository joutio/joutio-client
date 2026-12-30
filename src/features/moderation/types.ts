import type { Schema } from '../../core/api/types.js'

/** Modération, pour le staff ([administration](docs/api/admin.md#écrans-des-apps)). */
export type ModerationHomeScreen = Schema<'ModerationHomeScreen'>
export type StaffQuestionScreen = Schema<'StaffQuestionScreen'>
export type StaffReportItem = Schema<'StaffReportItem'>
export type AdminUserRow = Schema<'AdminUserRow'>
export type StaffPlayerScreen = Schema<'StaffPlayerScreen'>
export type StaffPlayerAction = StaffPlayerScreen['actions'][number]
export type StaffPlayerReportsScreen = Schema<'StaffPlayerReportsScreen'>
export type PlayerReasonCount = Schema<'PlayerReasonCount'>
export type AdminUserReportItem = Schema<'AdminUserReportItem'>
export type ContentNoticesScreen = Schema<'ContentNoticesScreen'>
export type ContentNoticeItem = Schema<'ContentNoticeItem'>
export type ContentNoticeScreen = Schema<'ContentNoticeScreen'>
export type BugReportsScreen = Schema<'BugReportsScreen'>
export type BugReportItem = Schema<'BugReportItem'>
export type BugReportScreen = Schema<'BugReportScreen'>
export type StaffMediaScreen = Schema<'StaffMediaScreen'>
export type StaffMediaItem = Schema<'StaffMediaItem'>
export type StaffMediaPlace = Schema<'StaffMediaPlace'>
export type StaffMediaTrace = StaffMediaItem['traces'][number]
export type StaffMediaUsage = Schema<'StaffMediaUsage'>
export type AdminMediaStats = Schema<'AdminMediaStats'>
export type AdminMediaPurge = Schema<'AdminMediaPurge'>
export type StaffMediaUploader = Schema<'StaffMediaUploader'>
export type UserSuspension = Schema<'UserSuspension'>
export type UserPremium = Schema<'UserPremium'>
