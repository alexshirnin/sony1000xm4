$(document).ready(function(){
	var wow = new WOW({
		boxClass:     'wow',
		animateClass: 'animated',
		offset:       0,
		mobile:       true,
		live:         true,
		callback:     function(box) {
			console.log("WOW: animating <" + box.tagName.toLowerCase() + ">")
		},
		scrollContainer: null
	});
	wow.init();

	$(document).ready(function () {
		$("a.link-js").click(function () {
			$("html, body").animate({
				scrollTop: $($(this).attr("href")).offset().top + "px"
			}, {
				duration: 500,
				easing: "swing"
			});
			return false;
		});

		$(function() {
			$('[data-toggle="popover"]').popover({
				html: true,
				content: function () {
					var _t = $(this);
					var img = _t.data('img') ? ('<img src="' + _t.data('img') + '">') : '';
					return img + '<div class="title">' + _t.data('original-title') + '</div>' + '<div class="text">' + _t.data('text') + '</div>';
				}
			});
		});
		$('[data-toggle="popover"]').click(function () {
			$(this).toggleClass('active');
		});

		$('.change-actions .color-select').click(function () {
			$('.change-actions .color-select').removeClass('active');
			$('.change-image .img-block').removeClass('active');
			$(this).addClass('active');
			if($('.color-select.square-black').hasClass('active')){
				$('.change-image .img-block.block1').addClass('active');
				$('.change-link').attr('href','https://store.sony.ru/product/naushniki-sony-wh-1000xm4-317432/');
			}else{
				$('.change-image .img-block.block2').addClass('active');
				$('.change-link').attr('href','https://store.sony.ru/product/naushniki-sony-wh-1000xm4-317433/');
			}
		})
	});
});//ready

$(document).on('load', function() {

});//onload


$(window).resize(function() {

});//resize

