$(document).ready(function () {

    // Smooth scroll only for anchors with a valid target
    $('a[href^="#"]').on('click', function (e) {
        var href = $(this).attr('href');

        // Ignore plain "#" links (e.g., menu labels without a section)
        if (href === '#' || href === '#!') {
            return;
        }

        var $target = $(href);
        if ($target.length) {
            e.preventDefault();
            $('html, body').animate(
                {
                    scrollTop: $target.offset().top
                },
                600
            );
        }
    });
    

});