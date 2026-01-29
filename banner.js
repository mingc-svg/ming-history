// 获取元素
	const bannerItems = document.querySelectorAll('.banner-item');
	const indicatorDots = document.querySelectorAll('.indicator-dot');
	let currentIndex = 0;
	let autoPlayTimer;

	// 切换Banner函数
	function switchBanner(index) {
		// 移除所有active类
		bannerItems.forEach(item => item.classList.remove('active'));
		indicatorDots.forEach(dot => dot.classList.remove('active'));
		// 添加当前active类
		bannerItems[index].classList.add('active');
		indicatorDots[index].classList.add('active');
		currentIndex = index;
	}

	// 点击指示器切换
	indicatorDots.forEach((dot, index) => {
		dot.addEventListener('click', () => {
			switchBanner(index);
			// 重置自动播放
			clearInterval(autoPlayTimer);
			autoPlayTimer = setInterval(autoPlay, 3000);
		});
	});

	// 自动播放
	function autoPlay() {
		currentIndex = (currentIndex + 1) % bannerItems.length;
		switchBanner(currentIndex);
	}

	// 启动自动播放（3秒切换一次）
	autoPlayTimer = setInterval(autoPlay, 3000);
	// 折叠卡片交互（仅1行核心代码，无冗余）
	document.querySelectorAll('.collapsible-card .fun-card-header').forEach(header => {
	    header.addEventListener('click', () => header.parentElement.classList.toggle('active'));
	});
	
	document.querySelectorAll('.collapsible-card .fun-card-header').forEach(header => {
	    header.addEventListener('click', () => header.parentElement.classList.toggle('active'));
	});