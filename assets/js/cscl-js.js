jQuery(document).ready(function($) {
    var csclpage = 1;
    var search_text = '';

    jQuery("#post-search").on('keyup',function(e){
    e.preventDefault();

    search_text = jQuery("#post-search").val();

    if(search_text.length >= 2){
      csclpage = 0;
      loadMorePosts(true);
    }
    if(search_text.length == 0){
      csclpage = 0;
      loadMorePosts(true);
    }
  });
    // All varibles value getting by click or scroll
    var totalPosts = cscl_load_more_posts_ajax.total_posts;
    var postsPerPage = cscl_load_more_posts_ajax.loadposts;
    var loadpostby = cscl_load_more_posts_ajax.loadpostby;
    var taxonomy = cscl_load_more_posts_ajax.postTaxonomy;
    var viewtype = cscl_load_more_posts_ajax.loadpostviewtype;
    var hideTitle = cscl_load_more_posts_ajax.cscl_hide_title;
    var hideContent = cscl_load_more_posts_ajax.cscl_hide_content;
    var hideImage = cscl_load_more_posts_ajax.cscl_hide_image;
    var hideAuthor = cscl_load_more_posts_ajax.cscl_hide_author;
    var hideDate = cscl_load_more_posts_ajax.cscl_hide_date;
    var hideCategory = cscl_load_more_posts_ajax.cscl_hide_category;
    var loadmorecontent = cscl_load_more_posts_ajax.loadmorecontent;
    var readMoreText = cscl_load_more_posts_ajax.cscl_read_more_text;
    var notFountText = cscl_load_more_posts_ajax.cscl_not_found_text;
    var applyLinkOnBox = cscl_load_more_posts_ajax.load_more_whole_box;
    var cscl_title_length = cscl_load_more_posts_ajax.cscl_title_length;
    var cscl_content_length = cscl_load_more_posts_ajax.cscl_content_length;
    var cscl_featured_image_width = cscl_load_more_posts_ajax.cscl_featured_image_width;
    var cscl_featured_image_height = cscl_load_more_posts_ajax.cscl_featured_image_height;
    var excludepost = cscl_load_more_posts_ajax.excludepost;
    var includepost = cscl_load_more_posts_ajax.includepost;
    var author_image = cscl_load_more_posts_ajax.authorimage;
    var date_image = cscl_load_more_posts_ajax.dateimage;
    var authorpost = cscl_load_more_posts_ajax.authorpost;
    var columns = cscl_load_more_posts_ajax.columns;
    var terms = cscl_load_more_posts_ajax.terms;
    // Store the original Bootstrap classes
    function storeOriginalClasses() {
        jQuery('.lmp-content').each(function() {
            var $this = jQuery(this);
            $this.data('originalClasses', $this.attr('class'));
        });
    }

    // Remove Bootstrap classes
    function removeBootstrapClasses() {
        jQuery('.lmp-content').removeClass('col-md-4 col-md-6 col-md-3 col-md-12');
    }

    // Reapply original Bootstrap classes
    function reapplyBootstrapClasses() {
        if(columns == '1'){
            jQuery('.lmp-content').addClass('col-md-12');
        }else if(columns == '2'){
            jQuery('.lmp-content').addClass('col-md-6');
        }else if(columns == '3'){
            jQuery('.lmp-content').addClass('col-md-4');
        }else if(columns == '4'){
            jQuery('.lmp-content').addClass('col-md-3');
        }
    }
    
    function loadMorePosts() {
      csclpage++;
      var data_count = jQuery("#ajax-posts .lmp-content:last-child").attr('data-load');
        if(data_count <= 0){
            jQuery(".project_more_loading").hide();
            jQuery('.no_project').hide();

        }else{
            jQuery(".project_more_loading").show();
        }
      
        jQuery(window).off("scroll");
        search_text = jQuery("#post-search").val();
       
        jQuery.ajax({
            type: 'POST',
            url: cscl_load_more_posts_ajax.ajaxurl,
            data: {
                action: 'cscl_load_more_posts',
                nonce: cscl_load_more_posts_ajax.nonce,
                csclpage: csclpage,
                post_type: cscl_load_more_posts_ajax.postType,
                taxonomy: taxonomy,
                order: cscl_load_more_posts_ajax.order,
                orderby: cscl_load_more_posts_ajax.orderby,
                loadposts: cscl_load_more_posts_ajax.loadposts,
                columns: cscl_load_more_posts_ajax.columns,
                authorpost: cscl_load_more_posts_ajax.authorpost,
                hide_title: hideTitle,
                hide_content: hideContent,
                hide_image: hideImage,
                hide_author: hideAuthor,
                hide_date: hideDate,
                hide_category: hideCategory,
                loadmorecontent : loadmorecontent,
                read_more_text: readMoreText,
                not_found_text: notFountText,
                apply_link_on_box: applyLinkOnBox,
                title_length: cscl_title_length,
                content_length: cscl_content_length,
                featured_image_width : cscl_featured_image_width,
                featured_image_height : cscl_featured_image_height,
                view_type: viewtype,
                excludepost: excludepost,
                includepost: includepost,
                author_image: author_image,
                date_image: date_image,
                search_text: search_text,
                terms: terms,
            },
            success: function(response) {
                if (response && response !== 'no-more-posts') {
                    if (viewtype === 'list_view') {
                         if(csclpage == 1){
                             jQuery('.view_list_type').html(response);
                         }else
                         {
                            jQuery('.view_list_type').append(response);
                         }
                    }else if(viewtype === 'grid_view'){
                         if(csclpage == 1){
                             jQuery('.view_grid_type').html(response);
                         }else
                         {
                            jQuery('.view_grid_type').append(response);
                         }
                    }else if(viewtype === 'both_view'){
                        if(csclpage == 1){
                             jQuery('.view_grid_type').html(response);
                         }else
                         {
                            jQuery('.view_grid_type').append(response);
                         }
                    }

                    var loadedPosts = csclpage * postsPerPage;
                    var remainingPosts = totalPosts - loadedPosts;
                    var data_count = jQuery("#ajax-posts .lmp-content:last-child").attr('data-load');
                    if(data_count <= 0){
                       jQuery(".load-more-button").hide();
                       jQuery('.no_project').hide();
                       jQuery(".project_more_loading").hide();
                      jQuery(window).off("scroll");
                    }else{
                       jQuery(".load-more-button").show();
                       jQuery(".project_more_loading").show();
                       if (loadpostby === 'scroll') {
                       jQuery(window).on("scroll", onScroll);
                      }
                    }
                    if (remainingPosts <= 0) {
                      jQuery('.load-more-button').hide();
                      jQuery('.no_project').hide();
                      jQuery(".project_more_loading").hide();
                      jQuery(window).off("scroll");
                   }
                  } else {
                       jQuery('.load-more-button').hide();
                       jQuery('.no_project').hide();
                       jQuery(".project_more_loading").hide();
                       jQuery(window).off("scroll");
                  }
            }
        });
    }


       function onScroll() {
        var lastPost = jQuery('.lmp-content:last');
        if (lastPost.length > 0) { // Check if the element exists
        var lastPostBottom = lastPost.offset().top + lastPost.outerHeight();
        var windowHeight = jQuery(window).height();
        var scrollTop = jQuery(window).scrollTop();
        if (lastPostBottom - scrollTop <= windowHeight) {
            loadMorePosts();
        }
    }
    }
    // Condition for load more post by click or scroll
    if (loadpostby === 'click') {
        search_text = jQuery("#post-search").val();
         jQuery(".load-more-button").on("click", function (e) {
        e.preventDefault();
        jQuery(".project_more_loading").show();
        loadMorePosts();
    });
    } else {
        var timeoutId;
        jQuery(window).on('scroll', function(e) {
            e.preventDefault();
            clearTimeout(timeoutId);
            timeoutId = setTimeout(function() {
                search_text = jQuery("#post-search").val();
                onScroll();
            }, 600); // Adjust the timeout value as needed
        });
    }
    if (parseInt(hideTitle) === 1) {
        jQuery('.lmpttl h3').hide();
    }
    
    // Hide Content
    if (parseInt(hideContent) === 1) {
        jQuery('.lmpttl p').hide();
    }
    
    // Hide Image
    if (parseInt(hideImage) === 1) {

        jQuery('.post_image').hide();
    }

    // Hide Author
    if (parseInt(hideAuthor) === 1) {
        jQuery('.hideauthor').hide();
    }

    // Hide Date
    if (parseInt(hideDate) === 1) {
        jQuery('.hideDate').hide();
    }
    // Modify Read More text and apply link on box if needed
    jQuery('.lmp-read-more a').text(readMoreText); // Change Read More text

       jQuery('.view-toggle-icons .view-icon').on('click', function() {
        var viewClass = jQuery(this).hasClass('list-view-icon') ? 'view_list_type' : 'row view_grid_type';
        jQuery('#ajax-posts').attr('class', viewClass);
        viewtype = jQuery(this).hasClass('list-view-icon') ? 'list_view' : 'grid_view'; // Update viewtype variable

        if (viewtype === 'list_view') {
            removeBootstrapClasses();
        } else {
            reapplyBootstrapClasses();
        }
    });
});
