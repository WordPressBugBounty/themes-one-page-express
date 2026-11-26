if ("ontouchstart" in window) {
    document.documentElement.className = document.documentElement.className + " touch-enabled";
}
if (navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/i)) {
    document.documentElement.className = document.documentElement.className + " no-parallax";
}
jQuery(document).ready(function ($) {


    if (window.one_page_express_backstretch) {

        window.one_page_express_backstretch.duration = parseInt(window.one_page_express_backstretch.duration);
        window.one_page_express_backstretch.transitionDuration = parseInt(window.one_page_express_backstretch.transitionDuration);

        var images = one_page_express_backstretch.images;

        if (!images) {
            return;
        }

        jQuery('.header-homepage, .header').backstretch(images, one_page_express_backstretch);
    }


    var masonry = $(".post-list-c");
    if (masonry.length) {
        masonry.masonry({
            itemSelector: '.post-list-item',
            percentPosition: true,
        });

        masonry.find('img').each(function () {
            setTimeout(function () {
                masonry.data().masonry.layout();
            }, 500);
        });
    }

    $('.header-homepage-arrow-c').click(function () {
        scrollToSection($('body').find('[data-id]').first());
    });
});


(function ($) {
    var masonry = $(".post-list-c");

    var images = masonry.find('img');
    var loadedImages = 0;

    function imageLoaded() {
        loadedImages++;
        if (images.length === loadedImages) {
            masonry.data().masonry.layout();
        }
    }

    images.each(function () {
        $(this).on('load', imageLoaded);
    });

    // Only the theme's own header title / subtitle: stored markup ( a comment,
    // a post, a block ) can carry a data-text-effect attribute too.
    var morphed = $(".header-wrapper [data-text-effect]");
    if (morphed.length && JSON.parse(one_page_express_settings.header_text_morph)) {
        morphed.each(function () {
            var strings;

            try {
                strings = JSON.parse($(this).attr('data-text-effect'));
            } catch (e) {
                return;
            }

            if (!$.isArray(strings) || !strings.length) {
                return;
            }

            $(this).empty();
            $(this).typed({
                strings: $.map(strings, function (string) {
                    return String(string);
                }),
                typeSpeed: parseInt(one_page_express_settings.header_text_morph_speed),
                // type the words as text, never parse them as HTML
                contentType: null,
                loop: true
            });
        });
    }
})(jQuery);

(function ($) {
    $(document).ready(()=> {
        // Remove custom bg overlap after pages load. https://mantis.iconvert.pro/view.php?id=51555
        $('#opex-overlap-custom-background-to-remove').remove();
    })
})(jQuery);

(function ($) {
    // The navigation is placed over the header (absolute / fixed), and the header only reserves 160px for it.
    // A menu with many items wraps on more rows on tablet widths, and its last rows cover the header content
    // ( Mantis 62509 ), so the top spacing of the header has to follow the real height of the navigation.
    // Only ever adds space: the header keeps its own padding ( 160px in style.css, or what the site set ) when it is enough.
    var navigationGap = 60; // the space kept between the navigation and the header content ( 160px - a 100px navigation )

    function updateHeaderSpacing() {
        var $nav = $('.header-top').first();
        var $header = $('.header-homepage, .header').first();

        if (!$nav.length || !$header.length) {
            return;
        }

        $header.css('padding-top', '');
        var current = parseFloat($header.css('padding-top')) || 0;
        var needed = Math.ceil($nav.outerHeight()) + navigationGap;

        if (needed > current) {
            $header.css('padding-top', needed + 'px');
        }
    }

    var timeout;
    $(window).on('resize orientationchange', function () {
        clearTimeout(timeout);
        timeout = setTimeout(updateHeaderSpacing, 100);
    });

    $(document).ready(updateHeaderSpacing);
    $(window).on('load', updateHeaderSpacing);
})(jQuery);
