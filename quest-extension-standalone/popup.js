// Quest Extension - Standalone Version
import { config } from './config.js';
import { apiService } from './api-service.js';
import { storageService } from './storage-service.js';

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Quest Extension loaded');
    
    // Get DOM elements
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const insightsForm = document.getElementById('insightsForm');
    const userInfo = document.getElementById('userInfo');
    const messageDiv = document.getElementById('message');
    
    // Initialize state
    let currentUser = null;
    let userTags = [];

    // Show message
    function showMessage(message, isError = false) {
        messageDiv.textContent = message;
        messageDiv.className = isError ? 'message error' : 'message success';
        messageDiv.style.display = 'block';
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    }
    
    // Check user session
    async function checkUserSession() {
        try {
            const session = await storageService.getUserSession();
            if (session && session.user) {
                currentUser = session.user;
                showUserInterface();
                await loadUserTags();
                return true;
            } else {
                showLoginInterface();
                return false;
            }
        } catch (error) {
            console.error('Session check error:', error);
            showLoginInterface();
            return false;
        }
    }
    
    // Show login interface
    function showLoginInterface() {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        insightsForm.style.display = 'none';
        userInfo.style.display = 'none';
    }

    // Show user interface
    function showUserInterface() {
        loginForm.style.display = 'none';
        signupForm.style.display = 'none';
        insightsForm.style.display = 'block';
        userInfo.style.display = 'block';
        
        // Update user info display
        document.getElementById('userEmail').textContent = currentUser.email || 'User';
        document.getElementById('userName').textContent = currentUser.name || 'User';
    }

    // Handle Google OAuth authentication
    async function handleGoogleAuth() {
        console.log('🔐 Starting Google OAuth flow...');
        try {
            // Get OAuth config from backend
            const oauthConfig = await apiService.getGoogleOAuthConfig();
            const clientId = oauthConfig.client_id;
            
            // Launch OAuth flow
            const authResult = await chrome.identity.launchWebAuthFlow({
                url: `https://accounts.google.com/o/oauth2/v2/auth?` +
                     `client_id=${clientId}&` +
                     `response_type=code&` +
                     `scope=${encodeURIComponent(config.GOOGLE_SCOPES.join(' '))}&` +
                     `redirect_uri=${encodeURIComponent(chrome.identity.getRedirectURL())}&` +
                     `state=${Math.random().toString(36).substring(7)}`,
                interactive: true
            });
            
            if (chrome.runtime.lastError) {
                throw new Error(chrome.runtime.lastError.message);
            }
            
            // Extract authorization code
            const url = new URL(authResult);
            const code = url.searchParams.get('code');
            
            if (!code) {
                throw new Error('No authorization code received');
            }
            
            // Exchange code for user info
            const redirectUri = chrome.identity.getRedirectURL();
            const userData = await apiService.googleLogin(code, redirectUri);
            
            // Save user session
            await storageService.setUserSession({ user: userData.user });
            currentUser = userData.user;
            
            showMessage('Login successful!');
            showUserInterface();
            await loadUserTags();
            
        } catch (error) {
            console.error('Google auth error:', error);
            showMessage('Google authentication failed', true);
        }
    }

    // Load user tags
    async function loadUserTags() {
        try {
            userTags = await apiService.getUserTags();
            await storageService.setUserTags(userTags);
            updateTagDisplay();
        } catch (error) {
            console.error('Failed to load user tags:', error);
            // Try to load from local storage as fallback
            userTags = await storageService.getUserTags();
            updateTagDisplay();
        }
    }

    // Update tag display
    function updateTagDisplay() {
        const tagContainer = document.getElementById('tagContainer');
        if (!tagContainer) return;
        
        tagContainer.innerHTML = '';
        userTags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'tag-option';
            tagElement.dataset.tag = tag.name;
            tagElement.textContent = tag.name;
            tagContainer.appendChild(tagElement);
        });
    }

    // Handle insight save
    async function handleSaveInsight(event) {
        event.preventDefault();
        
        if (!currentUser) {
            showMessage('Please login first', true);
            return;
        }
        
        const formData = new FormData(insightsForm);
        const insightData = {
            title: formData.get('insightTitle'),
            description: formData.get('insightDescription'),
            url: formData.get('insightUrl'),
            image_url: formData.get('insightImage') || null,
            tags: Array.from(document.querySelectorAll('.tag-option.selected')).map(el => el.dataset.tag)
        };
        
        try {
            await apiService.saveInsight(insightData);
            showMessage('Insight saved successfully!');
            insightsForm.reset();
            
            // Clear selected tags
            document.querySelectorAll('.tag-option.selected').forEach(el => {
                el.classList.remove('selected');
            });
        } catch (error) {
            console.error('Failed to save insight:', error);
            showMessage('Failed to save insight', true);
        }
    }

    // Handle logout
    async function handleLogout() {
        try {
            await apiService.logout();
            await storageService.removeUserSession();
            currentUser = null;
            userTags = [];
            showMessage('Logged out successfully');
            showLoginInterface();
        } catch (error) {
            console.error('Logout error:', error);
            // Force logout even if API call fails
            await storageService.removeUserSession();
            currentUser = null;
            showLoginInterface();
        }
    }

    // Event listeners
    document.getElementById('googleLoginBtn').addEventListener('click', handleGoogleAuth);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    insightsForm.addEventListener('submit', handleSaveInsight);

    // Tag selection
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('tag-option')) {
            event.target.classList.toggle('selected');
        }
    });

    // Form switching
    document.getElementById('showSignup').addEventListener('click', () => {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    });
    
    document.getElementById('showLogin').addEventListener('click', () => {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    });

    // Initialize
    checkUserSession();
    
    // Get current page URL
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        if (tabs[0]) {
            document.getElementById('insightUrl').value = tabs[0].url;
        }
    });
    
    // Listen for storage changes
    storageService.onStorageChanged((changes) => {
        if (changes.quest_user_session) {
            const newValue = changes.quest_user_session.newValue;
            if (newValue && newValue.user) {
                currentUser = newValue.user;
                showUserInterface();
                loadUserTags();
            } else {
                currentUser = null;
                showLoginInterface();
            }
        }
    });
}); 