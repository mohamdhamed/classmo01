// Files Manager - Display and manage public files
// This file handles displaying files available for download/view

// Sample files data (يمكن استبدالها ببيانات من localStorage أو server)
const publicFiles = [
    {
        id: 1,
        name: 'جدول الحصص الأسبوعي',
        nameIt: 'Orario settimanale',
        nameEn: 'Weekly Schedule',
        category: 'جداول',
        categoryEn: 'Schedules',
        type: 'pdf',
        icon: '📅',
        color: 'from-blue-500 to-blue-600',
        size: '245 KB',
        uploadDate: '2025-11-01',
        description: 'جدول الحصص الدراسية الأسبوعي للفصل MO01',
        url: '#' // Replace with actual file URL
    },
    {
        id: 2,
        name: 'كتاب اللغة الإيطالية - الوحدة 3',
        nameIt: 'Libro di italiano - Unità 3',
        nameEn: 'Italian Book - Unit 3',
        category: 'كتب دراسية',
        categoryEn: 'Textbooks',
        type: 'pdf',
        icon: '📖',
        color: 'from-purple-500 to-purple-600',
        size: '8.5 MB',
        uploadDate: '2025-10-28',
        description: 'الوحدة الثالثة من كتاب اللغة الإيطالية',
        url: '#'
    },
    {
        id: 3,
        name: 'تمارين الرياضيات - الفصل 2',
        nameIt: 'Esercizi di matematica - Capitolo 2',
        nameEn: 'Math Exercises - Chapter 2',
        category: 'تمارين',
        categoryEn: 'Exercises',
        type: 'pdf',
        icon: '🔢',
        color: 'from-green-500 to-green-600',
        size: '1.2 MB',
        uploadDate: '2025-10-25',
        description: 'تمارين محلولة في الأعداد الرومانية والعمليات الحسابية',
        url: '#'
    },
    {
        id: 4,
        name: 'ملخص العلوم - الدورة الدموية',
        nameIt: 'Riassunto scienze - Sistema circolatorio',
        nameEn: 'Science Summary - Circulatory System',
        category: 'ملخصات',
        categoryEn: 'Summaries',
        type: 'pdf',
        icon: '🔬',
        color: 'from-red-500 to-red-600',
        size: '3.8 MB',
        uploadDate: '2025-10-20',
        description: 'ملخص شامل لدرس الدورة الدموية في الإنسان',
        url: '#'
    },
    {
        id: 5,
        name: 'خريطة أوروبا التفاعلية',
        nameIt: 'Mappa interattiva Europa',
        nameEn: 'Interactive Europe Map',
        category: 'خرائط',
        categoryEn: 'Maps',
        type: 'image',
        icon: '🌍',
        color: 'from-yellow-500 to-yellow-600',
        size: '4.2 MB',
        uploadDate: '2025-10-15',
        description: 'خريطة أوروبا الجغرافية بدقة عالية',
        url: '#'
    },
    {
        id: 6,
        name: 'قواعد اللغة الإنجليزية الأساسية',
        nameIt: 'Grammatica inglese base',
        nameEn: 'Basic English Grammar',
        category: 'قواعد',
        categoryEn: 'Grammar',
        type: 'pdf',
        icon: '🗣️',
        color: 'from-pink-500 to-pink-600',
        size: '2.1 MB',
        uploadDate: '2025-10-10',
        description: 'ملف شامل لقواعد اللغة الإنجليزية الأساسية',
        url: '#'
    }
];

