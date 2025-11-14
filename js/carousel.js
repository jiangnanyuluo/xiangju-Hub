// 轮播图功能
document.addEventListener('DOMContentLoaded', function() {
    class Carousel {
        constructor(container) {
            this.container = container;
            this.slides = container.querySelectorAll('.slide');
            this.indicators = container.querySelectorAll('.indicator');
            this.prevBtn = container.querySelector('.carousel-prev');
            this.nextBtn = container.querySelector('.carousel-next');
            this.currentIndex = 0;
            this.interval = null;
            this.autoPlayDelay = 5000; // 5秒自动播放
            this.isAutoPlaying = true;

            this.init();
        }

        init() {
            // 绑定事件
            this.prevBtn.addEventListener('click', () => this.prev());
            this.nextBtn.addEventListener('click', () => this.next());

            // 指示器点击事件
            this.indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => this.goToSlide(index));
            });

            // 自动播放
            this.startAutoPlay();

            // 鼠标悬停时暂停自动播放
            this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.container.addEventListener('mouseleave', () => {
                if (this.isAutoPlaying) {
                    this.startAutoPlay();
                }
            });

            // 触摸滑动支持
            this.addTouchSupport();
            
            // 初始化显示第一张幻灯片
            this.showSlide(this.currentIndex);
        }

        addTouchSupport() {
            let startX = 0;
            let endX = 0;

            this.container.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                this.stopAutoPlay();
            });

            this.container.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                this.handleSwipe(startX, endX);
                if (this.isAutoPlaying) {
                    this.startAutoPlay();
                }
            });
        }

        handleSwipe(startX, endX) {
            const diff = startX - endX;
            const swipeThreshold = 50;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }
        }

        showSlide(index) {
            // 隐藏所有幻灯片
            this.slides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            // 更新指示器
            this.indicators.forEach(indicator => {
                indicator.classList.remove('active');
            });
            
            // 显示当前幻灯片
            this.slides[index].classList.add('active');
            this.indicators[index].classList.add('active');
            
            this.currentIndex = index;
        }

        goToSlide(index) {
            this.showSlide(index);
            this.restartAutoPlay();
        }

        next() {
            const nextIndex = (this.currentIndex + 1) % this.slides.length;
            this.showSlide(nextIndex);
            this.restartAutoPlay();
        }

        prev() {
            const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
            this.showSlide(prevIndex);
            this.restartAutoPlay();
        }

        startAutoPlay() {
            this.stopAutoPlay();
            this.isAutoPlaying = true;
            this.interval = setInterval(() => this.next(), this.autoPlayDelay);
        }

        stopAutoPlay() {
            if (this.interval) {
                clearInterval(this.interval);
                this.interval = null;
            }
            this.isAutoPlaying = false;
        }

        restartAutoPlay() {
            if (this.isAutoPlaying) {
                this.stopAutoPlay();
                this.startAutoPlay();
            }
        }
    }

    // 初始化轮播图
    const carouselContainer = document.querySelector('.hero-carousel');
    if (carouselContainer) {
        new Carousel(carouselContainer);
    }
});