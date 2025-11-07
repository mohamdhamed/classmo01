// Content Display - Shows announcements and articles on main page
// This file handles displaying admin-created content to users

let currentArticleLang = 'it'; // Will be updated when language changes

// Clean production deployment - ensure no test data exists
function cleanProductionData() {
    // Check if this is first load in production (no admin data initialized)
    const isProduction = !localStorage.getItem('adminInitialized');
    
    if (isProduction) {
        // Clear any test/demo data
        localStorage.removeItem('announcements');
        localStorage.removeItem('articles');
        localStorage.removeItem('viewedAnnouncements');
        localStorage.removeItem('viewedArticles');
        
        // Initialize empty arrays for production
        localStorage.setItem('announcements', '[]');
        localStorage.setItem('articles', '[]');
        localStorage.setItem('adminInitialized', 'true');
    }
}

// Initialize content display
document.addEventListener('DOMContentLoaded', () => {
    cleanProductionData(); // Clean test data on first load
    
    displayAnnouncements();
    displayLatestArticles();
    displayAllSubjectArticles(); // Display articles in subject pages
    
    // Update when language changes
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('change', (e) => {
            currentArticleLang = e.target.value;
            displayAnnouncements();
            displayLatestArticles();
            displayAllSubjectArticles();
        });
    }
});

// =============== ANNOUNCEMENTS FUNCTIONS ===============

// Get viewed announcements from localStorage
function getViewedAnnouncements() {
    return JSON.parse(localStorage.getItem('viewedAnnouncements') || '[]');
}

// Mark announcement as viewed
function markAnnouncementAsViewed(announcementId) {
    const viewed = getViewedAnnouncements();
    if (!viewed.includes(announcementId)) {
        viewed.push(announcementId);
        localStorage.setItem('viewedAnnouncements', JSON.stringify(viewed));
    }
    displayAnnouncements(); // Refresh display
}

// Check if announcement is viewed
function isAnnouncementViewed(announcementId) {
    return getViewedAnnouncements().includes(announcementId);
}

// =============== ARTICLES FUNCTIONS ===============

// Get viewed articles from localStorage
function getViewedArticles() {
    return JSON.parse(localStorage.getItem('viewedArticles') || '[]');
}

// Mark article as viewed
function markArticleAsViewed(articleId) {
    const viewed = getViewedArticles();
    if (!viewed.includes(articleId)) {
        viewed.push(articleId);
        localStorage.setItem('viewedArticles', JSON.stringify(viewed));
    }
    displayLatestArticles(); // Refresh display
}

// Check if article is viewed
function isArticleViewed(articleId) {
    return getViewedArticles().includes(articleId);
}

