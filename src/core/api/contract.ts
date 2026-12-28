// Généré par `npm run contract` depuis l'OpenAPI du BFF (v0). Ne pas éditer.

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
        put: operations["closeReports"];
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
    "/api/me/settings/auto-train": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["autoTrain"];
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
    "/api/me/locker/title": {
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
    "/api/me/locker/avatar": {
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
        get: operations["questionReports"];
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
    "/api/screens/workshop/reports/{reportId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["report_2"];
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
        get: operations["room"];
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
        get: operations["matchmaking"];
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
        get: operations["duel"];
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
        get: operations["avatar"];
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
    "/api/rooms/{roomId}/presence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["enterRoom"];
        post?: never;
        delete: operations["leaveRoom"];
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
    "/api/matchmakings/{matchmakingId}/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["start"];
        post?: never;
        delete?: never;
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
        UpdatePlayerAutoTrainRequest: {
            enabled: boolean;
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
        TopicCreated: {
            topicId: string;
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
        QuestionCreated: {
            questionId: string;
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
        AddTopicMemberRequest: {
            playerId: string;
            /** @enum {string} */
            role: "CREATOR" | "ADMIN" | "WRITER";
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
            topicId: string;
            /** @enum {string} */
            type: "SHARED" | "BOT";
            /** @enum {string|null} */
            difficulty: "EASY" | "NORMAL" | "HARD" | null;
        };
        RoomCreated: {
            roomId: string;
        };
        ReportQuestionRequest: {
            gameId: string;
            reasons: ("QUESTION" | "IMAGE" | "ANSWERS" | "COPYRIGHT")[];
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
            id: string;
        };
        ReportPlayerRequest: {
            reasons: ("HARASSMENT" | "HATE_SPEECH" | "INAPPROPRIATE_CONTENT" | "CHEATING" | "SPAM" | "OTHER")[];
            comment: string | null;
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
            topicId: string;
        };
        MatchmakingCreated: {
            /** Format: uuid */
            matchmakingId: string;
        };
        IssueChallengeRequest: {
            topicId: string;
            opponentId: string;
            gameId: string | null;
        };
        ChallengeIssued: {
            challengeId: string;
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
        PlayerAvatar: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            traits: {
                [key: string]: string;
            };
        };
        PlayerCard: {
            playerId: string;
            pseudonym: string;
            avatar: components["schemas"]["PlayerAvatar"] | null;
            premium: boolean;
            suspended: boolean;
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
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE")[];
            frozen: boolean;
            playable: components["schemas"]["WorkshopTopicScreenPlayableItem"];
            questions: components["schemas"]["QuestionCountItem"];
            /** Format: int32 */
            moderationTodo: number;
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
        WorkshopTopicScreenTierItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            xpThreshold: number;
        };
        TeamScreen: {
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE")[];
            members: components["schemas"]["TeamMemberItem"][];
        };
        PlayerRowItem: {
            player: components["schemas"]["PlayerCard"];
            /** @enum {string} */
            presence: "ONLINE" | "IN_GAME" | "OFFLINE";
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
            questionId: string;
            text: string;
            /** @enum {string} */
            status: "PENDING" | "APPROVED" | "SUSPENDED" | "ARCHIVED" | "REJECTED";
            translated: boolean;
            /** Format: int32 */
            openReports: number;
            mine: boolean;
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
        };
        WorkshopQuestionsScreen: {
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
            actions: ("EDIT" | "PUBLISH" | "UNPUBLISH" | "DELETE" | "ADD_QUESTION" | "MANAGE_TEAM" | "ADD_MEMBERS" | "MODERATE" | "LEAVE")[];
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
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
            frozen: boolean;
        };
        OpenReportItem: {
            reportId: string;
            reasons: ("QUESTION" | "IMAGE" | "ANSWERS" | "COPYRIGHT")[];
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
            highlight: string | null;
        };
        ReasonCountItem: {
            /** @enum {string} */
            reason: "QUESTION" | "IMAGE" | "ANSWERS" | "COPYRIGHT";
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
            actions: ("EDIT" | "APPROVE" | "REJECT" | "RESUBMIT" | "REINSTATE" | "ARCHIVE" | "RESTORE" | "DELETE")[];
        };
        ModerationScreen: {
            pending: components["schemas"]["SearchResponseModerationQuestionItem"];
            reported: components["schemas"]["ReportedQuestionItem"][];
        };
        ReportedQuestionItem: {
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
            gameId: string;
            topic: components["schemas"]["TopicItem"] | null;
            opponent: components["schemas"]["PlayerCard"] | null;
            /** @enum {string} */
            opponentType: "BOT" | "HUMAN";
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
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
            mastery: components["schemas"]["MasteryItem"];
            /** Format: int32 */
            playedQuestions: number;
            leaderboard: components["schemas"]["LeaderboardRowItem"][];
            me: components["schemas"]["LeaderboardRowItem"] | null;
            recentGames: components["schemas"]["MatchItem"][];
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
            tab: "FOLLOWING" | "FOLLOWERS";
            players: components["schemas"]["SearchResponsePlayerRowItem"];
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
        };
        ShellScreenActiveGame: {
            gameId: string;
            topic: components["schemas"]["TopicItem"];
            opponent: components["schemas"]["PlayerCard"] | null;
            /** Format: date-time */
            createdAt: string;
        };
        ShellScreenIncomingRematch: {
            challengeId: string;
            challenger: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"];
            /** Format: date-time */
            expiresAt: string;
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
            autoTrainOnTimeout: boolean;
            disabledNotificationCategories: ("FOLLOW" | "ROOM" | "REMATCH" | "QUESTION" | "ACCOUNT")[];
        };
        BlockedPlayersScreen: {
            players: components["schemas"]["SearchResponsePlayerRowItem"];
        };
        SessionScreen: {
            player: components["schemas"]["PlayerCard"] | null;
            /** @enum {string} */
            language: "fr" | "en";
            premium: components["schemas"]["PremiumItem"] | null;
        };
        SearchScreen: {
            topics: components["schemas"]["TopicItem"][];
            players: components["schemas"]["PlayerRowItem"][];
        };
        DuelPlayerCard: {
            player: components["schemas"]["PlayerCard"];
            /** Format: int32 */
            rating: number | null;
            country: string | null;
        };
        RoomScreen: {
            roomId: string;
            /** @enum {string} */
            origin: "SHARED" | "CHALLENGE" | "REMATCH" | "MATCHMAKING" | "BOT";
            topic: components["schemas"]["TopicItem"];
            players: components["schemas"]["DuelPlayerCard"][];
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            state: components["schemas"]["RoomState"];
        };
        RoomState: {
            /** @enum {string} */
            status: "WAITING_PLAYERS" | "FETCHING_PLAYERS" | "FETCHING_PLAYED_QUESTIONS" | "FETCHING_QUESTIONS" | "CREATING_GAME" | "GAME_CREATED" | "COMPLETED" | "CANCELLED" | "EXPIRED" | "FAILED";
            /** Format: date-time */
            expiresAt: string;
            places: components["schemas"]["RoomStatePlace"][];
            gameId: string | null;
            /** @enum {string|null} */
            failureReason: "PLAYED_QUESTIONS_FAILED" | "PLAYED_QUESTIONS_TIMEOUT" | "QUESTION_DRAW_FAILED" | "QUESTION_DRAW_TIMEOUT" | "TOPIC_NOT_AVAILABLE_IN_LANGUAGE" | "TOPIC_UNAVAILABLE" | "TOPIC_CHECK_FAILED" | "GAME_CREATION_TIMEOUT" | "ROOM_PREPARATION_STALLED" | "ROOM_PREPARATION_FAILED" | null;
        };
        RoomStatePlace: {
            playerId: string;
            /** @enum {string} */
            role: "INITIATOR" | "INVITEE" | "GUEST";
            present: boolean;
            /** Format: date-time */
            remindableAt: string | null;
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
            recentGames: components["schemas"]["MatchItem"][];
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
            topicId: string;
            /** Format: int32 */
            games: number;
        };
        PlayedTopicItem: {
            topic: components["schemas"]["TopicItem"] | null;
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
        MicahRewardItem: {
            /** @enum {string} */
            code: "FIRST_WIN" | "LIGHTNING" | "PERFECT" | "STREAK_MASTER" | "DUELIST" | "WINNER" | "MASTER" | "SERIES" | "ASSIDUITY" | "PRECISION" | "SPEED" | "VISION" | "SOCIAL" | "CHALLENGES" | "EXPLORER" | "COLLECTOR";
            /** @enum {string} */
            type: "LADDER" | "FEAT";
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            target: number;
            /** Format: int32 */
            progress: number;
            /** Format: date-time */
            earnedAt: string | null;
            unlocked: boolean;
            worn: boolean;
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
            micah: components["schemas"]["MicahRewardItem"];
        };
        ProfileEditScreen: {
            pseudonym: string;
            bio: string | null;
            country: string | null;
            bannerUrl: string | null;
            avatar: components["schemas"]["PlayerAvatar"] | null;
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
            /** @enum {string} */
            presence: "ONLINE" | "IN_GAME" | "OFFLINE";
            /** Format: date-time */
            lastSeenAt: string | null;
            following: boolean;
            blocked: boolean;
            headToHead: components["schemas"]["HeadToHead"];
            recentGames: components["schemas"]["MatchItem"][];
        };
        NotificationItem: {
            notificationId: string;
            /** @enum {string} */
            type: "FOLLOW" | "CHALLENGE_RECEIVED" | "CHALLENGE_DECLINED" | "CHALLENGE_ACCEPTED" | "WIZZ" | "QUESTION_REPORTED" | "TOPIC_UNPUBLISHED" | "TOPIC_MEMBER_ADDED" | "ACCOUNT_SUSPENDED" | "PLAYER_REPORTED" | "CONTENT_NOTICE_RECEIVED";
            actor: components["schemas"]["PlayerCard"] | null;
            topic: components["schemas"]["TopicItem"] | null;
            sourceId: string;
            gameId: string | null;
            /** @enum {string|null} */
            topicUnpublishReason: "NOT_ENOUGH_QUESTIONS" | "ACCOUNT_DELETION" | null;
            /** Format: date-time */
            expiresAt: string | null;
            read: boolean;
            /** Format: date-time */
            createdAt: string;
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
            matchmakingId: string;
            topic: components["schemas"]["TopicItem"];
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
            opponentId: string | null;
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
            gameId: string;
            /** @enum {string} */
            status: "IN_PROGRESS" | "FINISHED" | "CANCELED";
            ready: boolean;
            /** Format: date-time */
            startedAt: string | null;
            /** Format: date-time */
            endedAt: string | null;
            winnerId: string | null;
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
        };
        NextBadgeItem: {
            /** @enum {string} */
            tier: "FER" | "BRONZE" | "ARGENT" | "OR" | "PLATINE" | "EMERAUDE" | "DIAMANT";
            /** Format: int32 */
            target: number;
        };
        ResultScreen: {
            gameId: string;
            /** @enum {string} */
            outcome: "WIN" | "LOSS" | "DRAW" | "IN_PROGRESS" | "CANCELLED";
            forfeiterId: string | null;
            /** @enum {string|null} */
            cancelReason: "PLAYER_CANCELLED" | "GAME_EXPIRED" | "GAME_STALLED" | "ACCOUNT_DELETED" | "PLAYERS_NOT_READY" | null;
            topic: components["schemas"]["TopicItem"];
            me: components["schemas"]["DuelPlayerCard"];
            opponent: components["schemas"]["DuelPlayerCard"] | null;
            /** @enum {string|null} */
            botDifficulty: "EASY" | "NORMAL" | "HARD" | null;
            /** Format: int32 */
            myScore: number;
            /** Format: int32 */
            opponentScore: number;
            tally: components["schemas"]["ResultScreenTally"];
            reward: components["schemas"]["ResultScreenReward"] | null;
            elo: components["schemas"]["ResultScreenElo"] | null;
            mastery: components["schemas"]["ResultScreenMastery"] | null;
            badges: components["schemas"]["BadgeItem"][];
            streaks: components["schemas"]["ResultScreenStreaks"] | null;
            /** Format: int32 */
            streakDay: number | null;
            rounds: components["schemas"]["ReviewRound"][];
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
        ResultScreenReward: {
            /** Format: int32 */
            xp: number;
            /** Format: int32 */
            victoryBonus: number;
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
            challengeId: string;
            opponent: components["schemas"]["PlayerCard"];
            topic: components["schemas"]["TopicItem"];
            rematch: boolean;
            sent: boolean;
            /** @enum {string} */
            status: "PENDING" | "ACCEPTED" | "ROOM_OPENED" | "FAILED" | "DECLINED" | "CANCELLED" | "EXPIRED";
            roomId: string | null;
        };
        ChallengeItem: {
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
            locker: components["schemas"]["PlayerLocker"];
            micah: components["schemas"]["MicahRewardItem"];
        };
        EquippedTitle: {
            topicId: string;
            tier: string;
        };
        LockerStylesStyleAccess: {
            /** @enum {string} */
            style: "BASE" | "MICAH" | "LORELEI" | "NOTIONISTS";
            /** @enum {string} */
            state: "AVAILABLE" | "REWARD_LOCKED" | "PREMIUM_LOCKED";
        };
        PlayerLocker: {
            playerId: string;
            avatar: components["schemas"]["PlayerAvatar"] | null;
            title: components["schemas"]["EquippedTitle"] | null;
            rewarded: ("BASE" | "MICAH" | "LORELEI" | "NOTIONISTS")[];
            premium: boolean;
            styles: components["schemas"]["LockerStylesStyleAccess"][];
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
        ExceptionResponse: {
            type?: string;
            /** @enum {string} */
            category?: "TECHNICAL" | "PERMISSION" | "VALIDATION" | "BUSINESS_AGGREGATE" | "BUSINESS_INVALID_COMMAND" | "BUSINESS_RESOURCE_MISSING" | "BUSINESS_CONFLICT" | "BUSINESS_QUOTA_EXCEEDED";
            title?: string;
            detail?: string;
            context?: {
                [key: string]: unknown;
            };
            /** Format: date-time */
            timestamp?: string;
            /** Format: int32 */
            status?: number;
            path?: string;
        };
        FeedSignal: {
            /** @enum {string} */
            type: "ACCOUNT" | "CHALLENGES" | "MATCHMAKINGS" | "ROOMS" | "NOTIFICATIONS" | "PROFILE" | "SETTINGS" | "PROGRESSION" | "LOCKER" | "FOLLOWS" | "BLOCKS" | "FOLLOWED_TOPICS" | "GAMES" | "GAME_REWARD" | "WORKSHOP";
            ids: string[];
        };
        OwnQuestionsItem: {
            /** Format: int64 */
            pending: number;
            /** Format: int64 */
            approved: number;
            /** Format: int64 */
            rejected: number;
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    closeReports: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    autoTrain: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePlayerAutoTrainRequest"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    enable: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: "FOLLOW" | "ROOM" | "REMATCH" | "QUESTION" | "ACCOUNT";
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    disable: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: "FOLLOW" | "ROOM" | "REMATCH" | "QUESTION" | "ACCOUNT";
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    questionReports: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    moderation: {
        parameters: {
            query?: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    report_2: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    titles_1: {
        parameters: {
            query?: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    social: {
        parameters: {
            query?: {
                tab?: "FOLLOWING" | "FOLLOWERS";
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    room: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    matchmaking: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    history: {
        parameters: {
            query?: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    duel: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    challenges: {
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
                    "application/json": components["schemas"]["ChallengesScreen"];
                };
            };
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    avatar: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    enterRoom: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    leaveRoom: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
    start: {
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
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
            /** @description Problème RFC 7807 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ExceptionResponse"];
                };
            };
        };
    };
}
