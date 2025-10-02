function prepareDesc(desc){
    return desc.replace(/\bL10N House\b/gmi, `<span class="firstColor fw-medium">L10N</span> <span class="secondColor fw-medium">House</span>`);
}

function preparePoints(points){
    let html = ``;
    points.forEach(point => {
        html += `
            <li>${point}</li>
        `;
    });
    return html;
}

function prepareSections(sections){
    let html = ``;
    sections.forEach(section => {
        html += `
            <section>
                <h5 class="mb-3">${section.title}</h5>
                <ol>
                    ${preparePoints(section.points)}
                </ol>
            </section>
        `;
    });
    return html;
}

function prepareLang(languages){
    let html = ``;
    languages.forEach(language => {
        html += `
            <li><i class="far fa-dot-circle"></i> ${language}</li>
        `;
    });
    return html;
}

function showService(index){
    let service = services[index];
    $(".popUp.service .box .body").html(`
        <h4 class="text-center mb-4 secondColor">${service.title}</h4>
        <div class="row">
            <div class="col-lg-6 part">
                <div class="item mb-4 mb-lg-0">
                    <p>${prepareDesc(service.description)}</p>
                </div>
            </div>
            <div class="col-lg-6 part">
                <div class="item">
                    <img src="./Images/${service.img}" class="img-fluid rounded-4" alt="">
                </div>
            </div>
        </div>
        <div class="sections mt-4">
            ${prepareSections(service.sections)}
        </div>
    `);
    openPopUp("service");
}

function openPopUp(popUpName){
    if (popUpName == "languages"){
        $(`.popUp.${popUpName}`).fadeIn(1000, function (){
            $(this).find(".box").css("transform","translateX(0)");
        });
    }
    else{
        $(`.popUp.${popUpName}`).fadeIn(1000);
    }
}
function closePopUp(popUpName = null){
    if (popUpName == "languages"){
        $(`.popUp.${popUpName} .box`).css("transform","translateX(100%)").parent().delay(1000).fadeOut(1000);
    }
    else{
        $(`.popUp`).fadeOut(1000);    
    }
}

function goToTop(){
    $(window).scrollTop(0);
}