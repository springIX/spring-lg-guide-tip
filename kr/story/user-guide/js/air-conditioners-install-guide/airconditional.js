var tabMb = $(".airconditional-list_m .select")

tabMb.on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();
	$(this).toggleClass('active')
	$(this).find('.text').attr('aria-expanded', $(this).find('.text').attr('aria-expanded') === 'false' ? 'true' : 'false');
	$(this).find('.option-arrow img').attr('alt', $(this).find('.option-arrow img').attr('alt') === '닫힘' ? '열림' : '닫힘');

	if (tabMb.hasClass('active')) {
		$('.option-list').find('li').attr('tabindex', '0');
	} else {
		$('.option-list').find('li').attr('tabindex', '-1');
	}

});

$(".section03-01 .airconditional-list_m .option").on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();
	var selectedValue = $(this).html();
	$(".section03-01 .airconditional-list_m .text").html(selectedValue);
	$('.section03-01 .airconditional-list_m .option').show();
	$(this).hide();
});

$(".section03-02 .airconditional-list_m .option").on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();
	var selectedValue = $(this).html();
	$(".section03-02 .airconditional-list_m .text").html(selectedValue);
	$('.section03-02 .airconditional-list_m .option').show();
	$(this).hide();
});

$('.qna-link li a').click(function() {

	var index = $(this).parent().index();

	$('.video-popup').show();
	$('html').css({
		'width': '100%',
		'height': '100%',
		'overflow': 'hidden'
	});


	if (index == 0) {
		$("#v1").show();
		$("#v1").html('<source src="/kr/story/user-guide/video/electric-ranges-install-guide/electricRange_nobuiltin.mp4#t=0.001" type="video/mp4">');
	} else if (index == 1) {
		$("#v2").show();
		$("#v2").html('<source src="/kr/story/user-guide/video/electric-ranges-install-guide/electricRange_elec_oven.mp4#t=0.001" type="video/mp4">');
	} else if (index == 2) {
		$("#v3").show();
		$("#v3").html('<source src="/kr/story/user-guide/video/electric-ranges-install-guide/electricRange_gas_oven.mp4#t=0.001" type="video/mp4">');
	} else if (index == 3) {
		$("#v4").show();
		$("#v4").html('<source src="/kr/story/user-guide/video/electric-ranges-install-guide/electricRange_wash.mp4#t=0.001" type="video/mp4">');
	} else if (index == 4) {
		$("#v5").show();
		$("#v5").html('<source src="/kr/story/user-guide/video/electric-ranges-install-guide/electricRange_freestading.mp4#t=0.001" type="video/mp4">');
	}

})

$('.video-popup .x-btn').click(function() {
	$('.video-popup').hide();
	$('html').css({
		'width': 'auto',
		'height': 'auto',
		'overflow': 'visible'
	});
	$(".video-wrap").empty();
	$(".video-wrap").hide();
	$(".video-wrap").get(0).pause();
})




$('.recommend-btn').on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	var tab_id = $(this).attr('data-tab');
	var index = $(this).index();

	$('.recommend-btn').removeClass('active').attr('aria-selected', 'false');

	$('.section03').removeClass('active');
	$('.detail-item').removeClass('active')
	$('.detail-item').eq(index).addClass('active');
	$('.section03').eq(index).addClass('active');
	$(this).addClass('active').attr('aria-selected', 'true');

	var cntr_id = $(".section03-01 .airconditional-list .airconditional-btn.active").attr("data-tab");
	if (tab_id == "tab-1") {
		$('.cntr').hide();
		$('.cntr.window-guide').hide();
		$('.cntr.frame-guide').hide();

		if (cntr_id == "tab-4") $('.cntr.window-guide').show();
		else if (cntr_id == "tab-5") $('.cntr.frame-guide').show();
		else {
			$('.cntr').show();
			$('.cntr.window-guide').hide();
			$('.cntr.frame-guide').hide();
		}
	} else {
		$('.cntr').show();
		$('.cntr.window-guide').hide();
		$('.cntr.frame-guide').hide();
	}
	swiperInit();

});

$('.section03-01 .airconditional-btn, .section03-01 .option').on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	var index = $(this).index();
	$('.section03-01 .airconditional-btn').removeClass('active').attr('aria-selected', 'false');
	$('.section03-01 .airconditional-btn').eq(index).addClass('active').attr('aria-selected', 'true');

	$('.section03-01 .option').removeClass('active').attr('aria-selected', 'false');
	$('.section03-01 .option').eq(index).addClass('active').attr('aria-selected', 'true');

	$('.section03-01 .airconditional-item').removeClass('active');
	$('.section03-01 .airconditional-item').eq(index).addClass('active');
	$('.slide-section').show();
	$('.cntr').show();
	$('.cntr.window-guide').hide();
	$('.cntr.frame-guide').hide();
	swiperInit();
});

