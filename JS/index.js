new WOW({
    animateClass: 'animate__animated'
}).init();

$('.owl-carousel').owlCarousel({
    loop:false,
    margin:10,
    nav:false,
    responsive:{
        0:{
            items:2
        },
        600:{
            items:3
        },
        1000:{
            items:5
        }
    }
});

let navHeight = $("nav").outerHeight();
$(window).scroll(() => {
    if($(window).scrollTop() > 20){
        $("nav").addClass("scrolled");
    }
    else{
        $("nav").removeClass("scrolled");
    }
    if($(window).scrollTop() > 200){
        $(".top").addClass("scrolled");
    }
    else{
        $(".top").removeClass("scrolled");
    }
    $("nav .nav-link[href]").each(function(index,element) {
        let sectionName = $(element).attr("href");
            topOfSection = $(`${sectionName}`).offset().top - navHeight;
        if($(window).scrollTop() >= topOfSection-1){
            $(`nav .nav-link[href = '${sectionName}']`).addClass("active").parent().siblings().children().removeClass("active");
        }
    });
});
$(window).on("load", () => {
    $(".loadingPage").fadeOut(1000);
});

$("nav .nav-link[href]").click(function(e) {
    e.preventDefault();
    let sectionName = $(this).attr("href"),
        section = $(`${sectionName}`),
        top = section.offset().top;
    $(window).scrollTop(top - navHeight);
});
$("header .arrow").click(function(e) {
    e.preventDefault();
    $(window).scrollTop($("#About").offset().top - navHeight);
});
$("#Home .play .icon").click(function() {
    $(window).scrollTop($("#Video").offset().top - navHeight);
});

let services;
(function (){
    fetch("https://semicode.tech/api/v1/l10nhouse/services")
    .then(response => response.json())
    .then(data => {
        services = data;
        services.forEach((service, index) => {
            $("#Services .row").append(`
                <div class="col-md-6 part wow ${((index+1) % 2 == 0) ? `animate__backInRight` : `animate__backInLeft`}" data-wow-duration="1.5s" data-wow-delay="${(index * 0.2)}s">
                    <div class="item text-center mb-4">
                        <div class="box">
                            <img src="Images/${service.icon}" class="img-fluid" alt="">
                            <h5 class="my-3">${service.title}</h5>
                            <p class="mb-0">${prepareDesc(service.description.substr(0,150))}... <span class="firstColor fw-medium more" onclick="showService(${index})">Read More</span></p>
                        </div>
                    </div>
                </div>
            `);
        });
    });
    fetch("https://semicode.tech/api/v1/l10nhouse/sectors")
    .then(response => response.json())
    .then(sectors => {
        sectors.forEach(sector => {
            $(".popUp.sectors .body .row").append(`
                <div class="col-md-6 col-lg-3">
                    <div class="item text-center">
                        <img src="./Images/sec/${sector.icon}" alt="" class="img-fluid mb-3">
                        <p>${sector.name}</p>
                    </div>
                </div>
            `);
        });
    });
    fetch("https://semicode.tech/api/v1/l10nhouse/languages")
    .then(response => response.json())
    .then(languages => {
        languages.forEach(language => {
            $(".popUp.languages .sections").append(`
                <div class="section mb-4">
                    <h4 class="mb-3">${language.continent}</h4>
                    <ul type="none" class="p-0">
                        ${prepareLang(language.languages)}
                    </ul>
                </div>
            `);
        });
    });
})();

$(".popUp .box").click((e) => {
    e.stopPropagation();
});