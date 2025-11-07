// Admin Panel JavaScript
// Handles authentication, announcements, and articles management

// Default admin credentials (change these in production!)
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Check if user is logged in
let isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (isLoggedIn) {
        showDashboard();
    } else {
        showLogin();
    }
    
    initializeEventListeners();
    loadAnnouncements();
    loadArticles();
});

// Event Listeners
function initializeEventListeners() {
    // Login
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    
    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', handleLogout);
    
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    
    // Announcements
    document.getElementById('announcement-form')?.addEventListener('submit', handleAddAnnouncement);
    
    // Articles
    document.getElementById('article-form')?.addEventListener('submit', handleAddArticle);
    
    // Settings
    document.getElementById('export-data')?.addEventListener('click', exportData);
    document.getElementById('import-data')?.addEventListener('change', importData);
    document.getElementById('clear-all-data')?.addEventListener('click', clearAllData);
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        isLoggedIn = true;
        showDashboard();
    } else {
        alert('❌ اسم المستخدم أو كلمة المرور غير صحيحة!');
    }
}

function handleLogout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        sessionStorage.removeItem('adminLoggedIn');
        isLoggedIn = false;
        showLogin();
    }
}

function showLogin() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('admin-dashboard').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('hidden');
}

// Tabs
function switchTab(tabName) {
    // Update buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'border-indigo-600', 'text-indigo-600');
        btn.classList.add('text-gray-500');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active', 'border-indigo-600', 'text-indigo-600');
    document.querySelector(`[data-tab="${tabName}"]`).classList.remove('text-gray-500');
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    document.getElementById(`tab-${tabName}`).classList.remove('hidden');
}

// Announcements Management
function handleAddAnnouncement(e) {
    e.preventDefault();
    
    const announcement = {
        id: Date.now(),
        type: document.getElementById('announcement-type').value,
        title: {
            ar: document.getElementById('announcement-title-ar').value,
            it: document.getElementById('announcement-title-it').value,
            en: document.getElementById('announcement-title-en').value,
            es: document.getElementById('announcement-title-es').value
        },
        text: {
            ar: document.getElementById('announcement-text-ar').value,
            it: document.getElementById('announcement-text-it').value,
            en: document.getElementById('announcement-text-en').value,
            es: document.getElementById('announcement-text-es').value
        },
        date: new Date().toISOString()
    };
    
    // Save to localStorage
    const announcements = getAnnouncements();
    announcements.unshift(announcement);
    localStorage.setItem('announcements', JSON.stringify(announcements));
    
    // Reset form
    e.target.reset();
    
    // Reload list
    loadAnnouncements();
    
    alert('✅ تم نشر الإعلان بنجاح!');
}

function getAnnouncements() {
    return JSON.parse(localStorage.getItem('announcements') || '[]');
}

