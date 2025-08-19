// Quest Extension Storage Service
import { config } from './config.js';

class StorageService {
    constructor() {
        this.keys = config.STORAGE_KEYS;
    }

    // 获取存储数据
    async get(key) {
        try {
            const result = await chrome.storage.local.get(key);
            return result[key];
        } catch (error) {
            console.error('Storage get error:', error);
            return null;
        }
    }

    // 设置存储数据
    async set(key, value) {
        try {
            await chrome.storage.local.set({ [key]: value });
            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    }

    // 删除存储数据
    async remove(key) {
        try {
            await chrome.storage.local.remove(key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    }

    // 清除所有存储
    async clear() {
        try {
            await chrome.storage.local.clear();
            return true;
        } catch (error) {
            console.error('Storage clear error:', error);
            return false;
        }
    }

    // 用户会话相关方法
    async getUserSession() {
        return this.get(this.keys.USER_SESSION);
    }

    async setUserSession(session) {
        return this.set(this.keys.USER_SESSION, {
            ...session,
            timestamp: Date.now()
        });
    }

    async removeUserSession() {
        return this.remove(this.keys.USER_SESSION);
    }

    // 用户标签相关方法
    async getUserTags() {
        return this.get(this.keys.USER_TAGS) || [];
    }

    async setUserTags(tags) {
        return this.set(this.keys.USER_TAGS, tags);
    }

    // 设置相关方法
    async getSettings() {
        return this.get(this.keys.SETTINGS) || {};
    }

    async setSettings(settings) {
        return this.set(this.keys.SETTINGS, settings);
    }

    // 监听存储变化
    onStorageChanged(callback) {
        chrome.storage.onChanged.addListener((changes, namespace) => {
            if (namespace === 'local') {
                callback(changes);
            }
        });
    }
}

// 创建单例实例
export const storageService = new StorageService();