$('.portableType-btn-wrap .portableType-list a').on('click', function() {
	var idx = $(this).closest('li').index();

	$('.portableType-btn-wrap .portableType-list li').removeClass("active")
	$('.portableType-btn-wrap .portableType-list li').find('a').attr('aria-selected', 'false');
	$(this).closest('li').addClass("active");
	$(this).attr('aria-selected', 'true');

	if (idx == 0) {
		$(".single-hose-wrap").show();
		$(".dual-hose-wrap").hide();
	}
	if (idx == 1) {
		$(".single-hose-wrap").hide();
		$(".dual-hose-wrap").show();
	}
	swiperInit();

	return false;
});

$('.windwowAir').on('click', function() {
	$('.slide-section').hide();
	$('.section05 .cntr').hide();
	$('.cntr.window-guide').show();
});

$('.frameAir').on('click', function() {
	$('.slide-section').show();
	$('.section05 .cntr').hide();
	$('.cntr.frame-guide').show();
});

$('.section03-01 .airconditional-btn:nth-child(4)').on('click', function() {
	$('.slide-section').hide();
	$('.section05 .cntr').hide();
	$('.cntr.window-guide').show();
});

$('.section03-01 .airconditional-btn:nth-child(5)').on('click', function() {
	$('.slide-section').show();
	$('.section05 .cntr').hide();
	$('.cntr.frame-guide').show();
});

$('.section03-02 .airconditional-btn, .section03-02 .option').on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	var index = $(this).index();
	$('.section03-02 .airconditional-btn').removeClass('active').attr('aria-selected', 'false');
	$('.section03-02 .airconditional-btn').eq(index).addClass('active').attr('aria-selected', 'true');

	$('.section03-02 .option').removeClass('active');
	$('.section03-02 .option').eq(index).addClass('active');

	$('.section03-02 .airconditional-item').removeClass('active');
	$('.section03-02 .airconditional-item').eq(index).addClass('active');
	$('.slide-section').hide();
});

// Q&A
// Q&A
/* 250715 수정 */
// $('.answer').hide();
// $('.question').on('click keydown', function(e) {
//   if (e.type === 'keydown' && e.key !== 'Enter') return;
//   e.preventDefault();

//   function slideDown(target) {
//     slideUp();
// 		$(target).addClass('active').attr('aria-expanded','true').next().slideDown();
// 		$(target).find('.question-arrow img').attr('alt','답변 열림');
//   }

//   function slideUp() {
// 		$('.question').removeClass('active').attr('aria-expanded','false').next().slideUp();
// 		$('.question').find('.question-arrow img').attr('alt','답변 닫힘');
//   }

//   $(this).hasClass('active') ? slideUp() : slideDown(this);
// });
/* // 250715 수정 */

//expenses-table

$('.expenses .pdp-cost-guide-cont').hide();
$('.expenses-tit').on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	$('.expenses-tit-right').toggleClass('active');
	$('.expenses .pdp-cost-guide-cont').slideToggle();

	$(this).attr('aria-expanded', $(this).attr('aria-expanded') === 'false' ? 'true' : 'false');
});


$(".more-btn").click(function() {
	$('.more').show();
	if ($(this).hasClass('active')) {
		$(this).removeClass('active');
		$('.more').hide();
	} else {
		$(this).addClass('active');
	}
});


//일반배관 매립배관 탭
//탭 기능
var plumbingTab = $('.plumbingTabWrap > li')
var plumbingContents = $('.plumbingContentsWrap > div')

plumbingTab.on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	var index = $(this).index()

	$(this).parent().find(plumbingTab).removeClass('active').attr('aria-selected', 'false')
	$(this).addClass('active').attr('aria-selected', 'true')
	$(this).closest($('.plumbingSpecies')).find('.plumbingContents').removeClass('active')
	$(this).closest($('.plumbingSpecies')).find('.plumbingContents').eq(index).addClass('active')
	//conbox.addClass('on')
	//choiceContent.addClass('on')
})

//탭 기능
var condenserTabli = $('.condenserTab > li')
var condenserTabContents = $('.condenserTabContents > div')

condenserTabli.on('click keydown', function(e) {
	if (e.type === 'keydown' && e.key !== 'Enter') return;
	e.preventDefault();

	var index = $(this).index()
	$(this).parent().find(condenserTabli).removeClass('active')
	$(this).siblings().find('a').attr('aria-selected', 'false')
	$(this).addClass('active')
	$(this).find('a').attr('aria-selected', 'true')
	$(this).closest('.condenser').find(condenserTabContents).removeClass('active')
	$(this).closest('.condenser').find(condenserTabContents).eq(index).addClass('active')
})


/*슬라이드 쇼*/
$(document).ready(function() {
	swiperInit();
	// videoControls();
	// videoCaption();
});