function loadAnnouncements() {
    const announcements = getAnnouncements();
    const container = document.getElementById('announcements-list');
    
    if (!container) return;
    
    if (announcements.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">لا توجد إعلانات</p>';
        return;
    }
    
    container.innerHTML = announcements.map(announcement => {
        const typeColors = {
            info: 'bg-blue-50 border-blue-500',
            warning: 'bg-yellow-50 border-yellow-500',
            success: 'bg-green-50 border-green-500',
            error: 'bg-red-50 border-red-500'
        };
        
        return `
            <div class="border-l-4 ${typeColors[announcement.type]} p-3 rounded">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <h4 class="font-bold text-gray-800">${announcement.title.ar}</h4>
                        <p class="text-sm text-gray-600 mt-1">${announcement.text.ar}</p>
                        <p class="text-xs text-gray-400 mt-2">${new Date(announcement.date).toLocaleString('ar-EG')}</p>
                    </div>
                    <button onclick="deleteAnnouncement(${announcement.id})" class="text-red-600 hover:text-red-800 mr-2">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function deleteAnnouncement(id) {
    if (!confirm('هل تريد حذف هذا الإعلان؟')) return;
    
    let announcements = getAnnouncements();
    announcements = announcements.filter(a => a.id !== id);
    localStorage.setItem('announcements', JSON.stringify(announcements));
    loadAnnouncements();
}

// Articles Management
function handleAddArticle(e) {
    e.preventDefault();
    
    const pdfFile = document.getElementById('article-pdf').files[0];
    
    const article = {
        id: Date.now(),
        subject: document.getElementById('article-subject').value,
        title: {
            ar: document.getElementById('article-title-ar').value,
            it: document.getElementById('article-title-it').value,
            en: document.getElementById('article-title-en').value,
            es: document.getElementById('article-title-es').value
        },
        content: {
            ar: document.getElementById('article-content-ar').value,
            it: document.getElementById('article-content-it').value,
            en: document.getElementById('article-content-en').value,
            es: document.getElementById('article-content-es').value
        },
        date: new Date().toISOString(),
        hasPDF: !!pdfFile
    };
    
    // Handle PDF file
    if (pdfFile) {
        const reader = new FileReader();
        reader.onload = function(event) {
            article.pdfData = event.target.result;
            article.pdfName = pdfFile.name;
            saveArticle(article);
        };
        reader.readAsDataURL(pdfFile);
    } else {
        saveArticle(article);
    }
}

function saveArticle(article) {
    const articles = getArticles();
    articles.unshift(article);
    localStorage.setItem('articles', JSON.stringify(articles));
    
    // Reset form
    document.getElementById('article-form').reset();
    
    // Reload list
    loadArticles();
    
    alert('✅ تم نشر المقال بنجاح!');
}

function getArticles() {
    return JSON.parse(localStorage.getItem('articles') || '[]');
}

function loadArticles() {
    const articles = getArticles();
    const container = document.getElementById('articles-list');
    
    if (!container) return;
    
    if (articles.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">لا توجد مقالات</p>';
        return;
    }
    
    const subjectNames = {
        italiano: 'إيطالي',
        math: 'رياضة',
        science: 'علوم',
        geography: 'جغرافيا',
        english: 'إنجليزي',
        tech: 'تكنولوجيا'
    };
    
    container.innerHTML = articles.map(article => `
        <div class="border border-gray-200 p-3 rounded-lg">
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <span class="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded mb-2">
                        ${subjectNames[article.subject]}
                    </span>
                    <h4 class="font-bold text-gray-800">${article.title.ar}</h4>
                    <p class="text-sm text-gray-600 mt-1">${article.content.ar.substring(0, 100)}...</p>
                    ${article.hasPDF ? '<p class="text-xs text-blue-600 mt-1">📎 يحتوي على PDF</p>' : ''}
                    <p class="text-xs text-gray-400 mt-2">${new Date(article.date).toLocaleString('ar-EG')}</p>
                </div>
                <button onclick="deleteArticle(${article.id})" class="text-red-600 hover:text-red-800 mr-2">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
                </button>
            </div>
        </div>
    `).join('');
}

function deleteArticle(id) {
    if (!confirm('هل تريد حذف هذا المقال؟')) return;
    
    let articles = getArticles();
    articles = articles.filter(a => a.id !== id);
    localStorage.setItem('articles', JSON.stringify(articles));
    loadArticles();
}

// Settings
function exportData() {
    const data = {
        announcements: getAnnouncements(),
        articles: getArticles(),
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mo01-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert('✅ تم تصدير البيانات بنجاح!');
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const data = JSON.parse(event.target.result);
            
            if (confirm('سيتم استبدال جميع البيانات الحالية. هل تريد المتابعة؟')) {
                if (data.announcements) {
                    localStorage.setItem('announcements', JSON.stringify(data.announcements));
                }
                if (data.articles) {
                    localStorage.setItem('articles', JSON.stringify(data.articles));
                }
                
                loadAnnouncements();
                loadArticles();
                alert('✅ تم استيراد البيانات بنجاح!');
            }
        } catch (error) {
            alert('❌ خطأ في قراءة الملف!');
        }
    };
    reader.readAsText(file);
}

function clearAllData() {
    if (!confirm('⚠️ سيتم حذف جميع الإعلانات والمقالات. هل أنت متأكد؟')) return;
    if (!confirm('⚠️⚠️ هذا الإجراء لا يمكن التراجع عنه. هل تريد المتابعة؟')) return;
    
    localStorage.removeItem('announcements');
    localStorage.removeItem('articles');
    loadAnnouncements();
    loadArticles();
    alert('✅ تم حذف جميع البيانات!');
}
