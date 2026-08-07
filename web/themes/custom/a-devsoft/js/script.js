(function ($, Drupal) {
    Drupal.behaviors.myThemeBehavior = {
        attach: function (context, settings){
            console.log('My theme JS is working!');
        }
    };
})(jQuery, Drupal);
