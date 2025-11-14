// 主JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 导航激活状态
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if(scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 移动端菜单
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });

    // 搜索功能
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const searchResults = document.getElementById('search-results');

    // 搜索数据
    const searchData = [
        { title: '水墨古镇', type: '村庄', description: '保存完好的明清古建筑群', link: '#villages' },
        { title: '稻香村', type: '村庄', description: '万亩稻田风光，农耕文化体验', link: '#villages' },
        { title: '山水人家', type: '村庄', description: '青山绿水环绕，精品民宿体验', link: '#villages' },
        { title: '渔歌唱晚', type: '村庄', description: '海滨渔村风情，海鲜美食体验', link: '#villages' },
        { title: '茶香小镇', type: '村庄', description: '千年茶文化传承，茶园观光', link: '#villages' },
        { title: '草原牧歌', type: '村庄', description: '广袤草原风光，骑马射箭体验', link: '#villages' },
        { title: '农耕体验日', type: '活动', description: '亲手种植、收割，体验农耕乐趣', link: '#activities' },
        { title: '非遗手作课', type: '活动', description: '学习传统剪纸、陶艺等非遗技艺', link: '#activities' },
        { title: '自然探索营', type: '活动', description: '亲子自然观察，生态知识学习', link: '#activities' },
        { title: '海鲜烹饪课', type: '活动', description: '学习海鲜烹饪技巧，品尝地道美食', link: '#activities' },
        { title: '茶艺品鉴会', type: '活动', description: '学习茶道礼仪，品尝各类名茶', link: '#activities' },
        { title: '草原骑马体验', type: '活动', description: '专业马术指导，草原骑马漫游', link: '#activities' },
        { title: '农家乐', type: '商户', description: '地道农家菜，乡村美食体验', link: '#merchants' },
        { title: '特色民宿', type: '商户', description: '舒适住宿，乡村生活体验', link: '#merchants' },
        { title: '手工作坊', type: '商户', description: '传统工艺，文创产品', link: '#merchants' },
        { title: '农产品店', type: '商户', description: '有机农产品，乡村特产', link: '#merchants' },
        { title: '户外装备', type: '商户', description: '骑行徒步装备租赁', link: '#merchants' },
        { title: '摄影服务', type: '商户', description: '乡村风光摄影跟拍', link: '#merchants' }
    ];

    function performSearch(query) {
        if (!query.trim()) {
            searchResults.style.display = 'none';
            return;
        }

        const results = searchData.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.type.toLowerCase().includes(query.toLowerCase())
        );

        displayResults(results);
    }

    function displayResults(results) {
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">没有找到相关结果</div>';
        } else {
            results.forEach(result => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-result-item';
                resultItem.innerHTML = `
                    <h4>${result.title} <small>(${result.type})</small></h4>
                    <p>${result.description}</p>
                `;
                resultItem.addEventListener('click', () => {
                    window.location.href = result.link;
                    searchResults.style.display = 'none';
                    searchInput.value = '';
                });
                searchResults.appendChild(resultItem);
            });
        }
        
        searchResults.style.display = 'block';
    }

    searchInput.addEventListener('input', () => {
        performSearch(searchInput.value);
    });

    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });

    // 点击页面其他地方关闭搜索结果
    document.addEventListener('click', (e) => {
        if (!searchContainer.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });

    const searchContainer = document.querySelector('.search-container');

    // 按钮点击效果
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // 创建涟漪效果
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `width: ${size}px; height: ${size}px; left: ${x}px; top: ${y}px;`;
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 添加加载状态
    document.querySelectorAll('a.btn').forEach(link => {
        link.addEventListener('click', function(e) {
            if(this.getAttribute('href') === '#') {
                e.preventDefault();
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="loading"></span> 加载中...';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                }, 1500);
            }
        });
    });

    // 图片懒加载
    function lazyLoadImages() {
        const images = document.querySelectorAll('.village-img');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    lazyLoadImages();
});