$('.slide-btn-wrap ul li a').on('click', function() {
	var e = $(this).parent().index();
	$('.slide-btn-wrap > ul > li').removeClass('active')
	$(this).parent().siblings().find('a').attr('aria-selected', 'false');
	$(this).parent().addClass('active');
	$(this).attr('aria-selected', 'true');
	$('.slide-wrap .inner > div').eq(e).css('display', 'block').siblings().css('display', 'none');
	swiperInit();
});


/*슬라이드*/
// var swiper = new Swiper(".portableSwiper", {
// 	slidesPerView: 1,
// 	spaceBetween: 30,
// 	navigation: {
//  		nextEl: ".swiper-button-next",
//  		prevEl: ".swiper-button-prev",
//  	  },
//  	  observer: true,
//  	  observeParents: true,
//    });

var sliderArr = [];

function swiperInit() {
	if (sliderArr && sliderArr.length > 0) {
		$.each(sliderArr, function(i) {
			if (sliderArr[i] && typeof sliderArr[i].destroy === 'function') {
				sliderArr[i].off('all');
				sliderArr[i].destroy(true, true);
			}
		});
	}

	sliderArr = [];

	var standSlider = new Swiper(".stand-slide", {
		slidesPerView: 3.3,
		spaceBetween: 30,
		slidesOffsetBefore: 40,
		slidesOffsetAfter: 40,
		observer: true,
		observeParents: true,
		navigation: {
			nextEl: ".stand-slide .swiper-button-next",
			prevEl: ".stand-slide .swiper-button-prev",
		},
		pagination: {
			el: ".stand-slide .swiper-pagination",
			clickable: true,
			renderBullet: function(index, className) {
				return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
			}
		},
		breakpoints: {
			721: {
				spaceBetween: 10,
				slidesOffsetBefore: 30,
				slidesOffsetAfter: 30,
			}
		},
		a11y: {
			enabled: true,
			firstSlideMessage: '첫번째',
			lastSlideMessage: '마지막',
			prevSlideMessage: '이전',
			nextSlideMessage: '다음',
			paginationBulletMessage: '{{index}}번째',
			slideLabelMessage: '{{index}}번째 / 총 {{slidesLength}}개',
		},
	});

	var wallSlider = new Swiper(".wall-slide", {
		slidesPerView: 3.3,
		spaceBetween: 30,
		slidesOffsetBefore: 40,
		slidesOffsetAfter: 40,
		observer: true,
		observeParents: true,
		navigation: {
			nextEl: ".wall-slide .swiper-button-next",
			prevEl: ".wall-slide .swiper-button-prev",
		},
		pagination: {
			el: ".wall-slide .swiper-pagination",
			clickable: true,
			renderBullet: function(index, className) {
				return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
			}
		},
		breakpoints: {
			721: {
				spaceBetween: 10,
				slidesOffsetBefore: 30,
				slidesOffsetAfter: 30,
			}
		},
		a11y: {
			enabled: true,
			firstSlideMessage: '첫번째',
			lastSlideMessage: '마지막',
			prevSlideMessage: '이전',
			nextSlideMessage: '다음',
			paginationBulletMessage: '{{index}}번째',
			slideLabelMessage: '{{index}}번째 / 총 {{slidesLength}}개',
		},
	});

	var outSlider = new Swiper(".out-slide", {
		slidesPerView: 3.3,
		spaceBetween: 30,
		slidesOffsetBefore: 40,
		slidesOffsetAfter: 40,
		observer: true,
		observeParents: true,
		navigation: {
			nextEl: ".out-slide .swiper-button-next",
			prevEl: ".out-slide .swiper-button-prev",
		},
		pagination: {
			el: ".out-slide .swiper-pagination",
			clickable: true,
			renderBullet: function(index, className) {
				return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
			}
		},
		breakpoints: {
			721: {
				spaceBetween: 10,
				slidesOffsetBefore: 30,
				slidesOffsetAfter: 30,
			}
		},
		a11y: {
			enabled: true,
			firstSlideMessage: '첫번째',
			lastSlideMessage: '마지막',
			prevSlideMessage: '이전',
			nextSlideMessage: '다음',
			paginationBulletMessage: '{{index}}번째',
			slideLabelMessage: '{{index}}번째 / 총 {{slidesLength}}개',
		},
	});

	var windowSlide = new Swiper(".window-slide", {
		autoHeight: true,
		slidesPerView: 1,
		observer: true,
		observeParents: true,
		navigation: {
			nextEl: ".window-slide .swiper-button-next",
			prevEl: ".window-slide .swiper-button-prev",
		},
		pagination: {
			el: ".window-slide .swiper-pagination",
			clickable: true,
			renderBullet: function(index, className) {
				return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
			}
		},
		a11y: {
			enabled: true,
			firstSlideMessage: '첫번째 슬라이드',
			lastSlideMessage: '마지막 슬라이드',
			prevSlideMessage: '이전 슬라이드',
			nextSlideMessage: '다음 슬라이드',
			paginationBulletMessage: '{{index}}번째 슬라이드',
			slideLabelMessage: '{{index}}번째 슬라이드 / 총 {{slidesLength}}개 슬라이드',
		},

	});

	sliderArr.push(standSlider, wallSlider, outSlider, windowSlide);

	$('.stand-slide2').each(function() {
		var $this = $(this);
		if ($this.length) {
			var standSlide2 = new Swiper(this, {
				autoHeight: true,
				slidesPerView: 1,
				spaceBetween: 30,
				observer: true,
				observeParents: true,
				navigation: {
					nextEl: ".stand-slide2 .swiper-button-next",
					prevEl: ".stand-slide2 .swiper-button-prev",
				},
				pagination: {
					el: ".stand-slide2 .swiper-pagination",
					clickable: true,
					renderBullet: function(index, className) {
						return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
					}
				},
				a11y: {
					enabled: true,
					firstSlideMessage: '첫번째 슬라이드',
					lastSlideMessage: '마지막 슬라이드',
					prevSlideMessage: '이전 슬라이드',
					nextSlideMessage: '다음 슬라이드',
					paginationBulletMessage: '{{index}}번째 슬라이드',
					slideLabelMessage: '{{index}}번째 슬라이드 / 총 {{slidesLength}}개 슬라이드',
				},
			});
			sliderArr.push(standSlide2);
		}
	});

	$('.portableSwiper').each(function() {
		var $this = $(this);
		if ($this.length) {
			var portableSwiper = new Swiper(this, {
				slidesPerView: 'auto',
				observer: true,
				observeParents: true,
				navigation: {
					nextEl: $this.find('.swiper-button-next')[0],
					prevEl: $this.find('.swiper-button-prev')[0],
				},
				pagination: {
					el: $this.find('.swiper-pagination')[0],
					clickable: true,
					renderBullet: function(index, className) {
						return '<button type="button" class="' + className + '"><span class="blind">' + (index + 1) + "번째</span></button>";
					}
				},
				a11y: {
					enabled: true,
					firstSlideMessage: '첫번째 슬라이드',
					lastSlideMessage: '마지막 슬라이드',
					prevSlideMessage: '이전 슬라이드',
					nextSlideMessage: '다음 슬라이드',
					paginationBulletMessage: '{{index}}번째 슬라이드',
					slideLabelMessage: '{{index}}번째 슬라이드 / 총 {{slidesLength}}개 슬라이드',
				},
				on: {
					init() {
						updateInertAttr(this);
					},
					slideChange() {
						updateInertAttr(this);
						// $('.ani-caption').remove();
					},
				}
			});
			sliderArr.push(portableSwiper);
		}
	});

	function updateInertAttr(portableSwiper) {
		const slides = Array.from(portableSwiper.slides);
		slides.forEach((slide, index) => {
			if (index === portableSwiper.activeIndex) {
				slide.removeAttribute('inert');
			} else {
				slide.setAttribute('inert', '');
			}
		});
	}
}

