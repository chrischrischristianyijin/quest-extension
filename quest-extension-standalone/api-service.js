// Quest Extension API Service
import { config } from './config.js';

class ApiService {
    constructor() {
        this.baseUrl = config.API_BASE;
        this.endpoints = config.API_ENDPOINTS;
    }

    // 通用请求方法
    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
            ...options
        };

        try {
            const response = await fetch(url, defaultOptions);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // 认证相关API
    async getGoogleOAuthConfig() {
        return this.request(this.endpoints.AUTH.GOOGLE_CONFIG);
    }

    async googleLogin(authCode, redirectUri) {
        return this.request(this.endpoints.AUTH.GOOGLE_LOGIN, {
            method: 'POST',
            body: JSON.stringify({ code: authCode, redirect_uri: redirectUri })
        });
    }

    async logout() {
        return this.request(this.endpoints.AUTH.LOGOUT, {
            method: 'POST'
        });
    }

    // 见解相关API
    async saveInsight(insightData) {
        return this.request(this.endpoints.INSIGHTS.SAVE, {
            method: 'POST',
            body: JSON.stringify(insightData)
        });
    }

    async getInsights() {
        return this.request(this.endpoints.INSIGHTS.LIST);
    }

    // 用户标签相关API
    async getUserTags() {
        return this.request(this.endpoints.USER.TAGS);
    }

    async createUserTag(tagData) {
        return this.request(this.endpoints.USER.TAGS, {
            method: 'POST',
            body: JSON.stringify(tagData)
        });
    }

    // 用户资料相关API
    async getUserProfile() {
        return this.request(this.endpoints.USER.PROFILE);
    }
}

// 创建单例实例
export const apiService = new ApiService();
