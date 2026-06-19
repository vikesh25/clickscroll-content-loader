jQuery(document).ready(function() {
    jQuery('.color-picker').wpColorPicker();
    // Function for dont make number field
    jQuery('#title_length_input').on('input', function() {
        var inputValue = jQuery(this).val();
            if (inputValue < 1) {
             jQuery(this).val(1);
            }
    }); 

    // Function for dont make number field
    jQuery('#show_load_more_input').on('input', function() {
        var inputValue = jQuery(this).val();
            if (inputValue < 1) {
             jQuery(this).val(1);
            }
    }); 

    // Function for dont make number field
    jQuery('#content_length_input').on('input', function() {
        var inputValue = jQuery(this).val();
            if (inputValue < 1) {
             jQuery(this).val(1);
            }
    });

    // Function for dont make text field 
    jQuery('#read_more_input').on('input', function() {
        var currentValue = jQuery(this).val();
        var sanitizedValue = currentValue.replace(/\d/g, '');
        jQuery(this).val(sanitizedValue);
    }); 

    // Function for dont make text field
    jQuery('#load_more_input').on('input', function() {
        var currentValue = jQuery(this).val();
        var sanitizedValue = currentValue.replace(/\d/g, '');
        jQuery(this).val(sanitizedValue);
    });      

    // Function to show/hide dropdowns based on the default view type
    function toggleDropdowns() {
        var viewOption = jQuery('#view_type_field').val();
        if (viewOption === 'list_view') {
            jQuery('#cscl_columns_field').closest('tr').hide();
        } else if (viewOption === 'grid_view') {
            jQuery('#cscl_columns_field').closest('tr').show();
        }else if (viewOption === 'both_view') {
            jQuery('#cscl_columns_field').closest('tr').show();
        }
    }

    toggleDropdowns();

    // Event listener for view type dropdown
    jQuery('#view_type_field').change(function() {
        toggleDropdowns();
    });

jQuery('#post_type_dropdown').change(function() {
    var postType = jQuery(this).val();

    jQuery.ajax({
        url: cscl_load_more_posts_ajax_backend.ajaxurlbackend,
        type: 'post',
        data: {
            action: 'cscl_get_taxonomies',
            post_type: postType,
            nonce: cscl_load_more_posts_ajax_backend.nonce,
        },
        success: function(response) {
            jQuery('#taxonomy_dropdown').html(response);
            // Clear terms dropdown if taxonomy changes
            jQuery('#terms_dropdown').html('').selectpicker('refresh');
        }
    });
});

jQuery('#taxonomy_dropdown').change(function() {
    var taxonomy = jQuery(this).val();

    // If no taxonomy is selected, reset terms dropdown to blank
    if (!taxonomy) {
        jQuery('#terms_dropdown').html('').selectpicker('refresh');
        return;
    }

    jQuery.ajax({
        url: cscl_load_more_posts_ajax_backend.ajaxurlbackend,
        type: 'post',
        data: {
            action: 'cscl_get_terms',
            taxonomy: taxonomy,
            nonce: cscl_load_more_posts_ajax_backend.nonce,
        },
        success: function(response) {
            jQuery('#terms_dropdown').html(response).selectpicker('refresh');
        }
    });
});


    jQuery('.selectpicker').selectpicker();
    jQuery('.selectpicker1').selectpicker();
 }); 