// Display Announcements
function displayAnnouncements() {
    const announcements = JSON.parse(localStorage.getItem('announcements') || '[]');
    const container = document.getElementById('announcements-section');
    
    if (!container) return;
    
    if (announcements.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    const typeStyles = {
        info: {
            bg: 'bg-gradient-to-r from-blue-50 to-blue-100',
            border: 'border-blue-500',
            icon: 'ℹ️',
            iconBg: 'bg-blue-500',
            hoverBg: 'hover:from-blue-100 hover:to-blue-200'
        },
        warning: {
            bg: 'bg-gradient-to-r from-yellow-50 to-yellow-100',
            border: 'border-yellow-500',
            icon: '⚠️',
            iconBg: 'bg-yellow-500',
            hoverBg: 'hover:from-yellow-100 hover:to-yellow-200'
        },
        success: {
            bg: 'bg-gradient-to-r from-green-50 to-green-100',
            border: 'border-green-500',
            icon: '✅',
            iconBg: 'bg-green-500',
            hoverBg: 'hover:from-green-100 hover:to-green-200'
        },
        error: {
            bg: 'bg-gradient-to-r from-red-50 to-red-100',
            border: 'border-red-500',
            icon: '🚨',
            iconBg: 'bg-red-500',
            hoverBg: 'hover:from-red-100 hover:to-red-200'
        }
    };
    
    const html = announcements.slice(0, 5).map(announcement => {
        const style = typeStyles[announcement.type] || typeStyles.info;
        const title = announcement.title[currentArticleLang] || announcement.title.ar;
        const text = announcement.text[currentArticleLang] || announcement.text.ar;
        const isViewed = isAnnouncementViewed(announcement.id);
        
        return `
            <div class="relative ${style.bg} border-r-4 ${style.border} p-5 rounded-lg shadow-lg mb-4 transition-all duration-300 cursor-pointer ${style.hoverBg} ${isViewed ? 'opacity-75' : ''}"
                 onclick="openAnnouncement(${announcement.id})">
                ${!isViewed ? '<div class="absolute top-2 left-2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>' : ''}
                <div class="flex items-start gap-4">
                    <div class="${style.iconBg} text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 shadow-md">
                        <span class="text-2xl">${style.icon}</span>
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center gap-2 mb-2">
                            <h3 class="font-bold text-gray-800 text-xl">${title}</h3>
                            ${!isViewed ? '<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full">جديد</span>' : '<span class="bg-gray-400 text-white text-xs px-2 py-1 rounded-full">تم القراءة</span>'}
                        </div>
                        <p class="text-gray-700 leading-relaxed">${text}</p>
                        <div class="flex items-center justify-between mt-3">
                            <p class="text-xs text-gray-500">
                                📅 ${new Date(announcement.date).toLocaleDateString(currentArticleLang === 'ar' ? 'ar-EG' : currentArticleLang === 'it' ? 'it-IT' : 'en-US')}
                            </p>
                            <span class="text-sm text-gray-600 hover:text-gray-800">
                                ${isViewed ? 'إعادة القراءة ←' : 'اقرأ المزيد ←'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = html;
}

// Open Announcement in Modal
function openAnnouncement(announcementId) {
    const announcements = JSON.parse(localStorage.getItem('announcements') || '[]');
    const announcement = announcements.find(a => a.id === announcementId);
    
    if (!announcement) return;
    
    // Mark as viewed
    markAnnouncementAsViewed(announcementId);
    
    const typeStyles = {
        info: { color: 'bg-blue-500', icon: 'ℹ️' },
        warning: { color: 'bg-yellow-500', icon: '⚠️' },
        success: { color: 'bg-green-500', icon: '✅' },
        error: { color: 'bg-red-500', icon: '🚨' }
    };
    
    const style = typeStyles[announcement.type] || typeStyles.info;
    const title = announcement.title[currentArticleLang] || announcement.title.ar;
    const text = announcement.text[currentArticleLang] || announcement.text.ar;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-fade-in">
            <div class="${style.color} text-white p-6">
                <div class="flex justify-between items-start">
                    <div class="flex items-center gap-3">
                        <span class="text-4xl">${style.icon}</span>
                        <div>
                            <h2 class="text-3xl font-bold">${title}</h2>
                            <p class="text-sm opacity-90 mt-1">
                                📅 ${new Date(announcement.date).toLocaleDateString(currentArticleLang === 'ar' ? 'ar-EG' : currentArticleLang === 'it' ? 'it-IT' : 'en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>
                    </div>
                    <button onclick="this.closest('.fixed').remove()" class="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
            </div>
            <div class="p-8 overflow-y-auto max-h-[calc(90vh-180px)]">
                <div class="prose max-w-none">
                    <p class="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">${text}</p>
                </div>
            </div>
            <div class="bg-gray-50 p-4 flex justify-end">
                <button onclick="this.closest('.fixed').remove()" class="${style.color} hover:opacity-90 text-white px-6 py-2 rounded-lg font-medium transition-opacity">
                    تم
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Display Latest Articles
function displayLatestArticles() {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const container = document.getElementById('articles-grid');
    
    if (!container) return;
    
    if (articles.length === 0) {
        document.getElementById('latest-articles-section').style.display = 'none';
        return;
    }
    
    document.getElementById('latest-articles-section').style.display = 'block';
    
    const subjectInfo = {
        italiano: { name: 'إيطالي', color: 'bg-gradient-to-r from-purple-500 to-purple-600', icon: '📖' },
        math: { name: 'رياضة', color: 'bg-gradient-to-r from-blue-500 to-blue-600', icon: '🔢' },
        science: { name: 'علوم', color: 'bg-gradient-to-r from-green-500 to-green-600', icon: '🔬' },
        geography: { name: 'جغرافيا', color: 'bg-gradient-to-r from-yellow-500 to-yellow-600', icon: '🌍' },
        english: { name: 'إنجليزي', color: 'bg-gradient-to-r from-red-500 to-red-600', icon: '🇬🇧' },
        tech: { name: 'تكنولوجيا', color: 'bg-gradient-to-r from-gray-600 to-gray-700', icon: '💻' }
    };
    
    const html = articles.slice(0, 6).map(article => {
        const subject = subjectInfo[article.subject] || subjectInfo.italiano;
        const title = article.title[currentArticleLang] || article.title.ar;
        const content = article.content[currentArticleLang] || article.content.ar;
        const preview = content.substring(0, 120) + (content.length > 120 ? '...' : '');
        const isViewed = isArticleViewed(article.id);
        
        return `
            <div class="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${isViewed ? 'opacity-75' : ''}"
                 onclick="openArticle(${article.id})">
                ${!isViewed ? '<div class="absolute top-3 left-3 w-3 h-3 bg-red-500 rounded-full animate-pulse z-10"></div>' : ''}
                <div class="${subject.color} text-white p-5">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center gap-2">
                            <span class="text-3xl">${subject.icon}</span>
                            <span class="font-semibold text-sm">${subject.name}</span>
                        </div>
                        ${!isViewed ? '<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full">جديد</span>' : '<span class="bg-white bg-opacity-30 text-white text-xs px-2 py-1 rounded-full">تمت القراءة</span>'}
                    </div>
                    <h3 class="text-xl font-bold leading-tight">${title}</h3>
                </div>
                <div class="p-5">
                    <p class="text-gray-700 text-sm mb-3 leading-relaxed">${preview}</p>
                    ${article.hasPDF ? '<div class="flex items-center gap-2 mb-3"><span class="text-blue-600 text-sm">📎</span><span class="text-xs text-blue-600 font-medium">يحتوي على ملف PDF</span></div>' : ''}
                    <div class="flex justify-between items-center pt-3 border-t border-gray-100">
                        <span class="text-xs text-gray-500">
                            📅 ${new Date(article.date).toLocaleDateString(currentArticleLang === 'ar' ? 'ar-EG' : currentArticleLang === 'it' ? 'it-IT' : 'en-US')}
                        </span>
                        <span class="text-sm font-medium ${isViewed ? 'text-gray-600' : 'text-indigo-600'} hover:text-indigo-800">
                            ${isViewed ? 'إعادة القراءة ←' : 'اقرأ المزيد ←'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = html;
}

// Open Article
function openArticle(articleId) {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const article = articles.find(a => a.id === articleId);
    
    if (!article) return;
    
    // Mark as viewed
    markArticleAsViewed(articleId);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    const title = article.title[currentArticleLang] || article.title.ar;
    const content = article.content[currentArticleLang] || article.content.ar;
    
    const subjectInfo = {
        italiano: { name: 'إيطالي', color: 'bg-purple-500' },
        math: { name: 'رياضة', color: 'bg-blue-500' },
        science: { name: 'علوم', color: 'bg-green-500' },
        geography: { name: 'جغرافيا', color: 'bg-yellow-500' },
        english: { name: 'إنجليزي', color: 'bg-red-500' },
        tech: { name: 'تكنولوجيا', color: 'bg-gray-500' }
    };
    
    const subject = subjectInfo[article.subject] || subjectInfo.italiano;
    
    modal.innerHTML = `
        <div class="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div class="${subject.color} text-white p-6">
                <div class="flex justify-between items-start">
                    <div>
                        <span class="text-sm opacity-90">${subject.name}</span>
                        <h2 class="text-3xl font-bold mt-1">${title}</h2>
                        <p class="text-sm opacity-90 mt-2">
                            ${new Date(article.date).toLocaleDateString(currentArticleLang === 'ar' ? 'ar-EG' : currentArticleLang === 'it' ? 'it-IT' : 'en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>
                    <button onclick="this.closest('.fixed').remove()" class="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                </div>
            </div>
            <div class="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div class="prose prose-lg max-w-none">
                    <div class="text-gray-800 leading-relaxed" style="white-space: pre-line; line-height: 1.8; font-size: 1.1rem;">${content}</div>
                </div>
                ${article.hasPDF ? `
                    <div class="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 shadow-md">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="bg-blue-500 text-white rounded-full p-3">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                                </svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-blue-800 text-lg">ملف PDF مرفق</h4>
                                <p class="text-sm text-blue-600">يمكنك عرض أو تحميل الملف المرفق</p>
                            </div>
                        </div>
                        <div class="flex gap-3">
                            <button onclick="viewPDF(${article.id})" class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-all flex items-center justify-center gap-2">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                                عرض PDF
                            </button>
                            <button onclick="downloadPDF(${article.id})" class="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-all flex items-center justify-center gap-2">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                </svg>
                                تحميل PDF
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// View PDF
function viewPDF(articleId) {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const article = articles.find(a => a.id === articleId);
    
    if (!article || !article.pdfData) return;
    
    const pdfWindow = window.open();
    pdfWindow.document.write(`
        <iframe width='100%' height='100%' src='${article.pdfData}'></iframe>
    `);
}

// Download PDF
function downloadPDF(articleId) {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const article = articles.find(a => a.id === articleId);
    
    if (!article || !article.pdfData) return;
    
    const link = document.createElement('a');
    link.href = article.pdfData;
    link.download = article.pdfName || 'article.pdf';
    link.click();
}

// =============== SUBJECT ARTICLES DISPLAY ===============

// Display articles in all subject pages
function displayAllSubjectArticles() {
    const subjects = ['italiano', 'math', 'science', 'geography', 'english', 'tech'];
    subjects.forEach(subject => {
        displaySubjectArticles(subject);
    });
}

// Display articles for a specific subject
function displaySubjectArticles(subject) {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const subjectArticles = articles.filter(a => a.subject === subject);
    const container = document.getElementById(`${subject}-articles-grid`);
    
    if (!container) return;
    
    if (subjectArticles.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-8 text-gray-500">
                <div class="text-5xl mb-3">📝</div>
                <p class="text-lg" id="${subject}-no-articles">لا توجد مقالات بعد</p>
            </div>
        `;
        return;
    }
    
    const subjectInfo = {
        italiano: { color: 'from-purple-500 to-purple-600', icon: '📖' },
        math: { color: 'from-blue-500 to-blue-600', icon: '🔢' },
        science: { color: 'from-green-500 to-green-600', icon: '🔬' },
        geography: { color: 'from-yellow-500 to-yellow-600', icon: '🌍' },
        english: { color: 'from-red-500 to-red-600', icon: '🗣️' },
        tech: { color: 'from-gray-600 to-gray-700', icon: '💻' }
    };
    
    const info = subjectInfo[subject] || subjectInfo.italiano;
    
    const html = subjectArticles.map(article => {
        const title = article.title[currentArticleLang] || article.title.ar;
        const content = article.content[currentArticleLang] || article.content.ar;
        const preview = content.substring(0, 150) + (content.length > 150 ? '...' : '');
        const isViewed = isArticleViewed(article.id);
        
        return `
            <div class="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 flex flex-col h-full ${isViewed ? 'opacity-75' : ''}"
                 onclick="openArticle(${article.id})">
                ${!isViewed ? '<div class="absolute top-3 left-3 w-3 h-3 bg-red-500 rounded-full animate-pulse z-10"></div>' : ''}
                <div class="bg-gradient-to-r ${info.color} text-white p-6 flex-shrink-0">
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-4xl">${info.icon}</span>
                        ${!isViewed ? '<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full">جديد</span>' : '<span class="bg-white bg-opacity-30 text-white text-xs px-2 py-1 rounded-full">تمت القراءة</span>'}
                    </div>
                    <h3 class="text-xl font-bold leading-tight line-clamp-2">${title}</h3>
                </div>
                <div class="p-6 flex-1 flex flex-col">
                    <p class="text-gray-700 text-sm leading-relaxed mb-4 flex-1 line-clamp-4">${preview}</p>
                    ${article.hasPDF ? '<div class="flex items-center gap-2 mb-4"><span class="text-blue-600 text-sm">📎</span><span class="text-xs text-blue-600 font-medium">يحتوي على ملف PDF</span></div>' : ''}
                    <div class="flex justify-between items-center pt-4 border-t border-gray-100 mt-auto">
                        <span class="text-xs text-gray-500">
                            📅 ${new Date(article.date).toLocaleDateString(currentArticleLang === 'ar' ? 'ar-EG' : currentArticleLang === 'it' ? 'it-IT' : 'en-US')}
                        </span>
                        <span class="text-sm font-medium ${isViewed ? 'text-gray-600' : 'text-indigo-600'} hover:text-indigo-800">
                            اقرأ المزيد ←
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = html;
}
