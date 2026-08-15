// ハンバーガーメニュー
const $headerNavbtn = $('.site-header-navbtn')
const $headerNav = $('.site-header-nav')

$headerNavbtn.on('click', function(){
    $headerNav.fadeToggle();
    $(this).toggleClass('active')
})

$(window).on('resize', function(){
    const windowWidth = $(window).outerWidth();

    if(windowWidth <= 768 ){
        $headerNav.hide();
        $headerNavbtn.removeClass('active');
    } else {
        $headerNav.show();
    }
});

// スライダー
$(document).ready( function(){
    $('.gallery').slick({
        dots : true,
        autoplay : true,
        autoplaySpeed : 5000,
        pauseOnHover : true,
        pauseOnFocus :false,
        arrows : false,
    });
});


// topボタン
$(function(){
    const topButton = $('.pagetop')
    
    $(window).on('scroll', function() {
        const scrollValue = $(this).scrollTop();
        if ( scrollValue > 500 ) {
            topButton.addClass('fadein')
        } else { ( scrollValue < 500 ) 
            topButton.removeClass('fadein')
        }
    })
})
