// Généré par `npm run contract` depuis l'OpenAPI de joutio-server (v0). Ne pas éditer.

export interface paths {
    "/api/topics/{topicId}/titles/{language}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["titles"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/publication": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["publish"];
        post?: never;
        delete: operations["unpublish"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/pictogram": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["pictogram"];
        post?: never;
        delete: operations["clearPictogram"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/names/{language}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["name"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/members/{memberId}/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["memberRole"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/descriptions/{language}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["description"];
        post?: never;
        delete: operations["clearDescription"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/category": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["category"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/banner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["banner"];
        post?: never;
        delete: operations["clearBanner"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms/{roomId}/presence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["enter"];
        post?: never;
        delete: operations["leave"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms/{roomId}/chat/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["readInRoom"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/resubmission": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["resubmit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/reports/closure": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["close"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/rejection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["reject"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/reinstatement": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["reinstate"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/image": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["image"];
        post?: never;
        delete: operations["clearImage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/correct-answer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["correctAnswer"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/contents/{language}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["content"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["archive"];
        post?: never;
        delete: operations["restore"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/approval": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["approve"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/settings/language": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["language"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/seeker-alert": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["start"];
        post?: never;
        delete: operations["stop"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/quick-match": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["open"];
        post?: never;
        delete: operations["close_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/quick-match/preferences": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["change"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/push-devices/{installationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["register"];
        post?: never;
        delete: operations["unregister"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/profile/pseudonym": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["pseudonym"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/profile/country": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["country"];
        post?: never;
        delete: operations["clearCountry"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/profile/bio": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["bio"];
        post?: never;
        delete: operations["clearBio"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/profile/banner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["banner_1"];
        post?: never;
        delete: operations["clearBanner_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/notifications/{notificationId}/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["read"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/notifications/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["readAll"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/notification-categories/{category}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["enable"];
        post?: never;
        delete: operations["disable"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/loadout/title": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["wearTitle"];
        post?: never;
        delete: operations["takeOffTitle"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/loadout/avatar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["wearAvatar"];
        post?: never;
        delete: operations["takeOffAvatar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/following/{playerId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["follow"];
        post?: never;
        delete: operations["unfollow"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/followed-topics/{topicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["follow_1"];
        post?: never;
        delete: operations["unfollow_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/blocks/{playerId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["block"];
        post?: never;
        delete: operations["unblock"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/account/birth-date": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["birthDate"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/matchmakings/{matchmakingId}/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["start_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/rounds/{round}/answer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["answer"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/result/presence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["enterResult"];
        post?: never;
        delete: operations["leaveResult"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/ready": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["ready"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/forfeit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["forfeit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/chat/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["readAfterGame"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/challenges/{challengeId}/refusal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["decline"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/challenges/{challengeId}/acceptance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["accept"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}/suspension": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["suspend"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}/reports/closure": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["close_2"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}/reinstatement": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["reinstate_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}/premium": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["grantPremium"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}/premium/revocation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["withdrawPremium"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/user-report-threads/{threadId}/reports/{reportId}/resolution": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["resolve"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/topics/{topicId}/official": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["official"];
        post?: never;
        delete: operations["unofficial"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/topics/{topicId}/closure": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["close_3"];
        post?: never;
        delete: operations["reopen"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/questions/{questionId}/suspension": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["suspend_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["create_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["addMember"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/telemetry/client-errors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["clientError"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["create_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms/{roomId}/reminders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["remind"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms/{roomId}/chat/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["sendInRoom"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/quick-matches/{quickMatchId}/room": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["join"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["report"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/content-notices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["submit"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/bug-reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["submit_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/players/{playerId}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["report_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/deletion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["delete"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/deletion-code": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["requestDeletionCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/matchmakings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["create_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/matchmakings/{matchmakingId}/room": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["choose"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/games/{gameId}/chat/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["sendAfterGame"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/challenges": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["issue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/challenges/{challengeId}/reminders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["remind_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/bug-reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["report_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/media/purge-orphans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["purgeOrphans"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/content-notices/{id}/decision": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["decide"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/bug-reports/{id}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["close_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["workshop"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["topic"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/team": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["team"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/team/candidates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["candidates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["questions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/questions/{questionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["editor"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/questions/{questionId}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["reports"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/{topicId}/moderation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["moderation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/same-name": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["sameName"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/workshop/reports/{reportId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["report_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["topics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/topics/{topicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["topic_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/topics/{topicId}/leaderboard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["leaderboard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/titles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["titles_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/social": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["social"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/shell": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["shell"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["settings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/settings/blocked": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["blocked"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/session": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["session"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/searches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["searches"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/rooms/{roomId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["read_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/quick-matches/{quickMatchId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["read_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["profile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/profile/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["topics_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/profile/streak": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["streak"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/profile/edit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["edit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/profile/collection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["collection"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/players/{playerId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["player"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["notifications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/matchmakings/{matchmakingId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["read_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/home": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["home"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/home/followed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["followed"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["history"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/games/{gameId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["read_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/games/{gameId}/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["result"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/challenges": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["challenges"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/screens/avatar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["read_5"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/pseudonyms/{pseudonym}/availability": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["availability"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/clock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["clock"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/user-reports/{reportId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["reportedStaffPlayer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffTopics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/questions/{questionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffQuestion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/players": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffPlayers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/players/{userId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffPlayer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/players/{userId}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffPlayerReports"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/moderation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["moderationHome"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/media/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffMediaUsage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/media/objects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffMedia"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/media/object": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staffMediaObject"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/content-notices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["contentNotices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/content-notices/{noticeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["contentNotice"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/bug-reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["bugReports"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/screens/bug-reports/{bugId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["bugReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/media/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/members/{memberId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["removeMember"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/topics/{topicId}/members/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["leaveTopic"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rooms/{roomId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["cancel"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/questions/{questionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["delete_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["deleteAll"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/me/notifications/{notificationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["delete_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/matchmakings/{matchmakingId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["cancel_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/challenges/{challengeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["cancel_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/users/{userId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["delete_4"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/media/objects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["deleteObject"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        UpdateTopicTitlesRequest: {
            titles: {
                FER?: string;
                BRONZE?: string;
                ARGENT?: string;
                OR?: string;
                PLATINE?: string;
                EMERAUDE?: string;
                DIAMANT?: string;
            };
        };
        UpdateTopicPictogramRequest: {
            url: string;
        };
        UpdateTopicNameRequest: {
            name: string;
        };
        UpdateTopicMemberRoleRequest: {
            /** @enum {string} */
            role: "CREATOR" | "ADMIN" | "WRITER";
        };
        UpdateTopicDescriptionRequest: {
            description: string;
        };
        UpdateTopicCategoryRequest: {
            /** @enum {string} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD";
        };
        UpdateTopicBannerRequest: {
            url: string;
        };
        CloseOpenQuestionReportsRequest: {
            /** @enum {string} */
            outcome: "RESOLVED" | "DISMISSED";
            note: string | null;
        };
        RejectQuestionRequest: {
            reason: string;
        };
        ReinstateQuestionRequest: {
            note: string | null;
        };
        UpdateQuestionImageRequest: {
            url: string;
        };
        UpdateQuestionCorrectAnswerRequest: {
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
        };
        UpdateQuestionContentRequest: {
            text: string;
            answers: {
                A?: string;
                B?: string;
                C?: string;
                D?: string;
            };
            imageAlt: string | null;
        };
        ArchiveQuestionRequest: {
            note: string | null;
        };
        UpdatePlayerLanguageRequest: {
            /** @enum {string} */
            language: "fr" | "en";
        };
        StartSeekerAlertRequest: {
            /** @enum {string} */
            duration: "HALF_HOUR" | "ONE_HOUR" | "TWO_HOURS";
        };
        QuickMatchOpen: {
            /** Format: uuid */
            quickMatchId: string | null;
        };
        QuickMatchPreferencesRequest: {
            visible: boolean;
            /** Format: uuid */
            topicId: string | null;
        };
        RegisterPushDeviceRequest: {
            token: string;
            /** @enum {string} */
            platform: "ANDROID" | "IOS";
        };
        UpdatePlayerPseudonymRequest: {
            pseudonym: string;
        };
        UpdatePlayerCountryRequest: {
            country: string;
        };
        UpdatePlayerBioRequest: {
            bio: string;
        };
        UpdatePlayerBannerRequest: {
            bannerUrl: string;
        };
        WearTitleRequest: {
            topicId: string;
            tier: string;
        };
        WearAvatarRequest: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            traits: {
                [key: string]: string;
            } | null;
        };
        UpdateBirthDateRequest: {
            /** Format: date */
            birthDate: string;
        };
        AnswerQuestionRequest: {
            /** @enum {string} */
            choice: "A" | "B" | "C" | "D";
            /** Format: int64 */
            clientElapsedMs: number | null;
        };
        SuspendUserRequest: {
            /** @enum {string} */
            reason: "HARASSMENT" | "HATE_SPEECH" | "THREATS" | "IMPERSONATION" | "PRIVACY_VIOLATION" | "INAPPROPRIATE_CONTENT" | "SPAM" | "COPYRIGHT" | "CHEATING" | "EXPLOIT_ABUSE" | "MULTIPLE_ACCOUNTS" | "TERMS_VIOLATION" | "MINOR_SAFETY" | "FRAUD" | "OTHER";
            note: string | null;
            /** Format: int32 */
            durationHours: number | null;
        };
        CloseOpenUserReportsRequest: {
            /** @enum {string} */
            outcome: "RESOLVED" | "DISMISSED";
            note: string | null;
        };
        ReinstateUserRequest: {
            note: string | null;
        };
        GrantPremiumRequest: {
            /** Format: int32 */
            durationDays: number | null;
        };
        RevokePremiumRequest: {
            note: string | null;
        };
        ResolveUserReportRequest: {
            /** @enum {string} */
            resolution: "RESOLVED" | "DISMISSED";
            note: string | null;
        };
        CloseTopicRequest: {
            reason: string;
        };
        SuspendQuestionRequest: {
            note: string | null;
        };
        AddTopicMemberRequest: {
            /** Format: uuid */
            playerId: string;
            /** @enum {string} */
            role: "CREATOR" | "ADMIN" | "WRITER";
        };
        CreateQuestionRequest: {
            contents: {
                fr?: components["schemas"]["QuestionContentInput"];
                en?: components["schemas"]["QuestionContentInput"];
            };
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            imageUrl: string | null;
        };
        CreateTopicRequest: {
            names: {
                fr?: string;
                en?: string;
            };
            descriptions: {
                fr?: string;
                en?: string;
            };
            /** @enum {string|null} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD" | null;
            bannerUrl: string | null;
            pictogramUrl: string | null;
            titles: {
                fr?: {
                    FER?: string;
                    BRONZE?: string;
                    ARGENT?: string;
                    OR?: string;
                    PLATINE?: string;
                    EMERAUDE?: string;
                    DIAMANT?: string;
                };
                en?: {
                    FER?: string;
                    BRONZE?: string;
                    ARGENT?: string;
                    OR?: string;
                    PLATINE?: string;
                    EMERAUDE?: string;
                    DIAMANT?: string;
                };
            };
            questions: components["schemas"]["CreateQuestionRequest"][];
            members: components["schemas"]["AddTopicMemberRequest"][];
        };
        QuestionContentInput: {
            text: string;
            answers: {
                A?: string;
                B?: string;
                C?: string;
                D?: string;
            };
            imageAlt: string | null;
        };
        TopicCreated: {
            /** Format: uuid */
            topicId: string;
        };
        QuestionCreated: {
            /** Format: uuid */
            questionId: string;
        };
        RecordClientErrorRequest: {
            type: string;
            message: string;
            stack: string;
            route: string;
            buildId: string;
            source: string;
        };
        CreateRoomRequest: {
            /** Format: uuid */
            topicId: string;
            /** @enum {string} */
            type: "SHARED" | "BOT";
            /** @enum {string|null} */
            difficulty: "EASY" | "NORMAL" | "HARD" | null;
        };
        RoomCreated: {
            /** Format: uuid */
            roomId: string;
        };
        SendMessageRequest: {
            /** @enum {string|null} */
            emote: "BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE" | null;
            /** @enum {string|null} */
            quickReply: "HELLO" | "ARE_YOU_READY" | "COMING" | "TWO_MINUTES" | "GOOD_LUCK" | "WELL_PLAYED" | "GOOD_GAME" | "THANKS" | "UNLUCKY" | "PLAY_AGAIN" | "SEE_YOU" | null;
        };
        MessageCreated: {
            /** Format: uuid */
            messageId: string;
        };
        QuickMatchRoomOpened: {
            /** Format: uuid */
            roomId: string;
        };
        ReportQuestionRequest: {
            /** Format: uuid */
            gameId: string;
            reasons: ("QUESTION" | "IMAGE" | "ANSWERS" | "IMAGE_RIGHTS")[];
            comment: string | null;
            /** @enum {string} */
            language: "fr" | "en";
        };
        SubmitContentNoticeRequest: {
            name: string;
            /** Format: email */
            email: string;
            /** @enum {string} */
            quality: "RIGHTS_HOLDER" | "REPRESENTATIVE" | "THIRD_PARTY";
            contentUrl: string;
            /** @enum {string} */
            category: "COPYRIGHT" | "IMAGE_RIGHTS" | "IMPERSONATION" | "OTHER_ILLEGAL";
            description: string;
            rightsEvidence: string | null;
            goodFaith: boolean;
            website: string | null;
        };
        ContentNoticeReceipt: {
            /** Format: uuid */
            id: string;
        };
        SubmitBugRequest: {
            description: string;
            /** Format: email */
            email: string | null;
            device: string | null;
            website: string | null;
        };
        BugReportReceipt: {
            /** Format: uuid */
            id: string;
        };
        ReportPlayerRequest: {
            reasons: ("HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER")[];
            comment: string | null;
            /** Format: uuid */
            gameId: string | null;
        };
        UploadedMedia: {
            /** Format: uuid */
            id: string;
            url: string;
            contentType: string;
            /** Format: int64 */
            sizeBytes: number;
            /** Format: int32 */
            width: number;
            /** Format: int32 */
            height: number;
        };
        ConfirmAccountDeletionRequest: {
            code: string;
        };
        CreateMatchmakingRequest: {
            /** Format: uuid */
            topicId: string | null;
        };
        MatchmakingCreated: {
            /** Format: uuid */
            matchmakingId: string;
        };
        MatchmakingRoomOpened: {
            /** Format: uuid */
            roomId: string;
        };
        IssueChallengeRequest: {
            /** Format: uuid */
            topicId: string;
            /** Format: uuid */
            opponentId: string;
            /** Format: uuid */
            gameId: string | null;
        };
        ChallengeIssued: {
            /** Format: uuid */
            challengeId: string;
        };
        ReportBugRequest: {
            description: string;
            /** @enum {string} */
            platform: "WEB" | "IOS" | "ANDROID" | "SITE";
            appVersion: string | null;
            clientVersion: string | null;
            device: string | null;
            screenshotUrl: string | null;
        };
        AdminMediaPurge: {
            /** Format: int32 */
            deletedObjects: number;
            /** Format: int32 */
            deletedAssets: number;
            /** Format: int32 */
            skippedReferenced: number;
        };
        DecideContentNoticeRequest: {
            /** @enum {string} */
            decision: "IMAGE_REMOVED" | "QUESTION_REMOVED" | "TOPIC_CLOSED" | "REJECTED";
            reason: string;
        };
        ContentNoticeEntry: {
            /** Format: uuid */
            id: string;
            /** @enum {string} */
            status: "RECEIVED" | "ACTIONED" | "REJECTED";
            notifierName: string;
            notifierEmail: string;
            /** @enum {string} */
            notifierQuality: "RIGHTS_HOLDER" | "REPRESENTATIVE" | "THIRD_PARTY";
            contentUrl: string;
            /** @enum {string} */
            category: "COPYRIGHT" | "IMAGE_RIGHTS" | "IMPERSONATION" | "OTHER_ILLEGAL";
            description: string;
            rightsEvidence: string | null;
            goodFaith: boolean;
            /** Format: uuid */
            reporterUserId: string | null;
            /** Format: date-time */
            receivedAt: string;
            /** Format: date-time */
            decidedAt: string | null;
            /** Format: uuid */
            decidedBy: string | null;
            /** @enum {string|null} */
            decision: "IMAGE_REMOVED" | "QUESTION_REMOVED" | "TOPIC_CLOSED" | "REJECTED" | null;
            decisionReason: string | null;
        };
        CreationQuotaItem: {
            premium: boolean;
            /** Format: int64 */
            publishedTopics: number;
            /** Format: int32 */
            maxPublishedTopics: number;
            /** Format: int32 */
            premiumMaxPublishedTopics: number;
            /** Format: int32 */
            maxDraftTopics: number;
            /** Format: int32 */
            premiumMaxDraftTopics: number;
            canDraft: boolean;
            /** Format: int32 */
            maxQuestionsPerTopic: number;
            /** Format: int32 */
            minimumPlayableQuestions: number;
            frozen: boolean;
        };
        SearchResponseWorkshopTopicItem: {
            content: components["schemas"]["WorkshopTopicItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        SortResponse: {
            property: string;
            /** @enum {string} */
            direction: "ASC" | "DESC";
        };
        TopicItem: {
            /** Format: uuid */
            topicId: string;
            name: string;
            /** @enum {string} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD";
            bannerUrl: string | null;
            pictogramUrl: string | null;
            official: boolean;
        };
        WorkshopScreen: {
            quota: components["schemas"]["CreationQuotaItem"];
            todo: components["schemas"]["WorkshopTopicItem"][];
            topics: components["schemas"]["SearchResponseWorkshopTopicItem"];
            tiers: components["schemas"]["WorkshopTopicScreenTierItem"][];
        };
        WorkshopTopicItem: {
            topic: components["schemas"]["TopicItem"];
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
            /** @enum {string|null} */
            role: "CREATOR" | "ADMIN" | "WRITER" | null;
            /** Format: int64 */
            questions: number;
            /** Format: int32 */
            todo: number;
            creatorPseudonym: string | null;
        };
        WorkshopTopicScreenTierItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            xpThreshold: number;
        };
        OwnQuestionsItem: {
            /** Format: int64 */
            pending: number;
            /** Format: int64 */
            approved: number;
            /** Format: int64 */
            rejected: number;
        };
        PlayerAvatar: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            traits: {
                [key: string]: string;
            };
        };
        PlayerCard: {
            /** Format: uuid */
            playerId: string;
            pseudonym: string;
            avatar: components["schemas"]["PlayerAvatar"] | null;
            premium: boolean;
            suspended: boolean;
            guest: boolean;
        };
        QuestionCountItem: {
            /** Format: int64 */
            count: number;
            /** Format: int32 */
            max: number;
        };
        TeamMemberItem: {
            player: components["schemas"]["PlayerCard"];
            /** @enum {string} */
            role: "CREATOR" | "ADMIN" | "WRITER";
        };
        WorkshopTopicScreen: {
            /** Format: uuid */
            topicId: string;
            names: {
                fr?: string;
                en?: string;
            };
            descriptions: {
                fr?: string;
                en?: string;
            };
            /** @enum {string|null} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD" | null;
            bannerUrl: string | null;
            pictogramUrl: string | null;
            titles: {
                fr?: {
                    FER?: string;
                    BRONZE?: string;
                    ARGENT?: string;
                    OR?: string;
                    PLATINE?: string;
                    EMERAUDE?: string;
                    DIAMANT?: string;
                };
                en?: {
                    FER?: string;
                    BRONZE?: string;
                    ARGENT?: string;
                    OR?: string;
                    PLATINE?: string;
                    EMERAUDE?: string;
                    DIAMANT?: string;
                };
            };
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
            official: boolean;
            closed: boolean;
            closedReason: string | null;
            /** @enum {string|null} */
            role: "CREATOR" | "ADMIN" | "WRITER" | null;
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE" | "CLOSE" | "REOPEN" | "MARK_OFFICIAL" | "UNMARK_OFFICIAL")[];
            frozen: boolean;
            playable: components["schemas"]["WorkshopTopicScreenPlayableItem"];
            questions: components["schemas"]["QuestionCountItem"];
            /** Format: int32 */
            moderationTodo: number;
            /** Format: int64 */
            openNotices: number | null;
            members: components["schemas"]["TeamMemberItem"][];
            tiers: components["schemas"]["WorkshopTopicScreenTierItem"][];
            ownQuestions: components["schemas"]["OwnQuestionsItem"] | null;
        };
        WorkshopTopicScreenPlayableItem: {
            /** Format: int32 */
            count: number;
            /** Format: int32 */
            minimum: number;
        };
        TeamScreen: {
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE" | "CLOSE" | "REOPEN" | "MARK_OFFICIAL" | "UNMARK_OFFICIAL")[];
            members: components["schemas"]["TeamMemberItem"][];
        };
        PlayerRowItem: {
            player: components["schemas"]["PlayerCard"];
            /** @enum {string} */
            presence: "ONLINE" | "IN_ROOM" | "IN_GAME" | "OFFLINE";
            /** Format: date-time */
            lastSeenAt: string | null;
        };
        TeamCandidatesScreen: {
            players: components["schemas"]["PlayerRowItem"][];
        };
        SearchResponseWorkshopQuestionRow: {
            content: components["schemas"]["WorkshopQuestionRow"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        WorkshopQuestionRow: {
            /** Format: uuid */
            questionId: string;
            text: string;
            /** @enum {string} */
            status: "PENDING" | "APPROVED" | "SUSPENDED" | "ARCHIVED" | "REJECTED";
            translated: boolean;
            /** Format: int32 */
            openReports: number;
            mine: boolean;
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "SUSPEND" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
        };
        WorkshopQuestionsScreen: {
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE" | "CLOSE" | "REOPEN" | "MARK_OFFICIAL" | "UNMARK_OFFICIAL")[];
            questions: components["schemas"]["QuestionCountItem"];
            page: components["schemas"]["SearchResponseWorkshopQuestionRow"];
        };
        QuestionContent: {
            /** @enum {string} */
            language: "fr" | "en";
            text: string;
            answers: {
                A?: string;
                B?: string;
                C?: string;
                D?: string;
            };
            imageAlt: string | null;
        };
        QuestionEditorScreen: {
            /** Format: uuid */
            questionId: string;
            contents: {
                fr?: components["schemas"]["QuestionContent"];
                en?: components["schemas"]["QuestionContent"];
            };
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            imageUrl: string | null;
            /** @enum {string} */
            status: "PENDING" | "APPROVED" | "SUSPENDED" | "ARCHIVED" | "REJECTED";
            rejectionReason: string | null;
            /** @enum {string|null} */
            suspensionReason: "AUTO_REPORT_THRESHOLD" | "MANUAL" | null;
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "SUSPEND" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
            frozen: boolean;
        };
        OpenReportItem: {
            /** Format: uuid */
            reportId: string;
            reasons: ("QUESTION" | "IMAGE" | "ANSWERS" | "IMAGE_RIGHTS")[];
            comment: string | null;
            /** @enum {string} */
            language: "fr" | "en";
            /** Format: date-time */
            createdAt: string;
        };
        QuestionReportsScreen: {
            topic: components["schemas"]["TopicItem"];
            queue: string[];
            question: components["schemas"]["WorkshopQuestionView"];
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            suspended: boolean;
            reported: components["schemas"]["ReportedContentItem"] | null;
            open: components["schemas"]["OpenReportItem"][];
            reasons: components["schemas"]["ReasonCountItem"][];
            history: components["schemas"]["ReportHistoryItem"] | null;
            /** Format: uuid */
            highlight: string | null;
        };
        ReasonCountItem: {
            /** @enum {string} */
            reason: "QUESTION" | "IMAGE" | "ANSWERS" | "IMAGE_RIGHTS";
            /** Format: int32 */
            count: number;
        };
        ReportHistoryItem: {
            /** Format: int32 */
            closedCount: number;
            /** @enum {string} */
            lastOutcome: "OPEN" | "RESOLVED" | "DISMISSED";
            /** Format: date-time */
            lastReviewedAt: string;
        };
        ReportedContentItem: {
            question: components["schemas"]["WorkshopQuestionView"];
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
        };
        WorkshopQuestionView: {
            /** Format: uuid */
            questionId: string;
            text: string;
            answers: {
                A?: string;
                B?: string;
                C?: string;
                D?: string;
            };
            imageUrl: string | null;
            imageAlt: string | null;
        };
        ModerationQuestionItem: {
            question: components["schemas"]["WorkshopQuestionView"];
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            mine: boolean;
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "SUSPEND" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
        };
        ModerationScreen: {
            pending: components["schemas"]["SearchResponseModerationQuestionItem"];
            reported: components["schemas"]["ReportedQuestionItem"][];
        };
        ReportedQuestionItem: {
            /** Format: uuid */
            questionId: string;
            text: string;
            suspended: boolean;
            /** Format: int32 */
            openReports: number;
            reasons: components["schemas"]["ReasonCountItem"][];
        };
        SearchResponseModerationQuestionItem: {
            content: components["schemas"]["ModerationQuestionItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        SameNameScreen: {
            sameName: components["schemas"]["TopicItem"] | null;
        };
        SearchResponseTopicItem: {
            content: components["schemas"]["TopicItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        TopicsScreen: {
            universes: components["schemas"]["TopicsScreenUniverse"][];
            topics: components["schemas"]["SearchResponseTopicItem"];
        };
        TopicsScreenUniverse: {
            /** @enum {string} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD";
            /** Format: int64 */
            count: number;
        };
        LeaderboardRowItem: {
            /** Format: int32 */
            rank: number;
            player: components["schemas"]["PlayerCard"];
            /** Format: int32 */
            xp: number;
        };
        MasteryItem: {
            /** Format: int32 */
            xp: number;
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** @enum {string|null} */
            nextTier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT" | null;
            /** Format: int32 */
            progressPercent: number;
            /** Format: int32 */
            remainingXp: number;
        };
        MatchItem: {
            /** Format: uuid */
            gameId: string;
            topic: components["schemas"]["TopicItem"] | null;
            opponent: components["schemas"]["PlayerCard"] | null;
            /** @enum {string} */
            opponentType: "BOT" | "HUMAN";
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            friendly: boolean;
            /** @enum {string} */
            outcome: "WIN" | "LOSS" | "DRAW" | "IN_PROGRESS" | "CANCELLED";
            /** Format: int32 */
            score: number;
            /** Format: int32 */
            opponentScore: number;
            /** Format: int32 */
            xp: number | null;
            /** Format: int32 */
            ratingChange: number | null;
            /** Format: date-time */
            playedAt: string;
        };
        TopicScreen: {
            /** Format: uuid */
            topicId: string;
            name: string;
            description: string | null;
            /** @enum {string} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD";
            bannerUrl: string | null;
            pictogramUrl: string | null;
            official: boolean;
            closed: boolean;
            /** Format: int32 */
            followers: number;
            /** Format: int32 */
            questions: number;
            following: boolean;
            /** @enum {string|null} */
            role: "CREATOR" | "ADMIN" | "WRITER" | null;
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE" | "CLOSE" | "REOPEN" | "MARK_OFFICIAL" | "UNMARK_OFFICIAL")[];
            mastery: components["schemas"]["MasteryItem"];
            /** Format: int32 */
            playedQuestions: number;
            leaderboard: components["schemas"]["LeaderboardRowItem"][];
            me: components["schemas"]["LeaderboardRowItem"] | null;
            recentGames: components["schemas"]["MatchItem"][];
            /** Format: int32 */
            totalGames: number;
            titles: components["schemas"]["TopicTitleItem"][];
        };
        TopicTitleItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            title: string | null;
            /** Format: int32 */
            xpThreshold: number;
            /** Format: date-time */
            unlockedAt: string | null;
            worn: boolean;
        };
        LeaderboardScreen: {
            topic: components["schemas"]["TopicItem"];
            /** @enum {string} */
            period: "ALL_TIME" | "MONTHLY";
            month: string | null;
            /** @enum {string} */
            scope: "WORLD" | "FOLLOWING" | "COUNTRY";
            country: string | null;
            rows: components["schemas"]["SearchResponseLeaderboardRowItem"];
            me: components["schemas"]["LeaderboardRowItem"] | null;
        };
        SearchResponseLeaderboardRowItem: {
            content: components["schemas"]["LeaderboardRowItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        EquippedTitleItem: {
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            topicId: string;
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            title: string | null;
        };
        SearchResponseTitleItem: {
            content: components["schemas"]["TitleItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        TitleItem: {
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            topicId: string;
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            title: string | null;
            /** Format: date-time */
            unlockedAt: string;
        };
        TitlesScreen: {
            equipped: components["schemas"]["EquippedTitleItem"] | null;
            titles: components["schemas"]["SearchResponseTitleItem"];
        };
        SearchResponsePlayerRowItem: {
            content: components["schemas"]["PlayerRowItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        SocialScreen: {
            /** Format: int32 */
            following: number;
            /** Format: int32 */
            followers: number;
            /** @enum {string} */
            tab: "ALL" | "FOLLOWING" | "FOLLOWERS";
            players: components["schemas"]["SearchResponsePlayerRowItem"];
        };
        DuelPlayerCard: {
            player: components["schemas"]["PlayerCard"];
            /** Format: int32 */
            rating: number | null;
            country: string | null;
        };
        SeekerCard: {
            player: components["schemas"]["DuelPlayerCard"];
            title: components["schemas"]["EquippedTitleItem"] | null;
            /** Format: int32 */
            wins: number;
            /** Format: int32 */
            duels: number;
            /** Format: int32 */
            ratingToWin: number;
        };
        ShellScreen: {
            /** Format: int32 */
            unreadNotifications: number;
            /** Format: int64 */
            challengesBadge: number;
            /** Format: int64 */
            moderationBadge: number;
            incomingRematch: components["schemas"]["ShellScreenIncomingRematch"] | null;
            activeGames: components["schemas"]["ShellScreenActiveGame"][];
            /** Format: int32 */
            waitingPlayers: number;
            quickMatch: components["schemas"]["ShellScreenOwnQuickMatch"];
        };
        ShellScreenActiveGame: {
            /** Format: uuid */
            gameId: string;
            topic: components["schemas"]["TopicItem"];
            opponent: components["schemas"]["PlayerCard"] | null;
            /** Format: date-time */
            createdAt: string;
        };
        ShellScreenIncomingRematch: {
            /** Format: uuid */
            challengeId: string;
            challenger: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"];
            /** Format: date-time */
            expiresAt: string;
        };
        ShellScreenOwnQuickMatch: {
            card: components["schemas"]["SeekerCard"] | null;
            visible: boolean;
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            quickMatchId: string | null;
            alert: components["schemas"]["ShellScreenOwnSeekerAlert"];
        };
        ShellScreenOwnSeekerAlert: {
            /** @enum {string} */
            duration: "HALF_HOUR" | "ONE_HOUR" | "TWO_HOURS";
            /** Format: date-time */
            until: string | null;
        };
        PremiumItem: {
            /** Format: date-time */
            until: string | null;
        };
        SettingsScreen: {
            email: string;
            linkedSocialAccounts: ("GOOGLE" | "FACEBOOK" | "TWITTER" | "GITHUB" | "LINKEDIN")[];
            /** Format: date */
            birthDate: string | null;
            premium: components["schemas"]["PremiumItem"] | null;
            /** @enum {string} */
            language: "fr" | "en";
            disabledNotificationCategories: ("FOLLOW" | "ROOM" | "REMATCH" | "MESSAGE" | "QUESTION" | "ACCOUNT")[];
            serverVersion: string;
        };
        BlockedPlayersScreen: {
            players: components["schemas"]["SearchResponsePlayerRowItem"];
        };
        SessionScreen: {
            player: components["schemas"]["PlayerCard"] | null;
            /** @enum {string} */
            language: "fr" | "en";
            premium: components["schemas"]["PremiumItem"] | null;
            staff: boolean;
            guest: boolean;
        };
        SearchesScreen: {
            searches: components["schemas"]["SearchesScreenSearchItem"][];
            quickMatches: components["schemas"]["SearchesScreenQuickMatchItem"][];
        };
        SearchesScreenQuickMatchItem: {
            /** Format: uuid */
            quickMatchId: string;
            seeker: components["schemas"]["SeekerCard"];
            topic: components["schemas"]["TopicItem"] | null;
        };
        SearchesScreenSearchItem: {
            /** Format: uuid */
            matchmakingId: string;
            seeker: components["schemas"]["SeekerCard"];
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: date-time */
            startedAt: string;
            /** Format: date-time */
            deadlineAt: string;
        };
        SearchScreen: {
            topics: components["schemas"]["TopicItem"][];
            players: components["schemas"]["PlayerRowItem"][];
        };
        ChatItem: {
            /** @enum {string} */
            status: "OPEN" | "REPLY_AWAITED" | "ENDED";
            /** Format: int32 */
            unread: number;
            messages: components["schemas"]["ChatItemMessage"][];
            emotes: ("BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE")[];
            quickReplies: ("HELLO" | "ARE_YOU_READY" | "COMING" | "TWO_MINUTES" | "GOOD_LUCK" | "WELL_PLAYED" | "GOOD_GAME" | "THANKS" | "UNLUCKY" | "PLAY_AGAIN" | "SEE_YOU")[];
        };
        ChatItemMessage: {
            /** Format: uuid */
            messageId: string;
            /** Format: uuid */
            authorId: string;
            /** @enum {string|null} */
            emote: "BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE" | null;
            /** @enum {string|null} */
            quickReply: "HELLO" | "ARE_YOU_READY" | "COMING" | "TWO_MINUTES" | "GOOD_LUCK" | "WELL_PLAYED" | "GOOD_GAME" | "THANKS" | "UNLUCKY" | "PLAY_AGAIN" | "SEE_YOU" | null;
            /** Format: date-time */
            sentAt: string;
        };
        RoomScreen: {
            /** Format: uuid */
            roomId: string;
            /** @enum {string} */
            origin: "SHARED" | "CHALLENGE" | "REMATCH" | "MATCHMAKING" | "BOT";
            topic: components["schemas"]["TopicItem"];
            players: components["schemas"]["DuelPlayerCard"][];
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            state: components["schemas"]["RoomState"];
            chat: components["schemas"]["ChatItem"] | null;
        };
        RoomState: {
            /** @enum {string} */
            status: "WAITING_PLAYERS" | "COMPLETED" | "CANCELLED" | "EXPIRED" | "FAILED";
            /** Format: date-time */
            expiresAt: string;
            places: components["schemas"]["RoomStatePlace"][];
            /** Format: date-time */
            startsAt: string | null;
            /** Format: uuid */
            gameId: string | null;
            /** @enum {string|null} */
            failureReason: "TOPIC_NOT_AVAILABLE_IN_LANGUAGE" | "TOPIC_UNAVAILABLE" | null;
        };
        RoomStatePlace: {
            /** Format: uuid */
            playerId: string;
            /** @enum {string} */
            role: "INITIATOR" | "INVITEE" | "GUEST";
            present: boolean;
            /** Format: date-time */
            remindableAt: string | null;
        };
        QuickMatchScreen: {
            /** Format: uuid */
            quickMatchId: string;
            topic: components["schemas"]["TopicItem"] | null;
            opponent: components["schemas"]["DuelPlayerCard"] | null;
            /** Format: uuid */
            roomId: string | null;
        };
        BadgeCollection: {
            /** Format: int32 */
            earnedCount: number;
            /** Format: int32 */
            totalCount: number;
            badges: components["schemas"]["BadgeCollectionItem"][];
        };
        BadgeCollectionItem: {
            /** @enum {string} */
            code: "FIRST_WIN" | "LIGHTNING" | "PERFECT" | "STREAK_MASTER" | "DUELIST" | "WINNER" | "MASTER" | "SERIES" | "ASSIDUITY" | "PRECISION" | "SPEED" | "VISION" | "SOCIAL" | "CHALLENGES" | "EXPLORER" | "COLLECTOR";
            /** @enum {string} */
            type: "LADDER" | "FEAT";
            /** @enum {string} */
            family: "VOLUME" | "VICTORY" | "MASTERY" | "EXPLOIT" | "SERIES" | "ASSIDUITY" | "SOCIAL" | "CHALLENGES" | "VISION" | "PRECISION" | "SPEED" | "EXPLORATION" | "COLLECTION";
            /** @enum {string} */
            metric: "HUMAN_DUELS" | "HUMAN_WINS" | "TOPIC_MASTERY" | "DISTINCT_TOPICS" | "WIN_STREAK" | "PERFECT_DUELS" | "FAST_ANSWERS" | "DAILY_STREAK" | "FOLLOWERS_GAINED" | "CHALLENGES_SENT" | "IMAGE_CORRECT" | "EARNED_BADGES" | "ONE_SHOT";
            /** Format: int32 */
            current: number;
            tiers: components["schemas"]["BadgeTierItem"][];
        };
        BadgeTierItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            target: number;
            /** Format: date-time */
            earnedAt: string | null;
        };
        ProfileScreen: {
            player: components["schemas"]["PlayerCard"] | null;
            bannerUrl: string | null;
            equippedTitle: components["schemas"]["EquippedTitleItem"] | null;
            /** Format: int32 */
            rating: number | null;
            /** Format: int32 */
            peakRating: number;
            country: string | null;
            bio: string | null;
            /** Format: int32 */
            games: number;
            /** Format: int32 */
            followers: number;
            /** Format: int32 */
            following: number;
            statistics: components["schemas"]["ProfileScreenStatistics"];
            badges: components["schemas"]["BadgeCollection"];
            recentTitles: components["schemas"]["TitleItem"][];
            /** Format: int32 */
            totalTitles: number;
            recentGames: components["schemas"]["MatchItem"][];
            /** Format: int32 */
            totalGames: number;
        };
        ProfileScreenStatistics: {
            /** Format: int32 */
            currentStreak: number;
            /** Format: int32 */
            wins: number;
            /** Format: int32 */
            draws: number;
            /** Format: int32 */
            losses: number;
            topics: components["schemas"]["TopicsDonut"];
        };
        TopicsDonut: {
            segments: components["schemas"]["TopicsDonutSegment"][];
            /** Format: int32 */
            otherGames: number;
        };
        TopicsDonutSegment: {
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            topicId: string;
            /** Format: int32 */
            games: number;
        };
        PlayedTopicItem: {
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            topicId: string;
            /** Format: int32 */
            games: number;
            /** Format: int32 */
            xp: number;
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
        };
        SearchResponsePlayedTopicItem: {
            content: components["schemas"]["PlayedTopicItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        ActivityDay: {
            /** Format: date */
            date: string;
            /** Format: int32 */
            games: number;
        };
        StreakScreen: {
            /** Format: int32 */
            currentStreak: number;
            /** Format: int32 */
            longestStreak: number;
            /** Format: int32 */
            totalActiveDays: number;
            /** Format: date */
            from: string;
            /** Format: date */
            to: string;
            days: components["schemas"]["ActivityDay"][];
        };
        ProfileEditScreen: {
            pseudonym: string;
            bio: string | null;
            country: string | null;
            bannerUrl: string | null;
            avatar: components["schemas"]["PlayerAvatar"] | null;
        };
        AvatarTraitItem: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            trait: string;
            value: string;
        };
        CollectionScreen: {
            cosmetics: components["schemas"]["CosmeticItem"][];
        };
        CosmeticItem: {
            /** @enum {string} */
            code: "BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE";
            /** @enum {string} */
            type: "AVATAR_STYLE" | "AVATAR_TRAIT" | "EMOTE";
            /** @enum {string|null} */
            avatarStyle: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS" | null;
            avatarTrait: components["schemas"]["AvatarTraitItem"] | null;
            /** Format: date-time */
            acquiredAt: string | null;
            unlocks: components["schemas"]["CosmeticItemUnlock"][];
            usable: boolean;
        };
        CosmeticItemCondition: {
            /** @enum {string} */
            code: "FIRST_WIN" | "LIGHTNING" | "PERFECT" | "STREAK_MASTER" | "DUELIST" | "WINNER" | "MASTER" | "SERIES" | "ASSIDUITY" | "PRECISION" | "SPEED" | "VISION" | "SOCIAL" | "CHALLENGES" | "EXPLORER" | "COLLECTOR";
            /** @enum {string} */
            type: "LADDER" | "FEAT";
            /** @enum {string} */
            family: "VOLUME" | "VICTORY" | "MASTERY" | "EXPLOIT" | "SERIES" | "ASSIDUITY" | "SOCIAL" | "CHALLENGES" | "VISION" | "PRECISION" | "SPEED" | "EXPLORATION" | "COLLECTION";
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** @enum {string} */
            metric: "HUMAN_DUELS" | "HUMAN_WINS" | "TOPIC_MASTERY" | "DISTINCT_TOPICS" | "WIN_STREAK" | "PERFECT_DUELS" | "FAST_ANSWERS" | "DAILY_STREAK" | "FOLLOWERS_GAINED" | "CHALLENGES_SENT" | "IMAGE_CORRECT" | "EARNED_BADGES" | "ONE_SHOT";
            /** Format: int32 */
            target: number;
            /** Format: int32 */
            progress: number;
        };
        CosmeticItemUnlock: {
            /** @enum {string} */
            type: "FREE" | "BADGE" | "PREMIUM";
            condition: components["schemas"]["CosmeticItemCondition"] | null;
        };
        HeadToHead: {
            /** Format: int32 */
            played: number;
            /** Format: int32 */
            wins: number;
            /** Format: int32 */
            losses: number;
            /** Format: int32 */
            draws: number;
        };
        PlayerScreen: {
            player: components["schemas"]["PlayerCard"];
            bannerUrl: string | null;
            equippedTitle: components["schemas"]["EquippedTitleItem"] | null;
            /** Format: int32 */
            rating: number | null;
            country: string | null;
            bio: string | null;
            /** @enum {string} */
            presence: "ONLINE" | "IN_ROOM" | "IN_GAME" | "OFFLINE";
            /** Format: date-time */
            lastSeenAt: string | null;
            following: boolean;
            blocked: boolean;
            headToHead: components["schemas"]["HeadToHead"];
            recentGames: components["schemas"]["MatchItem"][];
        };
        NotificationItem: {
            /** Format: uuid */
            notificationId: string;
            /** @enum {string} */
            type: "FOLLOW" | "CHALLENGE_RECEIVED" | "CHALLENGE_DECLINED" | "CHALLENGE_ACCEPTED" | "WIZZ" | "PLAYER_SEEKING" | "QUESTION_REPORTED" | "TOPIC_UNPUBLISHED" | "TOPIC_MEMBER_ADDED" | "ACCOUNT_SUSPENDED" | "CHAT_MESSAGE" | "PLAYER_REPORTED" | "CONTENT_NOTICE_RECEIVED" | "PLAYER_REGISTERED";
            actor: components["schemas"]["PlayerCard"] | null;
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: uuid */
            sourceId: string;
            /** Format: uuid */
            gameId: string | null;
            /** Format: uuid */
            roomId: string | null;
            /** @enum {string|null} */
            topicUnpublishReason: "NOT_ENOUGH_QUESTIONS" | "ACCOUNT_DELETION" | null;
            /** @enum {string|null} */
            emote: "BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE" | null;
            /** @enum {string|null} */
            quickReply: "HELLO" | "ARE_YOU_READY" | "COMING" | "TWO_MINUTES" | "GOOD_LUCK" | "WELL_PLAYED" | "GOOD_GAME" | "THANKS" | "UNLUCKY" | "PLAY_AGAIN" | "SEE_YOU" | null;
            seekers: components["schemas"]["NotificationItemSeekerLine"][];
            /** Format: date-time */
            expiresAt: string | null;
            read: boolean;
            /** Format: date-time */
            createdAt: string;
        };
        NotificationItemSeekerLine: {
            player: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"] | null;
        };
        NotificationsScreen: {
            /** Format: int32 */
            unread: number;
            notifications: components["schemas"]["SearchResponseNotificationItem"];
        };
        SearchResponseNotificationItem: {
            content: components["schemas"]["NotificationItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        MatchmakingScreen: {
            /** Format: uuid */
            matchmakingId: string;
            topic: components["schemas"]["TopicItem"] | null;
            opponent: components["schemas"]["DuelPlayerCard"] | null;
            state: components["schemas"]["MatchmakingState"];
        };
        MatchmakingState: {
            /** @enum {string} */
            status: "PREPARING" | "SEARCHING" | "COMPLETED" | "CANCELLED" | "EXPIRED";
            /** Format: date-time */
            startedAt: string | null;
            /** Format: date-time */
            deadlineAt: string | null;
            /** Format: uuid */
            opponentId: string | null;
            /** Format: uuid */
            roomId: string | null;
        };
        HomeScreen: {
            pseudonym: string | null;
            premium: boolean;
            /** Format: int32 */
            rating: number | null;
            /** Format: int32 */
            streak: number;
            trending: components["schemas"]["TopicItem"][];
            fresh: components["schemas"]["TopicItem"][];
        };
        FollowedTopicsScreen: {
            universes: components["schemas"]["FollowedTopicsScreenUniverse"][];
            /** Format: int64 */
            total: number;
            topics: components["schemas"]["SearchResponseTopicItem"];
        };
        FollowedTopicsScreenUniverse: {
            /** @enum {string} */
            category: "ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD";
            /** Format: int64 */
            count: number;
        };
        HistoryScreen: {
            matches: components["schemas"]["SearchResponseMatchItem"];
            opponent: components["schemas"]["PlayerCard"] | null;
            topic: components["schemas"]["TopicItem"] | null;
        };
        SearchResponseMatchItem: {
            content: components["schemas"]["MatchItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        AnswerView: {
            /** @enum {string|null} */
            choice: "A" | "B" | "C" | "D" | null;
            correct: boolean;
            /** Format: int32 */
            points: number;
            /** Format: int64 */
            timeMs: number;
        };
        DuelRound: {
            /** Format: int32 */
            round: number;
            bonus: boolean;
            /** @enum {string} */
            status: "CREATED" | "ANNOUNCED" | "QUESTION_SHOWN" | "ANSWERABLE" | "CLOSED";
            /** Format: date-time */
            introAt: string | null;
            /** Format: date-time */
            shownAt: string | null;
            /** Format: date-time */
            revealAt: string | null;
            /** Format: date-time */
            revealedAt: string | null;
            /** Format: date-time */
            answerDeadlineAt: string | null;
            /** Format: date-time */
            closedAt: string | null;
            question: components["schemas"]["QuestionView"] | null;
            /** @enum {string|null} */
            correctAnswer: "A" | "B" | "C" | "D" | null;
            myAnswer: components["schemas"]["AnswerView"] | null;
            opponentAnswer: components["schemas"]["AnswerView"] | null;
        };
        DuelScreen: {
            /** Format: uuid */
            gameId: string;
            topic: components["schemas"]["TopicItem"];
            me: components["schemas"]["DuelPlayerCard"];
            opponent: components["schemas"]["DuelPlayerCard"] | null;
            myTitle: components["schemas"]["EquippedTitleItem"] | null;
            opponentTitle: components["schemas"]["EquippedTitleItem"] | null;
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            questionImageUrls: string[];
            state: components["schemas"]["DuelState"];
        };
        DuelState: {
            /** Format: uuid */
            gameId: string;
            /** @enum {string} */
            status: "IN_PROGRESS" | "FINISHED" | "CANCELED";
            ready: boolean;
            /** Format: date-time */
            startedAt: string | null;
            /** Format: date-time */
            endedAt: string | null;
            /** Format: uuid */
            winnerId: string | null;
            /** Format: uuid */
            forfeiterId: string | null;
            /** @enum {string|null} */
            cancelReason: "PLAYER_CANCELLED" | "GAME_EXPIRED" | "GAME_STALLED" | "ACCOUNT_DELETED" | "PLAYERS_NOT_READY" | null;
            /** Format: int32 */
            myScore: number;
            /** Format: int32 */
            opponentScore: number;
            rounds: components["schemas"]["DuelRound"][];
            /** Format: date-time */
            opponentForfeitAt: string | null;
            /** Format: int64 */
            version: number;
        };
        QuestionView: {
            /** Format: uuid */
            questionId: string;
            text: string;
            answers: {
                A?: string;
                B?: string;
                C?: string;
                D?: string;
            };
            imageUrl: string | null;
            imageAlt: string | null;
            /** @enum {string|null} */
            difficulty: "EASY" | "MEDIUM" | "HARD" | "EXPERT" | null;
        };
        BadgeItem: {
            /** @enum {string} */
            code: "FIRST_WIN" | "LIGHTNING" | "PERFECT" | "STREAK_MASTER" | "DUELIST" | "WINNER" | "MASTER" | "SERIES" | "ASSIDUITY" | "PRECISION" | "SPEED" | "VISION" | "SOCIAL" | "CHALLENGES" | "EXPLORER" | "COLLECTOR";
            /** @enum {string} */
            type: "LADDER" | "FEAT";
            /** @enum {string} */
            family: "VOLUME" | "VICTORY" | "MASTERY" | "EXPLOIT" | "SERIES" | "ASSIDUITY" | "SOCIAL" | "CHALLENGES" | "VISION" | "PRECISION" | "SPEED" | "EXPLORATION" | "COLLECTION";
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** @enum {string} */
            metric: "HUMAN_DUELS" | "HUMAN_WINS" | "TOPIC_MASTERY" | "DISTINCT_TOPICS" | "WIN_STREAK" | "PERFECT_DUELS" | "FAST_ANSWERS" | "DAILY_STREAK" | "FOLLOWERS_GAINED" | "CHALLENGES_SENT" | "IMAGE_CORRECT" | "EARNED_BADGES" | "ONE_SHOT";
            /** Format: int32 */
            target: number;
            next: components["schemas"]["NextBadgeItem"] | null;
            cosmetics: components["schemas"]["EarnedCosmeticItem"][];
        };
        EarnedCosmeticItem: {
            /** @enum {string} */
            code: "BASE_AVATAR" | "MICAH_AVATAR" | "LORELEI_AVATAR" | "NOTIONISTS_AVATAR" | "MICAH_ROUND_GLASSES_TRAIT" | "MICAH_SQUARE_GLASSES_TRAIT" | "CLAP_EMOTE" | "FIRE_EMOTE" | "LAUGH_EMOTE" | "OUCH_EMOTE" | "GG_EMOTE" | "WAVE_EMOTE" | "READY_EMOTE" | "COOL_EMOTE" | "HEART_EMOTE" | "WINK_EMOTE" | "STAR_EMOTE" | "ROCKET_EMOTE" | "SKULL_EMOTE" | "CROWN_EMOTE";
            /** @enum {string} */
            type: "AVATAR_STYLE" | "AVATAR_TRAIT" | "EMOTE";
            /** @enum {string|null} */
            avatarStyle: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS" | null;
            avatarTrait: components["schemas"]["AvatarTraitItem"] | null;
        };
        NextBadgeItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            target: number;
        };
        ResultScreen: {
            /** Format: uuid */
            gameId: string;
            /** @enum {string} */
            outcome: "WIN" | "LOSS" | "DRAW" | "IN_PROGRESS" | "CANCELLED";
            /** Format: uuid */
            forfeiterId: string | null;
            /** @enum {string|null} */
            cancelReason: "PLAYER_CANCELLED" | "GAME_EXPIRED" | "GAME_STALLED" | "ACCOUNT_DELETED" | "PLAYERS_NOT_READY" | null;
            topic: components["schemas"]["TopicItem"];
            me: components["schemas"]["DuelPlayerCard"];
            opponent: components["schemas"]["DuelPlayerCard"] | null;
            opponentPresent: boolean;
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            friendly: boolean;
            /** Format: int32 */
            myScore: number;
            /** Format: int32 */
            opponentScore: number;
            tally: components["schemas"]["ResultScreenTally"];
            gains: components["schemas"]["ResultScreenGains"] | null;
            elo: components["schemas"]["ResultScreenElo"] | null;
            mastery: components["schemas"]["ResultScreenMastery"] | null;
            badges: components["schemas"]["BadgeItem"][];
            streaks: components["schemas"]["ResultScreenStreaks"] | null;
            /** Format: int32 */
            streakDay: number | null;
            rounds: components["schemas"]["ReviewRound"][];
            chat: components["schemas"]["ChatItem"] | null;
        };
        ResultScreenElo: {
            /** Format: int32 */
            rating: number;
            /** Format: int32 */
            ratingChange: number;
            rated: boolean;
            /** Format: int32 */
            peakRating: number;
            /** Format: int32 */
            ratedGames: number;
            /** Format: int32 */
            opponentRating: number | null;
            /** Format: int32 */
            opponentRatingChange: number;
            opponentRated: boolean;
        };
        ResultScreenGains: {
            /** Format: int32 */
            xp: number;
            /** Format: int32 */
            victoryBonus: number;
        };
        ResultScreenMastery: {
            /** Format: int32 */
            xp: number;
            /** Format: int32 */
            xpGained: number;
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** @enum {string|null} */
            nextTier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT" | null;
            /** Format: int32 */
            progressPercent: number;
            /** Format: int32 */
            remainingXp: number;
            reachedTitles: components["schemas"]["ResultScreenReachedTitle"][];
        };
        ResultScreenReachedTitle: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            title: string | null;
        };
        ResultScreenStreaks: {
            /** Format: int32 */
            mine: number;
            /** Format: int32 */
            opponent: number;
        };
        ResultScreenTally: {
            /** Format: int32 */
            basePoints: number;
            /** Format: int32 */
            speedBonus: number;
            /** Format: int32 */
            correctAnswers: number;
            /** Format: int32 */
            fastAnswers: number;
            /** Format: int32 */
            answeredRounds: number;
            /** Format: int32 */
            totalRounds: number;
        };
        ReviewRound: {
            /** Format: int32 */
            round: number;
            bonus: boolean;
            question: components["schemas"]["QuestionView"];
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            myAnswer: components["schemas"]["AnswerView"] | null;
            opponentAnswer: components["schemas"]["AnswerView"] | null;
        };
        AcceptedChallengeItem: {
            /** Format: uuid */
            challengeId: string;
            opponent: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"];
            rematch: boolean;
            sent: boolean;
            /** @enum {string} */
            status: "PENDING" | "ROOM_OPENED" | "DECLINED" | "CANCELLED" | "EXPIRED";
            /** Format: uuid */
            roomId: string | null;
        };
        ChallengeItem: {
            /** Format: uuid */
            challengeId: string;
            opponent: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"];
            rematch: boolean;
            /** Format: date-time */
            issuedAt: string;
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            remindableAt: string | null;
        };
        ChallengesScreen: {
            counts: components["schemas"]["ChallengesScreenCounts"];
            received: components["schemas"]["SearchResponseChallengeItem"];
            sent: components["schemas"]["ChallengeItem"][];
            accepted: components["schemas"]["AcceptedChallengeItem"][];
            challengeRooms: components["schemas"]["RoomItem"][];
            sharedRooms: components["schemas"]["RoomItem"][];
        };
        ChallengesScreenCounts: {
            /** Format: int64 */
            received: number;
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            rooms: number;
        };
        RoomItem: {
            /** Format: uuid */
            roomId: string;
            /** @enum {string} */
            origin: "SHARED" | "CHALLENGE" | "REMATCH" | "MATCHMAKING" | "BOT";
            topic: components["schemas"]["TopicItem"];
            opponent: components["schemas"]["PlayerCard"] | null;
            /** Format: date-time */
            expiresAt: string;
        };
        SearchResponseChallengeItem: {
            content: components["schemas"]["ChallengeItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        AvatarScreen: {
            loadout: components["schemas"]["PlayerLoadout"];
            cosmetics: components["schemas"]["CosmeticItem"][];
        };
        AvatarStyleAccess: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            /** @enum {string} */
            state: "AVAILABLE" | "REWARD_LOCKED" | "PREMIUM_LOCKED";
        };
        EquippedTitle: {
            /** Format: uuid */
            topicId: string;
            tier: string;
        };
        PlayerLoadout: {
            /** Format: uuid */
            playerId: string;
            avatar: components["schemas"]["PlayerAvatar"] | null;
            title: components["schemas"]["EquippedTitle"] | null;
            premium: boolean;
            styles: components["schemas"]["AvatarStyleAccess"][];
            /** Format: int64 */
            version: number;
        };
        PseudonymAvailability: {
            pseudonym: string;
            valid: boolean;
            available: boolean;
        };
        ServerTime: {
            /** Format: date-time */
            serverTime: string;
            /** Format: int64 */
            epochMillis: number;
        };
        AdminProfileItem: {
            player: components["schemas"]["PlayerCard"];
            bio: string | null;
            country: string | null;
            bannerUrl: string | null;
        };
        AdminUser: {
            /** Format: uuid */
            userId: string;
            email: string;
            /** @enum {string} */
            status: "ACTIVE" | "SUSPENDED" | "DELETED";
            /** Format: date-time */
            suspendedUntil: string | null;
            /** Format: date-time */
            createdAt: string;
            protectedAccount: boolean;
            staff: boolean;
            /** Format: int32 */
            openReports: number;
            /** Format: int32 */
            totalReports: number;
            /** Format: date-time */
            lastReportedAt: string | null;
        };
        AdminUserReportItem: {
            report: components["schemas"]["UserReport"];
            reporter: components["schemas"]["PlayerCard"] | null;
        };
        PlayerReasonCount: {
            /** @enum {string} */
            reason: "HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER";
            /** Format: int64 */
            count: number;
        };
        StaffPlayerScreen: {
            account: components["schemas"]["AdminUser"];
            currentSuspension: components["schemas"]["UserSuspension"] | null;
            currentPremium: components["schemas"]["UserPremium"] | null;
            profile: components["schemas"]["AdminProfileItem"] | null;
            suspensions: components["schemas"]["UserSuspension"][];
            premiums: components["schemas"]["UserPremium"][];
            /** Format: int32 */
            openReports: number;
            /** Format: int32 */
            closedReports: number;
            openReasons: components["schemas"]["PlayerReasonCount"][];
            latestReports: components["schemas"]["AdminUserReportItem"][];
            actions: ("SUSPEND" | "REINSTATE" | "CLOSE_REPORTS" | "GRANT_PREMIUM" | "REVOKE_PREMIUM" | "DELETE")[];
        };
        UserPremium: {
            /** Format: uuid */
            premiumId: string;
            /** @enum {string} */
            source: "MANUAL" | "APP_STORE" | "PLAY" | "WEB";
            /** Format: date-time */
            premiumUntil: string | null;
            /** Format: uuid */
            grantedBy: string;
            /** Format: date-time */
            grantedAt: string;
            /** Format: date-time */
            revokedAt: string | null;
            /** Format: uuid */
            revokedBy: string | null;
            revocationNote: string | null;
        };
        UserReport: {
            /** Format: uuid */
            reportId: string;
            /** Format: uuid */
            threadId: string;
            /** Format: uuid */
            targetUserId: string;
            /** Format: uuid */
            reporterId: string;
            reasons: ("HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER")[];
            comment: string | null;
            /** @enum {string} */
            context: "PROFILE" | "GAME";
            /** Format: uuid */
            gameId: string | null;
            snapshot: string;
            /** @enum {string} */
            status: "OPEN" | "RESOLVED" | "DISMISSED";
            /** Format: date-time */
            createdAt: string;
            /** Format: uuid */
            reviewedBy: string | null;
            /** Format: date-time */
            reviewedAt: string | null;
            resolutionNote: string | null;
        };
        UserSuspension: {
            /** Format: uuid */
            suspensionId: string;
            /** @enum {string} */
            reason: "HARASSMENT" | "HATE_SPEECH" | "THREATS" | "IMPERSONATION" | "PRIVACY_VIOLATION" | "INAPPROPRIATE_CONTENT" | "SPAM" | "COPYRIGHT" | "CHEATING" | "EXPLOIT_ABUSE" | "MULTIPLE_ACCOUNTS" | "TERMS_VIOLATION" | "MINOR_SAFETY" | "FRAUD" | "OTHER";
            note: string | null;
            /** Format: uuid */
            suspendedBy: string;
            /** Format: date-time */
            suspendedAt: string;
            /** Format: date-time */
            suspendedUntil: string | null;
            /** Format: date-time */
            reinstatedAt: string | null;
            /** Format: uuid */
            reinstatedBy: string | null;
            /** @enum {string|null} */
            reinstatementReason: "MANUAL" | "EXPIRED" | null;
            reinstatementNote: string | null;
        };
        SearchResponseStaffTopicItem: {
            content: components["schemas"]["StaffTopicItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        StaffTopicItem: {
            topic: components["schemas"]["TopicItem"];
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
            closed: boolean;
            /** Format: int32 */
            todo: number;
            /** Format: int32 */
            notices: number;
        };
        StaffTopicsScreen: {
            universes: components["schemas"]["TopicsScreenUniverse"][];
            topics: components["schemas"]["SearchResponseStaffTopicItem"];
        };
        StaffQuestionScreen: {
            topic: components["schemas"]["TopicItem"];
            queue: string[];
            question: components["schemas"]["WorkshopQuestionView"];
            /** @enum {string} */
            correctAnswer: "A" | "B" | "C" | "D";
            /** @enum {string} */
            status: "PENDING" | "APPROVED" | "SUSPENDED" | "ARCHIVED" | "REJECTED";
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "SUSPEND" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
            reported: components["schemas"]["ReportedContentItem"] | null;
            reports: components["schemas"]["StaffReportItem"][];
            reasons: components["schemas"]["ReasonCountItem"][];
            history: components["schemas"]["ReportHistoryItem"] | null;
        };
        StaffReportItem: {
            /** Format: uuid */
            reportId: string;
            reporter: components["schemas"]["PlayerCard"] | null;
            reasons: ("QUESTION" | "IMAGE" | "ANSWERS" | "IMAGE_RIGHTS")[];
            comment: string | null;
            /** @enum {string} */
            language: "fr" | "en";
            /** Format: date-time */
            createdAt: string;
            /** @enum {string} */
            status: "OPEN" | "RESOLVED" | "DISMISSED";
        };
        AdminUserRow: {
            account: components["schemas"]["AdminUser"];
            player: components["schemas"]["PlayerCard"] | null;
        };
        SearchResponseAdminUserRow: {
            content: components["schemas"]["AdminUserRow"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        SearchResponseAdminUserReportItem: {
            content: components["schemas"]["AdminUserReportItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        StaffPlayerReportsScreen: {
            /** Format: int32 */
            total: number;
            reasons: components["schemas"]["PlayerReasonCount"][];
            reports: components["schemas"]["SearchResponseAdminUserReportItem"];
        };
        ModerationHomeScreen: {
            /** Format: int64 */
            players: number;
            /** Format: int64 */
            notices: number;
            /** Format: int64 */
            bugs: number;
        };
        SearchResponseStaffMediaUsage: {
            content: components["schemas"]["StaffMediaUsage"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        StaffMediaUsage: {
            /** Format: uuid */
            playerId: string;
            player: components["schemas"]["PlayerCard"] | null;
            /** Format: int64 */
            images: number;
            /** Format: int64 */
            bytes: number;
        };
        SearchResponseStaffMediaItem: {
            content: components["schemas"]["StaffMediaItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        StaffMediaItem: {
            key: string;
            /** @enum {string|null} */
            origin: "UPLOAD" | "SEED" | null;
            url: string;
            /** Format: int64 */
            sizeBytes: number;
            /** Format: date-time */
            lastModified: string;
            places: components["schemas"]["StaffMediaPlace"][];
            traces: ("GAME" | "REPORT")[];
            uploaders: components["schemas"]["StaffMediaUploader"][];
        };
        StaffMediaPlace: {
            /** @enum {string} */
            use: "PROFILE_BANNER" | "TOPIC_BANNER" | "PICTOGRAM" | "QUESTION";
            player: components["schemas"]["PlayerCard"] | null;
            topic: components["schemas"]["TopicItem"] | null;
        };
        StaffMediaScreen: {
            media: components["schemas"]["SearchResponseStaffMediaItem"];
            truncated: boolean;
        };
        StaffMediaUploader: {
            /** Format: uuid */
            playerId: string;
            player: components["schemas"]["PlayerCard"] | null;
        };
        ContentNoticeItem: {
            /** Format: uuid */
            noticeId: string;
            /** @enum {string} */
            category: "COPYRIGHT" | "IMAGE_RIGHTS" | "IMPERSONATION" | "OTHER_ILLEGAL";
            topic: components["schemas"]["TopicItem"] | null;
            contentUrl: string;
            notifierName: string;
            /** Format: date-time */
            receivedAt: string;
            /** @enum {string|null} */
            decision: "IMAGE_REMOVED" | "QUESTION_REMOVED" | "TOPIC_CLOSED" | "REJECTED" | null;
            /** Format: date-time */
            decidedAt: string | null;
        };
        ContentNoticesScreen: {
            topic: components["schemas"]["TopicItem"] | null;
            /** Format: int64 */
            waiting: number;
            notices: components["schemas"]["SearchResponseContentNoticeItem"];
        };
        SearchResponseContentNoticeItem: {
            content: components["schemas"]["ContentNoticeItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        ContentNoticeScreen: {
            /** Format: uuid */
            noticeId: string;
            /** @enum {string} */
            category: "COPYRIGHT" | "IMAGE_RIGHTS" | "IMPERSONATION" | "OTHER_ILLEGAL";
            topic: components["schemas"]["TopicItem"] | null;
            contentUrl: string;
            description: string;
            rightsEvidence: string | null;
            notifierName: string;
            notifierEmail: string;
            /** @enum {string} */
            notifierQuality: "RIGHTS_HOLDER" | "REPRESENTATIVE" | "THIRD_PARTY";
            reporter: components["schemas"]["PlayerCard"] | null;
            /** Format: date-time */
            receivedAt: string;
            /** @enum {string|null} */
            decision: "IMAGE_REMOVED" | "QUESTION_REMOVED" | "TOPIC_CLOSED" | "REJECTED" | null;
            decisionReason: string | null;
            /** Format: date-time */
            decidedAt: string | null;
            actions: "DECIDE"[];
        };
        BugReportItem: {
            /** Format: uuid */
            bugId: string;
            description: string;
            /** @enum {string} */
            platform: "WEB" | "IOS" | "ANDROID" | "SITE";
            appVersion: string | null;
            screenshot: boolean;
            /** Format: date-time */
            receivedAt: string;
            /** Format: date-time */
            closedAt: string | null;
        };
        BugReportsScreen: {
            /** Format: int64 */
            waiting: number;
            bugs: components["schemas"]["SearchResponseBugReportItem"];
        };
        SearchResponseBugReportItem: {
            content: components["schemas"]["BugReportItem"][];
            /** Format: int32 */
            pageNumber: number;
            /** Format: int32 */
            pageSize: number;
            /** Format: int64 */
            totalElements: number;
            /** Format: int32 */
            totalPages: number;
            sorts: components["schemas"]["SortResponse"][];
            first: boolean;
            last: boolean;
            empty: boolean;
        };
        BugReportScreen: {
            /** Format: uuid */
            bugId: string;
            description: string;
            screenshotUrl: string | null;
            /** @enum {string} */
            platform: "WEB" | "IOS" | "ANDROID" | "SITE";
            appVersion: string | null;
            clientVersion: string | null;
            serverVersion: string;
            device: string | null;
            reporter: components["schemas"]["PlayerCard"] | null;
            email: string | null;
            /** Format: date-time */
            receivedAt: string;
            /** Format: date-time */
            closedAt: string | null;
            actions: "CLOSE"[];
        };
        AdminMediaStats: {
            buckets: components["schemas"]["AdminMediaStatsBucketStats"][];
            assets: components["schemas"]["AdminMediaStatsAssetStats"];
            /** Format: int64 */
            orphanObjectCount: number;
            /** Format: int64 */
            orphanObjectBytes: number;
            /** Format: int64 */
            danglingAssetCount: number;
            truncated: boolean;
        };
        AdminMediaStatsAssetStats: {
            /** Format: int64 */
            count: number;
            /** Format: int64 */
            bytes: number;
            /** Format: int64 */
            owners: number;
        };
        AdminMediaStatsBucketStats: {
            origin: string;
            /** Format: int64 */
            count: number;
            /** Format: int64 */
            bytes: number;
        };
        AdminMediaDeleteResult: {
            /** Format: int32 */
            deletedObjects: number;
            /** Format: int32 */
            deletedAssets: number;
        };
        FeedSignal: {
            /** @enum {string} */
            type: "ACCOUNT" | "CHALLENGES" | "MATCHMAKINGS" | "QUICK_MATCHES" | "ROOMS" | "CHATS" | "NOTIFICATIONS" | "PROFILE" | "SETTINGS" | "PROGRESSION" | "COLLECTION" | "FOLLOWS" | "BLOCKS" | "FOLLOWED_TOPICS" | "GAMES" | "GAME_GAINS" | "WORKSHOP" | "MODERATION";
            ids: string[];
        };
        SearchesSignal: {
            /** Format: int32 */
            waitingPlayers: number;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    titles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                language: "fr" | "en";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicTitlesRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    publish: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unpublish: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    pictogram: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicPictogramRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearPictogram: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    name: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                language: "fr" | "en";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicNameRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    memberRole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                memberId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicMemberRoleRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    description: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                language: "fr" | "en";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicDescriptionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearDescription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                language: "fr" | "en";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    category: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicCategoryRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    banner: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTopicBannerRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearBanner: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    enter: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    leave: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    readInRoom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    resubmit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    close: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CloseOpenQuestionReportsRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    reject: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RejectQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    reinstate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReinstateQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    image: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateQuestionImageRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearImage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    correctAnswer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateQuestionCorrectAnswerRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    content: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
                language: "fr" | "en";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateQuestionContentRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    archive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ArchiveQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    restore: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    approve: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    language: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerLanguageRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    start: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StartSeekerAlertRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    stop: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    open: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuickMatchOpen"];
                };
            };
        };
    };
    close_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    change: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["QuickMatchPreferencesRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    register: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                installationId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RegisterPushDeviceRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unregister: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                installationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    pseudonym: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerPseudonymRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    country: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerCountryRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearCountry: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    bio: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerBioRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearBio: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    banner_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerBannerRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clearBanner_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    read: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notificationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    readAll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    enable: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: "FOLLOW" | "ROOM" | "REMATCH" | "MESSAGE" | "QUESTION" | "ACCOUNT";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    disable: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: "FOLLOW" | "ROOM" | "REMATCH" | "MESSAGE" | "QUESTION" | "ACCOUNT";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    wearTitle: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WearTitleRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    takeOffTitle: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    wearAvatar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WearAvatarRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    takeOffAvatar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    follow: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unfollow: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    follow_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unfollow_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    block: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unblock: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    birthDate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateBirthDateRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    start_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                matchmakingId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    answer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
                round: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AnswerQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    enterResult: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    leaveResult: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ready: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    forfeit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    readAfterGame: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    decline: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                challengeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    accept: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                challengeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    suspend: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SuspendUserRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    close_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CloseOpenUserReportsRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    reinstate_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReinstateUserRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    grantPremium: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GrantPremiumRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    withdrawPremium: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RevokePremiumRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    resolve: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                threadId: string;
                reportId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResolveUserReportRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    official: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unofficial: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    close_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CloseTopicRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    reopen: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    suspend_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SuspendQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTopicRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicCreated"];
                };
            };
        };
    };
    create_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateQuestionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuestionCreated"];
                };
            };
        };
    };
    addMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AddTopicMemberRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    clientError: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecordClientErrorRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    create_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateRoomRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RoomCreated"];
                };
            };
        };
    };
    remind: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    sendInRoom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SendMessageRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageCreated"];
                };
            };
        };
    };
    join: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                quickMatchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuickMatchRoomOpened"];
                };
            };
        };
    };
    report: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReportQuestionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    submit: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SubmitContentNoticeRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentNoticeReceipt"];
                };
            };
        };
    };
    submit_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SubmitBugRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BugReportReceipt"];
                };
            };
        };
    };
    report_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReportPlayerRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    upload: {
        parameters: {
            query?: {
                rightsDeclared?: boolean;
                termsVersion?: string;
                sourceNote?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadedMedia"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmAccountDeletionRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    requestDeletionCode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    create_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateMatchmakingRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MatchmakingCreated"];
                };
            };
        };
    };
    choose: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                matchmakingId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MatchmakingRoomOpened"];
                };
            };
        };
    };
    sendAfterGame: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SendMessageRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageCreated"];
                };
            };
        };
    };
    issue: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IssueChallengeRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChallengeIssued"];
                };
            };
        };
    };
    remind_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                challengeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    report_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReportBugRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BugReportReceipt"];
                };
            };
        };
    };
    purgeOrphans: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminMediaPurge"];
                };
            };
        };
    };
    decide: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DecideContentNoticeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentNoticeEntry"];
                };
            };
        };
    };
    close_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    workshop: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkshopScreen"];
                };
            };
        };
    };
    topic: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkshopTopicScreen"];
                };
            };
        };
    };
    team: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TeamScreen"];
                };
            };
        };
    };
    candidates: {
        parameters: {
            query: {
                q: string;
            };
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TeamCandidatesScreen"];
                };
            };
        };
    };
    questions: {
        parameters: {
            query?: {
                q?: string;
                status?: "PENDING" | "APPROVED" | "SUSPENDED" | "ARCHIVED" | "REJECTED";
                translated?: boolean;
                illustrated?: boolean;
                sort?: "RECENT" | "OLDEST" | "MOST_REPORTED" | "ALPHABETICAL";
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkshopQuestionsScreen"];
                };
            };
        };
    };
    editor: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuestionEditorScreen"];
                };
            };
        };
    };
    reports: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuestionReportsScreen"];
                };
            };
        };
    };
    moderation: {
        parameters: {
            query?: {
                sort?: "RECENT" | "OLDEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ModerationScreen"];
                };
            };
        };
    };
    sameName: {
        parameters: {
            query: {
                name: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SameNameScreen"];
                };
            };
        };
    };
    report_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                reportId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuestionReportsScreen"];
                };
            };
        };
    };
    topics: {
        parameters: {
            query?: {
                q?: string;
                categories?: ("ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD")[];
                scope?: "ALL" | "FOLLOWED" | "MINE";
                sort?: "POPULAR" | "MOST_PLAYED" | "RECENT";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicsScreen"];
                };
            };
        };
    };
    topic_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicScreen"];
                };
            };
        };
    };
    leaderboard: {
        parameters: {
            query?: {
                period?: "ALL_TIME" | "MONTHLY";
                month?: string;
                scope?: "WORLD" | "FOLLOWING" | "COUNTRY";
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LeaderboardScreen"];
                };
            };
        };
    };
    titles_1: {
        parameters: {
            query?: {
                q?: string;
                tier?: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
                sort?: "RECENT" | "OLDEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TitlesScreen"];
                };
            };
        };
    };
    social: {
        parameters: {
            query?: {
                tab?: "ALL" | "FOLLOWING" | "FOLLOWERS";
                q?: string;
                sort?: "PRESENCE" | "RECENT" | "OLDEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SocialScreen"];
                };
            };
        };
    };
    shell: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ShellScreen"];
                };
            };
        };
    };
    settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SettingsScreen"];
                };
            };
        };
    };
    blocked: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BlockedPlayersScreen"];
                };
            };
        };
    };
    session: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionScreen"];
                };
            };
        };
    };
    searches: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchesScreen"];
                };
            };
        };
    };
    search: {
        parameters: {
            query: {
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchScreen"];
                };
            };
        };
    };
    read_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RoomScreen"];
                };
            };
        };
    };
    read_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                quickMatchId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuickMatchScreen"];
                };
            };
        };
    };
    profile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProfileScreen"];
                };
            };
        };
    };
    topics_1: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchResponsePlayedTopicItem"];
                };
            };
        };
    };
    streak: {
        parameters: {
            query?: {
                from?: string;
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StreakScreen"];
                };
            };
        };
    };
    edit: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProfileEditScreen"];
                };
            };
        };
    };
    collection: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CollectionScreen"];
                };
            };
        };
    };
    player: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                playerId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlayerScreen"];
                };
            };
        };
    };
    notifications: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationsScreen"];
                };
            };
        };
    };
    read_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                matchmakingId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MatchmakingScreen"];
                };
            };
        };
    };
    home: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HomeScreen"];
                };
            };
        };
    };
    followed: {
        parameters: {
            query?: {
                categories?: ("ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD")[];
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FollowedTopicsScreen"];
                };
            };
        };
    };
    history: {
        parameters: {
            query?: {
                q?: string;
                opponentId?: string;
                topicId?: string;
                opponentType?: "BOT" | "HUMAN";
                outcome?: "WIN" | "LOSS" | "DRAW" | "IN_PROGRESS" | "CANCELLED";
                sort?: "RECENT" | "OLDEST" | "SCORE";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HistoryScreen"];
                };
            };
        };
    };
    read_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DuelScreen"];
                };
            };
        };
    };
    result: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                gameId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultScreen"];
                };
            };
        };
    };
    challenges: {
        parameters: {
            query?: {
                sort?: "EXPIRY" | "RECENT";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChallengesScreen"];
                };
            };
        };
    };
    read_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AvatarScreen"];
                };
            };
        };
    };
    availability: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pseudonym: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PseudonymAvailability"];
                };
            };
        };
    };
    clock: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServerTime"];
                };
            };
        };
    };
    reportedStaffPlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                reportId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffPlayerScreen"];
                };
            };
        };
    };
    staffTopics: {
        parameters: {
            query?: {
                q?: string;
                categories?: ("ARTS" | "BUSINESS" | "EDUCATION" | "ENTERTAINMENT" | "FOOD_AND_DRINK" | "GAMES" | "GENERAL" | "HISTORY" | "LITERATURE" | "MOVIES" | "MUSIC" | "NATURE" | "SCIENCE" | "SPORTS" | "TELEVISION" | "TECHNOLOGY" | "WORLD")[];
                scope?: "ALL" | "FOLLOWED" | "MINE";
                official?: boolean;
                status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
                closed?: boolean;
                todo?: boolean;
                reported?: boolean;
                sort?: "POPULAR" | "MOST_PLAYED" | "RECENT";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffTopicsScreen"];
                };
            };
        };
    };
    staffQuestion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffQuestionScreen"];
                };
            };
        };
    };
    staffPlayers: {
        parameters: {
            query?: {
                q?: string;
                reports?: "ANY" | "OPEN" | "CLOSED";
                reasons?: ("HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER")[];
                status?: "ACTIVE" | "SUSPENDED" | "DELETED";
                premium?: boolean;
                staff?: boolean;
                sort?: "RECENT" | "RECENT_REPORT" | "MOST_REPORTS";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchResponseAdminUserRow"];
                };
            };
        };
    };
    staffPlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffPlayerScreen"];
                };
            };
        };
    };
    staffPlayerReports: {
        parameters: {
            query?: {
                closed?: boolean;
                reason?: "HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER";
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffPlayerReportsScreen"];
                };
            };
        };
    };
    moderationHome: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ModerationHomeScreen"];
                };
            };
        };
    };
    staffMediaUsage: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchResponseStaffMediaUsage"];
                };
            };
        };
    };
    staffMedia: {
        parameters: {
            query?: {
                q?: string;
                origin?: "UPLOAD" | "SEED";
                uses?: ("PROFILE_BANNER" | "TOPIC_BANNER" | "PICTOGRAM" | "QUESTION")[];
                unused?: boolean;
                sort?: "RECENT" | "OLDEST" | "HEAVIEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffMediaScreen"];
                };
            };
        };
    };
    staffMediaObject: {
        parameters: {
            query: {
                key: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StaffMediaItem"];
                };
            };
        };
    };
    contentNotices: {
        parameters: {
            query?: {
                topicId?: string;
                decided?: boolean;
                sort?: "RECENT" | "OLDEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentNoticesScreen"];
                };
            };
        };
    };
    contentNotice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                noticeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentNoticeScreen"];
                };
            };
        };
    };
    bugReports: {
        parameters: {
            query?: {
                closed?: boolean;
                sort?: "RECENT" | "OLDEST";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BugReportsScreen"];
                };
            };
        };
    };
    bugReport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                bugId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BugReportScreen"];
                };
            };
        };
    };
    stats: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminMediaStats"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    removeMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
                memberId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    leaveTopic: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                topicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    delete_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                questionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteAll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    delete_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notificationId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    cancel_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                matchmakingId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    cancel_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                challengeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    delete_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteObject: {
        parameters: {
            query: {
                key: string;
                force?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminMediaDeleteResult"];
                };
            };
        };
    };
}