/* video */
// function videoControls() {
// 	const $videos = $('.video-container video');
// 	const $controller = $('.controller-wrap button');

// 	$videos.each(function () {
// 		const $video = $(this);
// 		$video.get(0).play();
// 	});

// 	$controller.on('click', function () {
// 		const $video = $(this).closest('.video-container').find('video');
// 		if ($(this).hasClass('pause')) {
// 			$(this).removeClass('pause').addClass('play');
// 			$(this).text('동영상 재생');
// 			$video.get(0).pause();
// 		} else {
// 			$(this).removeClass('play').addClass('pause');
// 			$(this).text('동영상 멈춤');
// 			$video.get(0).play();
// 		}
// 	});
// };
// function videoCaption() {
// 	const $controller = $('.caption-wrap button');
// 	$controller.on('click', function () {
// 		const $caption = $(this).closest('.video-container').find('.cap-section');
// 		if (!$caption.length) return;

// 		const $existingAniCaption = $('.ani-caption');
// 		if ($existingAniCaption.length) {
// 			$existingAniCaption.remove();
// 		}

// 		$('body').append('<div class="ani-caption" tabindex="0"><button type="button" class="btn-close"><span class="blind">닫기</span></button></div>');
// 		$('.ani-caption').prepend($caption.clone().show());
// 		const $anicaption = $('.ani-caption');
// 		const $closeButton = $('.ani-caption').find('button');
// 		const $previousActiveElement = $(':focus');
// 		$anicaption.focus();

// 		$closeButton.on('click', function () {
// 			$('.ani-caption').remove();
// 			$previousActiveElement.focus();
// 		});
// 	});
// }