// Display Files
function displayFiles(filesToShow = publicFiles) {
    const container = document.getElementById('files-container');
    const emptyState = document.getElementById('empty-state');
    const noResults = document.getElementById('no-results');
    
    // Hide all states first
    container.innerHTML = '';
    emptyState.classList.add('hidden');
    noResults.classList.add('hidden');
    
    if (publicFiles.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    
    if (filesToShow.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }
    
    const html = filesToShow.map(file => {
        const fileTypeIcon = file.type === 'pdf' ? '📄' : file.type === 'image' ? '🖼️' : '📎';
        
        return `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer file-card" 
                 data-name="${file.name.toLowerCase()} ${file.nameIt.toLowerCase()} ${file.category.toLowerCase()}">
                <!-- Header -->
                <div class="bg-gradient-to-r ${file.color} text-white p-6">
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-5xl">${file.icon}</span>
                        <span class="text-sm bg-white bg-opacity-30 px-3 py-1 rounded-full font-medium">
                            ${file.category}
                        </span>
                    </div>
                    <h3 class="text-xl font-bold leading-tight mb-1">${file.name}</h3>
                    <p class="text-sm opacity-90">${file.nameIt}</p>
                </div>
                
                <!-- Body -->
                <div class="p-6">
                    <p class="text-gray-700 text-sm mb-4 leading-relaxed">${file.description}</p>
                    
                    <!-- File Info -->
                    <div class="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
                        <div class="flex items-center gap-1">
                            ${fileTypeIcon}
                            <span class="uppercase">${file.type}</span>
                        </div>
                        <div class="flex items-center gap-1">
                            💾
                            <span>${file.size}</span>
                        </div>
                        <div class="flex items-center gap-1">
                            📅
                            <span>${new Date(file.uploadDate).toLocaleDateString('ar-EG')}</span>
                        </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="flex gap-2">
                        <button onclick="viewFile(${file.id})" 
                                class="flex-1 bg-gradient-to-r ${file.color} text-white px-4 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                            عرض
                        </button>
                        <button onclick="downloadFile(${file.id})" 
                                class="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                            </svg>
                            تحميل
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = html;
}

// Filter Files
function filterFiles() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    if (searchTerm === '') {
        displayFiles(publicFiles);
        return;
    }
    
    const filtered = publicFiles.filter(file => 
        file.name.toLowerCase().includes(searchTerm) ||
        file.nameIt.toLowerCase().includes(searchTerm) ||
        file.nameEn.toLowerCase().includes(searchTerm) ||
        file.category.toLowerCase().includes(searchTerm) ||
        file.description.toLowerCase().includes(searchTerm)
    );
    
    displayFiles(filtered);
}

// View File
function viewFile(fileId) {
    const file = publicFiles.find(f => f.id === fileId);
    if (!file) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div class="bg-gradient-to-r ${file.color} text-white p-6">
                <div class="flex justify-between items-start">
                    <div class="flex items-center gap-4">
                        <span class="text-5xl">${file.icon}</span>
                        <div>
                            <h2 class="text-3xl font-bold">${file.name}</h2>
                            <p class="text-sm opacity-90 mt-1">${file.nameIt}</p>
                            <div class="flex gap-4 mt-2 text-sm opacity-90">
                                <span>📁 ${file.category}</span>
                                <span>💾 ${file.size}</span>
                                <span>📅 ${new Date(file.uploadDate).toLocaleDateString('ar-EG')}</span>
                            </div>
                        </div>
                    </div>
                    <button onclick="this.closest('.fixed').remove()" 
                            class="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="p-8">
                <p class="text-gray-700 text-lg mb-6">${file.description}</p>
                
                <div class="bg-gray-100 rounded-xl p-8 text-center mb-6">
                    <div class="text-6xl mb-4">${file.type === 'pdf' ? '📄' : '🖼️'}</div>
                    <p class="text-gray-600 mb-4">لعرض الملف، يرجى تحميله أو فتحه في تطبيق خارجي</p>
                    <p class="text-sm text-gray-500">سيتم إضافة معاينة مباشرة للملفات قريباً</p>
                </div>
                
                <div class="flex gap-3">
                    <button onclick="downloadFile(${file.id}); this.closest('.fixed').remove();" 
                            class="flex-1 bg-gradient-to-r ${file.color} text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                        📥 تحميل الملف
                    </button>
                    <button onclick="this.closest('.fixed').remove()" 
                            class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-medium transition-colors">
                        إغلاق
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Download File
function downloadFile(fileId) {
    const file = publicFiles.find(f => f.id === fileId);
    if (!file) return;
    
    // Show download notification
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-fade-in';
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            <div>
                <p class="font-bold">جاري التحميل...</p>
                <p class="text-sm opacity-90">${file.name}</p>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    // In real implementation, this would trigger actual file download
    // For demo purposes, just show notification
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    // Simulated download (replace with actual file URL)
    console.log('Downloading file:', file.name, 'from:', file.url);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    displayFiles();
});
