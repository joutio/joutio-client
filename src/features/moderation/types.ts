import type { Schema } from '../../core/api/types.js'

/** Modération, pour le staff ([administration](docs/api/admin.md#écrans-des-apps)). */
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
export type StaffMediaScreen = Schema<'StaffMediaScreen'>
export type StaffMediaItem = Schema<'StaffMediaItem'>
export type StaffMediaUploader = Schema<'StaffMediaUploader'>
export type UserSuspension = Schema<'UserSuspension'>
export type UserPremium = Schema<'UserPremium'>
