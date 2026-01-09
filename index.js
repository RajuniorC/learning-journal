const viewMore = document.getElementById("view-more")
let viewMoreBtnClicked = false

viewMore.addEventListener('click', function(){
    if(!viewMoreBtnClicked){
        document.getElementById('hidden-entries').style.display = 'contents'
    }else{
        document.getElementById('hidden-entries').style.display = 'none'
    }
    viewMoreBtnClicked = !viewMoreBtnClicked

})

