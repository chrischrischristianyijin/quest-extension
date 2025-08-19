// Quest Extension Configuration
export const config = {
    // API配置
    API_BASE: 'https://myquestspace.com/api/v1',
    API_ENDPOINTS: {
        AUTH: {
            GOOGLE_CONFIG: '/auth/google/config',
            GOOGLE_LOGIN: '/auth/google/callback',
            LOGOUT: '/auth/logout'
        },
        INSIGHTS: {
            SAVE: '/insights',
            LIST: '/insights',
            TAGS: '/user-tags'
        },
        USER: {
            PROFILE: '/user/profile',
            TAGS: '/user-tags'
        }
    },
    
    // Google OAuth配置
    GOOGLE_SCOPES: [
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/userinfo.profile'
    ],
    
    // 扩展配置
    EXTENSION: {
        NAME: 'Quest Insight Collector',
        VERSION: '1.0.0',
        DESCRIPTION: 'Save insights from web pages to your Quest space'
    },
    
    // 存储键名
    STORAGE_KEYS: {
        USER_SESSION: 'quest_user_session',
        USER_TAGS: 'quest_user_tags',
        SETTINGS: 'quest_settings'
    }
};
